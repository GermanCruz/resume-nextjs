// Phone alerts through ntfy (https://ntfy.sh), a free push-notification app.
// Set NTFY_TOPIC in Vercel to a long, hard-to-guess topic name and subscribe
// to the same topic in the ntfy app. Without it, alerts are simply skipped.

const ascii = (s: string) => s.replace(/[^\x20-\x7E]/g, "").slice(0, 200);

export async function notify(title: string, body: string, clickUrl?: string) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic || !/^[A-Za-z0-9_-]{12,64}$/.test(topic)) return;
  const headers: Record<string, string> = { Title: ascii(title), Tags: "briefcase" };
  if (clickUrl && /^https:\/\//.test(clickUrl)) headers.Click = clickUrl;
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 5000);
    await fetch(`https://ntfy.sh/${topic}`, { method: "POST", body: body.slice(0, 3000), headers, signal: ctl.signal });
    clearTimeout(t);
  } catch {
    // An alert that fails to send must never break the page or the watcher.
  }
}
