import { site } from '@/data/site'

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'unconfigured' | 'rejected' | 'network' }

/**
 * Submit an enquiry, and report honestly whether it actually went anywhere.
 *
 * The previous implementation showed the success panel on every path:
 *   - endpoint still set to the REPLACE_ME placeholder -> waited 400ms,
 *     then claimed success without sending anything;
 *   - fetch() resolved but never checked response.ok, so a 4xx or 5xx from
 *     the form provider also read as success;
 *   - the catch block set success too, so a network failure looked fine.
 *
 * The form was therefore incapable of visibly failing. On a site whose entire
 * purpose is generating enquiries, that silently loses every one of them while
 * telling the customer it worked — the worst possible failure mode, because
 * nobody discovers it.
 *
 * Callers must surface a real error state, with the phone number and email as
 * a fallback route, whenever this returns ok: false.
 */
export async function submitForm(payload: Record<string, unknown>): Promise<SubmitResult> {
  const endpoint = site.formEndpoint

  if (!endpoint || endpoint.includes('REPLACE_ME')) {
    // Loud in the console, and a real error in the UI, rather than a success
    // panel over a form that goes nowhere.
    console.error(
      '[submitForm] site.formEndpoint is still the placeholder. ' +
      'Enquiries are NOT being delivered. Set it in src/data/site.ts.',
    )
    return { ok: false, reason: 'unconfigured' }
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    return res.ok ? { ok: true } : { ok: false, reason: 'rejected' }
  } catch {
    return { ok: false, reason: 'network' }
  }
}
