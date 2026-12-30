import { get, put } from "@vercel/blob";
import { WATCH_COMPANIES, type WatchCompany } from "@/data/watch-companies";
import { notify } from "@/lib/notify";

// Hourly job watcher. Reads each company's public job-board API, keeps the
// roles that fit German's search, scores them against his skills, and stores
// new ones so the Job Search Ledger can import them and his phone can be
// alerted within the hour. Nothing here calls Claude.

export type WatchedJob = {
  key: string; // "<ats>:<board>:<id>"
  company: string;
  title: string;
  location: string;
  remote: boolean;
  url: string;
  pay: string; // as posted, or ""
  payMaxHr: number | null;
  postedAt: string | null; // when the employer published it, if the API says
  firstSeen: string; // when the watcher first saw it
  fit: number; // 0-10, rule-based
  have: string[];
  missing: string[];
  blockers: string[];
  roleType: string;
};

type Raw = { id: string; title: string; location: string; remote: boolean; url: string; postedAt: string | null; pay: string; text: string };

const UA = "resume-nextjs-job-watcher/1.0";
const TIMEOUT_MS = 9000;

// ---------- filters ----------

const TITLE_IN =
  /\b(it|help ?desk|service ?desk|desktop|end ?user|technical support|tech support|support (engineer|specialist|technician|analyst)|systems? admin|sysadmin|workplace|av|audio.?visual|robot|robotics|field service|field technician|service technician|fleet|teleop|data cent(er|re)|hardware (technician|operations)|deployment technician|maintenance technician|lab technician|test technician)\b/i;
const TITLE_OUT =
  /\b(director|vice president|vp|head of|principal|staff|manager|intern|internship|counsel|attorney|recruiter|sales|account executive|marketing|software engineer|machine learning|research|researcher|scientist|designer|product manager|finance|accountant|legal|phd|mechanical|firmware|pcb|layout|electrical engineer|robotics engineer|robot learning|learning engineer|ai |simulation|actuation|sim-to-real|controls engineer|perception|billing|subscriptions)\b/i;
const NON_US =
  /\b(canada|toronto|vancouver|montreal|united kingdom|uk|london|ireland|dublin|germany|berlin|munich|france|paris|netherlands|amsterdam|spain|poland|israel|tel aviv|india|bangalore|bengaluru|hyderabad|japan|tokyo|singapore|australia|sydney|korea|seoul|taiwan|china|mexico|brazil|brasil|são paulo|sao paulo|argentina|philippines|switzerland|zurich|sweden|norway|denmark)\b/i;

function keep(r: Raw) {
  if (!TITLE_IN.test(r.title) || TITLE_OUT.test(r.title)) return false;
  if (NON_US.test(r.location) && !/united states|\busa?\b|remote.{0,10}us/i.test(r.location)) return false;
  return true;
}

// ---------- scoring ----------

