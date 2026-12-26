import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'
import type { Lang } from '../data/lang'

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/adam-jasnowski-994140334/' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/speedek32pl' },
]

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<Lang, { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: '2019 – Now',
        place: 'Schule Schloss Stein',
        role: 'Gymnasium · Stein an der Traun, Bavaria',
        points: ['Abitur subjects: advanced maths course, sport (Leistungsfach), chemistry, geography and English'],
      },
      {
        period: 'Skills',
        place: 'What I do',
        points: [
          'Electronics: soldering, hardware and software',
          'Media: video design, audio and Photoshop',
          'Hands-on craft work',
        ],
      },
      {
        period: '2024 – Now',
        place: 'Work & internships',
        groups: [
          {
            heading: 'Stuntwerk Trostberg',
            sub: 'Bouldering trainer, kids groups · Part-time',
            items: [
              'Since December 2026',
              'Helping kids learn technique, build confidence and have fun on the wall',
            ],
          },
          {
            heading: 'Brückner Maschinenbau',
            sub: 'IT service · Siegsdorf',
            items: ['One week, August 2024'],
          },
          {
            heading: 'Schlossbrauerei Stein',
            sub: 'Helper',
            items: ['One week, July 2024'],
          },
        ],
      },
      {
        period: '2014 – Now',
        place: 'Three languages, two countries',
        points: [
          'Started school in Stronie Śląskie, Poland',
          'Moved to Germany, beginning in a language class in Laichingen',
          'Now speaks Polish, German and English',
        ],
      },
      {
        period: 'Off the clock',
        place: 'What I’m into',
        points: [
          'Programming, my own home server, PC hardware and 3D printing',
          'Bouldering, gym and hiking in the mountains',
          'Science, geography and astronomy',
        ],
        groups: [{ heading: 'Find me online', links: SOCIAL_LINKS }],
      },
    ],
  },
  de: {
    title: 'Lebenslauf',
    entries: [
      {
        period: '2019 – heute',
        place: 'Schule Schloss Stein',
        role: 'Gymnasium · Stein an der Traun, Bayern',
        points: ['Abiturfächer: Mathe mit Vertiefungskurs, Sport (Leistungsfach), Chemie, Geografie und Englisch'],
      },
      {
        period: 'Fähigkeiten',
        place: 'Was ich mache',
        points: [
          'Elektronik: Löten, Hardware und Software',
          'Medien: Videodesign, Audio und Photoshop',
          'Handwerkliches Arbeiten',
        ],
      },
      {
        period: '2024 – heute',
        place: 'Arbeit & Praktika',
        groups: [
          {
            heading: 'Stuntwerk Trostberg',
            sub: 'Bouldertraining für Kindergruppen · Teilzeit',
            items: [
              'Seit Dezember 2026',
              'Ich helfe Kindern, ihre Technik zu verbessern, Selbstvertrauen aufzubauen und Spaß an der Wand zu haben',
            ],
          },
          {
            heading: 'Brückner Maschinenbau',
            sub: 'IT-Service · Siegsdorf',
            items: ['Eine Woche, August 2024'],
          },
          {
            heading: 'Schlossbrauerei Stein',
            sub: 'Aushilfe',
            items: ['Eine Woche, Juli 2024'],
          },
        ],
      },
      {
        period: '2014 – heute',
        place: 'Drei Sprachen, zwei Länder',
        points: [
          'Schulstart in Stronie Śląskie, Polen',
          'Umzug nach Deutschland, zuerst in eine Sprachklasse in Laichingen',
          'Heute spreche ich Polnisch, Deutsch und Englisch',
        ],
      },
      {
        period: 'Freizeit',
        place: 'Was mich interessiert',
        points: [
          'Programmieren, eigener Server, PC-Hardware und 3D-Druck',
          'Bouldern, Fitness und Wandern in den Bergen',
          'Wissenschaft, Geografie und Astronomie',
        ],
        groups: [{ heading: 'Hier findest du mich online', links: SOCIAL_LINKS }],
      },
    ],
  },
  pl: {
    title: 'Życiorys',
    entries: [
      {
        period: '2019 – dziś',
        place: 'Schule Schloss Stein',
        role: 'Gymnasium (szkoła średnia) · Stein an der Traun, Bawaria',
        points: ['Przedmioty maturalne: matematyka z kursem rozszerzonym, sport (Leistungsfach), chemia, geografia i angielski'],
      },
      {
        period: 'Umiejętności',
        place: 'Co robię',
        points: [
          'Elektronika: lutowanie, sprzęt i oprogramowanie',
          'Media: projektowanie wideo, dźwięk i Photoshop',
          'Prace ręczne i majsterkowanie',
        ],
      },
      {
        period: '2024 – dziś',
        place: 'Praca i praktyki',
        groups: [
          {
            heading: 'Stuntwerk Trostberg',
            sub: 'Treningi boulderingu dla grup dziecięcych · część etatu',
            items: [
              'Od grudnia 2026',
              'Pomagam dzieciom uczyć się techniki, nabierać pewności siebie i dobrze się bawić na ściance',
            ],
          },
          {
            heading: 'Brückner Maschinenbau',
            sub: 'Serwis IT · Siegsdorf',
            items: ['Tydzień, sierpień 2024'],
          },
          {
            heading: 'Schlossbrauerei Stein',
            sub: 'Pomoc w browarze',
            items: ['Tydzień, lipiec 2024'],
          },
        ],
      },
      {
        period: '2014 – dziś',
        place: 'Trzy języki, dwa kraje',
        points: [
          'Początek szkoły w Stroniu Śląskim',
          'Przeprowadzka do Niemiec, na początek klasa językowa w Laichingen',
          'Dziś mówię po polsku, niemiecku i angielsku',
        ],
      },
      {
        period: 'Po godzinach',
        place: 'Co mnie interesuje',
        points: [
          'Programowanie, własny serwer, sprzęt komputerowy i druk 3D',
          'Bouldering, siłownia i wędrówki po górach',
          'Nauka, geografia i astronomia',
        ],
        groups: [{ heading: 'Znajdź mnie w sieci', links: SOCIAL_LINKS }],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: Lang }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
