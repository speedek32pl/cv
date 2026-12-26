// Site languages. To add one: extend LANGS, then TypeScript lists every text that is missing.
export const LANGS = ['en', 'de', 'pl'] as const
export type Lang = (typeof LANGS)[number]

export const LANG_NAMES: Record<Lang, string> = { en: 'English', de: 'Deutsch', pl: 'Polski' }

const KEY = 'lang'
const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang)

// Order: ?lang=de in the address, then the last choice, then the browser language, then English.
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get(KEY)
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch {
    // storage can be blocked; the browser language still works
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const short = l.slice(0, 2).toLowerCase()
    if (isLang(short)) return short
  }
  return 'en'
}

// Remember the choice and put it in the address, so a copied link opens in the same language.
export function rememberLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // see above
  }
  const url = new URL(window.location.href)
  url.searchParams.set(KEY, lang)
  window.history.replaceState(window.history.state, '', url)
}