const HAVE: [string, RegExp][] = [
  ["Windows", /\bwindows\b/i], ["macOS", /mac ?os|\bmacs?\b/i], ["Linux", /\blinux\b|ubuntu/i],
  ["Active Directory", /active directory/i], ["Group Policy", /group policy|\bgpo\b/i], ["Microsoft 365", /microsoft 365|office 365|\bm365\b|\bo365\b/i],
  ["Google Workspace", /google workspace|g ?suite/i], ["Okta", /\bokta\b/i], ["Kandji", /kandji/i], ["PowerShell", /powershell/i],
  ["VMware", /vmware|vsphere/i], ["DNS/DHCP", /\bdns\b|\bdhcp\b/i], ["VLANs/switching", /vlan|switch(es|ing)\b/i],
  ["Imaging", /imaging|re-?image/i], ["AV/conference rooms", /audio.?visual|conference room|\bav\b/i], ["Security+", /security\+/i],
  ["Jira/ticketing", /\bjira\b|ticketing|\bsla/i], ["Windows Server", /windows server/i], ["Exchange/SharePoint", /exchange|sharepoint/i],
  ["CCTV/access control", /cctv|access control|badge/i], ["Printers/peripherals", /printer|peripheral/i],
  ["Robotics hardware", /robot/i], ["Teleoperation", /teleop/i], ["Data collection", /data collection/i], ["Spanish", /spanish|bilingual/i],
];
const MISSING: [string, RegExp][] = [
  ["Intune", /intune/i], ["SCCM/MECM", /\bsccm\b|\bmecm\b|configuration manager/i], ["Autopilot", /autopilot/i], ["Entra ID", /\bentra\b|azure ad\b/i],
  ["Jamf", /\bjamf\b/i], ["ServiceNow", /servicenow/i], ["ITIL", /\bitil\b/i], ["CompTIA A+", /comptia a\+|\ba\+/i], ["CCNA/Network+", /\bccna\b|network\+/i],
  ["Python", /python/i], ["SQL", /\bsql\b/i], ["AWS", /\baws\b/i], ["Azure", /\bazure\b/i], ["Terraform", /terraform/i],
  ["Oscilloscope", /oscilloscope|\bscope\b/i], ["Schematics", /schematic/i], ["PCB/soldering", /\bpcb\b|solder/i], ["ROS", /\bROS\b/], ["CAD", /\bcad\b|solidworks|catia/i],
];
const BLOCKERS: [string, RegExp][] = [
  ["Degree required", /(bachelor'?s?|b\.?s\.?|degree)[^.]{0,60}(required|must)|(required|must have)[^.]{0,60}(bachelor|degree)/i],
  ["Active clearance", /active (secret|top secret|ts\/sci|security clearance)|must (hold|have) an? (active )?(secret|top secret|ts)/i],
  ["7+ years", /\b([7-9]|1\d)\+? years/i],
];

function roleTypeOf(title: string) {
  if (/robot|teleop|humanoid/i.test(title)) return "Robotics";
  if (/fleet|vehicle|autonom/i.test(title)) return "Autonomous vehicles";
  if (/data cent/i.test(title)) return "Data center";
  if (/system|admin|engineer/i.test(title)) return "IT engineer / sysadmin";
  return "IT support";
}

export function score(title: string, text: string) {
  const all = `${title}\n${text}`;
  const have = HAVE.filter(([, re]) => re.test(all)).map(([n]) => n);
  const missing = MISSING.filter(([, re]) => re.test(all)).map(([n]) => n);
  const blockers = BLOCKERS.filter(([, re]) => re.test(text)).map(([n]) => n);
  let fit = 5 + Math.min(have.length, 8) * 0.5 - Math.min(missing.length, 4) * 0.75 - blockers.length * 2.5;
  if (/robot|teleop|data collection|fleet/i.test(title)) fit += 1; // his strongest niche
  if (/\b(senior|sr\.?|lead|iii)\b/i.test(title)) fit -= 1.5; // one step up, not two
  return { fit: Math.max(0, Math.min(10, Math.round(fit))), have, missing, blockers };
}

// ---------- pay ----------

export function payMaxHr(pay: string): number | null {
  const nums = (pay.replace(/,/g, "").match(/\$?\s*\d+(\.\d+)?\s*k?/gi) || [])
    .map((s) => parseFloat(s.replace(/[^\d.]/g, "")) * (/k/i.test(s) ? 1000 : 1))
    .filter((n) => n >= 10);
  if (!nums.length) return null;
  const max = Math.max(...nums);
  return Math.round(max >= 1000 ? max / 2080 : max);
}

function payFromText(text: string) {
  const m = text.replace(/,/g, "").match(/\$\s?\d{2,3}(\.\d{2})?\s?k?\s?(-|–|—|to)\s?\$?\s?\d{2,3}(\.\d{2})?\s?k?(\s?(\/|per)\s?(hr|hour|year|yr))?/i);
  return m ? m[0].replace(/\s+/g, " ").trim() : "";
}

// ---------- fetching ----------

const strip = (html: string) =>
  html
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

async function getJson(url: string): Promise<{ status: number; body: unknown }> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { headers: { "user-agent": UA, accept: "application/json" }, signal: ctl.signal, cache: "no-store" });
    return { status: res.status, body: res.ok ? await res.json() : null };
  } finally {
    clearTimeout(t);
  }
}

export async function fetchBoard(c: WatchCompany): Promise<Raw[]> {
  if (c.ats === "greenhouse") {
    const { status, body } = await getJson(`https://boards-api.greenhouse.io/v1/boards/${c.board}/jobs?content=true`);
    if (status !== 200) throw new Error(String(status));
    return ((body as any)?.jobs || []).map((j: any) => {
      const text = strip(str(j.content));
      const meta = (j.metadata || []).find((m: any) => /salary|pay|compensation/i.test(str(m?.name)));
      const mv = meta?.value;
      const pay = mv && typeof mv === "object" && (mv.min_value || mv.max_value) ? `$${mv.min_value ?? ""}–$${mv.max_value ?? ""}` : payFromText(text);
      const loc = str(j.location?.name);
      return { id: str(j.id), title: str(j.title), location: loc, remote: /remote/i.test(loc), url: str(j.absolute_url), postedAt: str(j.first_published) || null, pay, text };
    });
  }
  if (c.ats === "lever") {
    const { status, body } = await getJson(`https://api.lever.co/v0/postings/${c.board}?mode=json`);
    if (status !== 200) throw new Error(String(status));
    return ((Array.isArray(body) ? body : []) as any[]).map((j) => {
      const text = [str(j.descriptionPlain), ...((j.lists || []) as any[]).map((l) => `${str(l?.text)} ${strip(str(l?.content))}`), str(j.additionalPlain)].join(" ");
      const sr = j.salaryRange;
      const pay = sr && (sr.min || sr.max) ? `$${sr.min ?? ""}–$${sr.max ?? ""}${sr.interval ? ` ${sr.interval}` : ""}` : payFromText(text);
      const loc = str(j.categories?.location);
      return { id: str(j.id), title: str(j.text), location: loc, remote: /remote/i.test(`${loc} ${str(j.workplaceType)}`), url: str(j.hostedUrl), postedAt: j.createdAt ? new Date(Number(j.createdAt)).toISOString() : null, pay, text };
    });
  }
  const { status, body } = await getJson(`https://api.ashbyhq.com/posting-api/job-board/${c.board}?includeCompensation=true`);
  if (status !== 200) throw new Error(String(status));
  return ((body as any)?.jobs || [])
    .filter((j: any) => j.isListed !== false)
    .map((j: any) => {
      const text = str(j.descriptionPlain) || strip(str(j.descriptionHtml));
      const comp = j.compensation || {};
      const pay = str(comp.scrapeableCompensationSalarySummary) || str(comp.compensationTierSummary) || payFromText(text);
      const loc = [str(j.location), ...((j.secondaryLocations || []) as any[]).map((s) => str(s?.location))].filter(Boolean).join("; ");
      return { id: str(j.id), title: str(j.title), location: loc, remote: !!j.isRemote || /remote/i.test(`${loc} ${str(j.workplaceType)}`), url: str(j.jobUrl), postedAt: str(j.publishedAt) || null, pay, text };
    });
}

