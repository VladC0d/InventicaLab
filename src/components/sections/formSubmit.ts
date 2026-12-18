/**
 * Trimiterea formularului de contact către Formspree sau Web3Forms, după valoarea din VITE_FORM_ENDPOINT:
 * - o adresă https:// → Formspree (sau orice serviciu care primește JSON la acea adresă)
 * - altceva → cheia de acces Web3Forms
 */
const raw = (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim()

export const formConnected = raw.length > 0

export async function submitForm(fields: Record<string, string>, subject: string): Promise<boolean> {
  if (!formConnected) return false
  const isUrl = /^https?:\/\//i.test(raw)
  const url = isUrl ? raw : 'https://api.web3forms.com/submit'
  const body = isUrl
    ? { ...fields, _subject: subject }
    : { ...fields, subject, from_name: 'Site InventicaLab', access_key: raw }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
    return res.ok
  } catch {
    return false
  }
}

/** Link WhatsApp cu mesajul gata scris, ca variantă de rezervă. */
export function whatsappLink(base: string, intro: string, lines: [string, string][]): string {
  const text = [intro, '', ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n')
  return `${base}?text=${encodeURIComponent(text)}`
}
