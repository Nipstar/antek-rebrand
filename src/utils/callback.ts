export const CALLBACK_FALLBACK =
  "Something went wrong. Ring 0333 038 9960 instead, it's answered day and night."

/** Returns the number as 07xxxxxxxxx, or null if it is not a UK mobile starting 07. */
export function normaliseMobile(raw: string): string | null {
  const digits = raw.replace(/[\s()-]/g, '')
  return /^07\d{9}$/.test(digits) ? digits : null
}

/** Maps the webhook reply to what the visitor sees. Only an exact ok reply counts as success. */
export function readReply(reply: unknown): { sent: boolean; message: string } {
  const r = (reply ?? {}) as { ok?: unknown; when?: unknown; error?: unknown }
  if (r.ok === true && r.when === 'now') {
    return { sent: true, message: 'Ringing you now. Keep your phone handy.' }
  }
  if (r.ok === true && r.when === 'morning') {
    return { sent: true, message: "Thanks, we'll ring you from 9am." }
  }
  return { sent: false, message: typeof r.error === 'string' && r.error ? r.error : CALLBACK_FALLBACK }
}
