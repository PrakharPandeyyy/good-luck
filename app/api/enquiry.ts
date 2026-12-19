/**
 * Enquiry endpoint — turns a form submission into an email.
 *
 * A static site cannot send email: SMTP credentials would have to ship in the
 * browser bundle, where anyone could read and abuse them. So the form posts
 * here, this runs server-side, and the secret never leaves the host.
 *
 * Deliberately dependency-free, using fetch against an HTTP email API rather
 * than nodemailer over SMTP. Two reasons:
 *   1. Portability. Cloudflare Workers cannot open raw TCP sockets, so an
 *      SMTP client cannot run there at all. fetch runs on Vercel, Cloudflare
 *      and Netlify unchanged, which keeps the hosting decision reversible.
 *   2. Deliverability. Mail sent through a provider's API is authenticated
 *      (SPF/DKIM) by that provider; SMTP from a random serverless IP is a
 *      reliable way to land in spam.
 *
 * Required environment variables (set in the host dashboard, never committed):
 *   RESEND_API_KEY   from resend.com
 *   ENQUIRY_TO       where enquiries land, e.g. sales@goodluck-wic.com
 *   ENQUIRY_FROM     a verified sender on the domain, e.g. website@goodluck-wic.com
 */

/**
 * Edge runtime, declared explicitly.
 *
 * This handler uses the Web-standard (Request) => Response signature. Vercel's
 * default Node.js runtime expects Express-style (req, res) instead, so without
 * this the function deploys and then fails at request time. Edge is also the
 * right fit here: the work is one outbound fetch, it starts cold in
 * milliseconds, and the same signature runs unchanged on Cloudflare Workers
 * and Netlify Edge if the host ever changes.
 */
export const config = { runtime: 'edge' }

type Json = Record<string, unknown>

const MAX_FIELD = 5000

function clean(v: unknown, max = MAX_FIELD): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string
  ))
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 })
  }

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
    // Surfaced as a server error, never as a success. The form shows its
    // fallback contact details when this happens.
    console.error('[enquiry] missing RESEND_API_KEY / ENQUIRY_TO / ENQUIRY_FROM')
    return Response.json({ error: 'Email is not configured' }, { status: 500 })
  }

  let body: Json
  try {
    body = (await req.json()) as Json
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Honeypot: a field no human sees and no human fills. Bots fill everything.
  // Return 200 so the bot believes it succeeded and does not retry.
  if (clean(body.company_website)) {
    return Response.json({ ok: true })
  }

  const name = clean(body.name, 200)
  const email = clean(body.email, 320)
  const message = clean(body.message) || clean(body.notes)

  if (!name || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ error: 'Name and a valid email are required' }, { status: 400 })
  }

  const kind = clean(body.kind, 40) === 'quote' ? 'Quote request' : 'Contact enquiry'
  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Phone', clean(body.phone, 60)],
    ['Company', clean(body.company, 200)],
    ['Category', clean(body.category, 80)],
    ['Facility', clean(body.facility, 2000)],
    ['Flow', clean(body.flow, 200)],
    ['Language', clean(body.locale, 8)],
    ['Message', message],
  ].filter(([, v]) => v) as [string, string][]

  const html = `
    <h2 style="font-family:system-ui,sans-serif">${escapeHtml(kind)} — goodluck-wic.com</h2>
    <table style="font-family:system-ui,sans-serif;border-collapse:collapse">
      ${rows.map(([k, v]) => `
        <tr>
          <td style="padding:6px 14px 6px 0;vertical-align:top;color:#5F6E84">${escapeHtml(k)}</td>
          <td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td>
        </tr>`).join('')}
    </table>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO],
        // So a sales reply goes straight back to the customer.
        reply_to: email,
        subject: `${kind} from ${name}`,
        html,
      }),
    })

    if (!res.ok) {
      console.error('[enquiry] provider rejected:', res.status, await res.text())
      return Response.json({ error: 'Could not send' }, { status: 502 })
    }
    return Response.json({ ok: true })
  } catch (err) {
    console.error('[enquiry] send failed:', err)
    return Response.json({ error: 'Could not send' }, { status: 502 })
  }
}
