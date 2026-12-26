import { LANGS, LANG_NAMES, type Lang } from '../data/lang'

const LABEL: Record<Lang, string> = { en: 'Language', de: 'Sprache', pl: 'Język' }

export default function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="lang-switch" role="group" aria-label={LABEL[lang]}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === lang}
          aria-label={LANG_NAMES[l]}
          title={LANG_NAMES[l]}
          onClick={() => onChange(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
