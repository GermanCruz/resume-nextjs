// Alerts through ntfy (https://ntfy.sh), a free notification service.
// Set NTFY_TOPIC in Vercel to a long, hard-to-guess topic name. Then either
// subscribe to it in the ntfy app or at ntfy.sh in a browser, or also set
// NTFY_EMAIL so ntfy forwards each alert by email (no app needed; ntfy.sh
// limits how many emails a day it sends). Without NTFY_TOPIC, alerts are skipped.

const ascii = (s: string) => s.replace(/[^\x20-\x7E]/g, "").slice(0, 200);

export async function notify(title: string, body: string, clickUrl?: string) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic || !/^[A-Za-z0-9_-]{12,64}$/.test(topic)) return;
  const headers: Record<string, string> = { Title: ascii(title), Tags: "briefcase" };
  if (clickUrl && /^https:\/\//.test(clickUrl)) headers.Click = clickUrl;
  const email = process.env.NTFY_EMAIL || "";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) headers.Email = email;
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 5000);
    await fetch(`https://ntfy.sh/${topic}`, { method: "POST", body: body.slice(0, 3000), headers, signal: ctl.signal });
    clearTimeout(t);
  } catch {
    // An alert that fails to send must never break the page or the watcher.
  }
}