async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>) {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

// ---------- storage ----------

type State = { seen: Record<string, string>; matches: WatchedJob[]; lastRun?: string };
const STATE_PATH = "watch/state.json";

async function loadState(): Promise<State | null> {
  try {
    const res = await get(STATE_PATH, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    return JSON.parse(await new Response(res.stream).text());
  } catch {
    return null;
  }
}

async function saveState(s: State) {
  await put(STATE_PATH, JSON.stringify(s), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
}

export async function lastRunAt() {
  return (await loadState())?.lastRun || null;
}

export async function recentMatches(sinceIso: string) {
  const s = await loadState();
  // Re-apply the current filters, so stored matches follow later filter fixes.
  return { lastRun: s?.lastRun || null, jobs: (s?.matches || []).filter((j) => j.firstSeen >= sinceIso && keep({ id: j.key, title: j.title, location: j.location, remote: j.remote, url: j.url, postedAt: j.postedAt, pay: j.pay, text: "" })) };
}

// ---------- the run ----------

export async function runWatch() {
  const now = new Date().toISOString();
  const prev = await loadState();
  const firstRun = !prev;
  const state: State = prev || { seen: {}, matches: [] };
  const boards: Record<string, string> = {};
  const fresh: WatchedJob[] = [];

  await pool(WATCH_COMPANIES, 8, async (c) => {
    const tag = `${c.ats}:${c.board}`;
    try {
      const raws = await fetchBoard(c);
      boards[tag] = `ok ${raws.length}`;
      for (const r of raws) {
        if (!r.id || !keep(r)) continue;
        const key = `${tag}:${r.id}`;
        if (state.seen[key]) continue;
        state.seen[key] = now;
        const s = score(r.title, r.text);
        fresh.push({ key, company: c.name, title: r.title, location: r.location, remote: r.remote, url: r.url, pay: r.pay, payMaxHr: payMaxHr(r.pay), postedAt: r.postedAt, firstSeen: now, roleType: roleTypeOf(r.title), ...s });
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "error";
      boards[tag] = msg === "404" ? "not_found" : `failed ${msg}`.slice(0, 40);
    }
  });

  // Keep 60 days of "seen" and 30 days of matches, so the state stays small.
  const seenCut = new Date(Date.now() - 60 * 864e5).toISOString();
  const matchCut = new Date(Date.now() - 30 * 864e5).toISOString();
  for (const [k, v] of Object.entries(state.seen)) if (v < seenCut) delete state.seen[k];
  state.matches = [...fresh, ...state.matches].filter((j) => j.firstSeen >= matchCut).slice(0, 600);
  state.lastRun = now;
  await saveState(state);

  // The first run sees every open role as new: store them, but don't buzz the phone.
  const good = fresh.filter((j) => j.fit >= 6 && j.blockers.length === 0).sort((a, b) => b.fit - a.fit || (b.payMaxHr ?? 0) - (a.payMaxHr ?? 0));
  if (!firstRun && good.length) {
    const lines = good.slice(0, 5).map((j) => `${j.fit}/10 ${j.title} at ${j.company}${j.payMaxHr ? `, up to $${j.payMaxHr}/hr` : ""}${j.location ? ` (${j.location.slice(0, 40)})` : ""}`);
    await notify(`${good.length} new job${good.length === 1 ? "" : "s"} worth a look`, lines.join("\n") + (good.length > 5 ? `\n+${good.length - 5} more` : ""), good[0].url);
  }

  return { ranAt: now, firstRun, newMatches: fresh.length, worthALook: good.length, boards };
}
