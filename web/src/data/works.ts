// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

import type { Lang } from './lang'

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<Lang, WorksLang> = {
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'More about this soon.',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'portfolio',
        no: '01',
        title: '3D Portfolio',
        tagline: 'The site you are on',
        items: [
          { name: 'This website', meta: 'Web · 3D', slug: 'this-website' },
          { name: '3D character', meta: 'Blender', slug: 'character' },
          { name: 'Holographic sticker pack', meta: 'Design', slug: 'stickers' },
        ],
      },
      {
        id: 'alps',
        no: '02',
        title: 'Crossing the Alps',
        tagline: 'Proud of this one',
        items: [{ name: 'Alpenüberquerung', meta: 'School project · Year 11', slug: 'alps' }],
      },
    ],
  },
  de: {
    title: 'Projekte',
    closeLabel: 'Zurück',
    openLabel: 'Ansehen',
    hint: 'Weiter scrollen',
    awardsLabel: 'Auszeichnungen',
    visitLabel: 'Website öffnen',
    detailPlaceholder: 'Mehr dazu bald.',
    phImageLabel: 'Bild / Video',
    phButtonLabel: 'Link',
    countLabel: (n) => `${n} Projekte`,
    sections: [
      {
        id: 'portfolio',
        no: '01',
        title: '3D-Portfolio',
        tagline: 'Die Seite, auf der du gerade bist',
        items: [
          { name: 'Diese Website', meta: 'Web · 3D', slug: 'this-website' },
          { name: '3D-Figur', meta: 'Blender', slug: 'character' },
          { name: 'Holografische Sticker', meta: 'Design', slug: 'stickers' },
        ],
      },
      {
        id: 'alps',
        no: '02',
        title: 'Alpenüberquerung',
        tagline: 'Darauf bin ich stolz',
        items: [{ name: 'Mit dem Mountainbike über die Alpen', meta: 'Schulprojekt · 11. Klasse', slug: 'alps' }],
      },
    ],
  },
  pl: {
    title: 'Projekty',
    closeLabel: 'Wróć',
    openLabel: 'Zobacz',
    hint: 'Przewijaj dalej',
    awardsLabel: 'Nagrody',
    visitLabel: 'Otwórz stronę',
    detailPlaceholder: 'Wkrótce więcej.',
    phImageLabel: 'Zdjęcie / wideo',
    phButtonLabel: 'Link',
    countLabel: (n) => `Projekty: ${n}`,
    sections: [
      {
        id: 'portfolio',
        no: '01',
        title: 'Portfolio 3D',
        tagline: 'Strona, na której jesteś',
        items: [
          { name: 'Ta strona', meta: 'Web · 3D', slug: 'this-website' },
          { name: 'Postać 3D', meta: 'Blender', slug: 'character' },
          { name: 'Holograficzne naklejki', meta: 'Design', slug: 'stickers' },
        ],
      },
      {
        id: 'alps',
        no: '02',
        title: 'Przez Alpy',
        tagline: 'Mój powód do dumy',
        items: [{ name: 'Rowerem górskim przez Alpy', meta: 'Projekt szkolny · 11. klasa', slug: 'alps' }],
      },
    ],
  },
}

// Cover picture for each section, keyed by section id.
export const SECTION_COVERS: Record<string, string> = {
  portfolio: `${import.meta.env.BASE_URL}images/clay-model.jpg`,
  alps: `${import.meta.env.BASE_URL}images/works/alps-lake.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
