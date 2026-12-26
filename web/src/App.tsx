import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import LangSwitch from './ui/LangSwitch'
import { initialLang, rememberLang, type Lang } from './data/lang'
import { useStore } from './store'

function Backdrop() {
  // 点击空白处收起详情
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

interface Copy {
  title: string
  paragraphs: string[]
  scroll: string
  role: string
  topics: string
  based: string
  credit: string
  description: string
}

const COPY: Record<Lang, Copy> = {
  en: {
    title: 'About Adam',
    paragraphs: [
      "I'm Adam, a student at Schule Schloss Stein in Bavaria. I like working with my hands and with computers: hardware, software, soldering, video and design. I started school in Poland, live in Germany, and speak Polish, German and English.",
    ],
    scroll: 'SCROLL',
    role: 'Student & Maker',
    topics: 'Tech · Design · Science',
    based: 'Based in Bavaria',
    credit: 'Original 3D portfolio code by Sen Zheng',
    description: 'Adam Jasnowski, student at Schule Schloss Stein in Bavaria. A résumé in 3D.',
  },
  de: {
    title: 'Über Adam',
    paragraphs: [
      'Ich bin Adam und gehe auf die Schule Schloss Stein in Bayern. Ich arbeite gern mit den Händen und am Computer: Hardware, Software, Löten, Video und Design. Meine Schulzeit hat in Polen begonnen. Heute lebe ich in Deutschland und spreche Polnisch, Deutsch und Englisch.',
    ],
    scroll: 'SCROLLEN',
    role: 'Schule & Technik',
    topics: 'Technik · Design · Wissenschaft',
    based: 'Zu Hause in Bayern',
    credit: 'Ursprünglicher 3D-Portfolio-Code von Sen Zheng',
    description: 'Adam Jasnowski, Schule Schloss Stein in Bayern. Ein Lebenslauf in 3D.',
  },
  pl: {
    title: 'O mnie',
    paragraphs: [
      'Mam na imię Adam i uczę się w Schule Schloss Stein w Bawarii. Lubię pracę rękami i przy komputerze: sprzęt, oprogramowanie, lutowanie, wideo i projektowanie. Moja szkolna droga zaczęła się w Polsce. Dziś mieszkam w Niemczech i mówię po polsku, niemiecku i angielsku.',
    ],
    scroll: 'PRZEWIŃ',
    role: 'Szkoła i technika',
    topics: 'Technika · Design · Nauka',
    based: 'Mieszkam w Bawarii',
    credit: 'Oryginalny kod portfolio 3D: Sen Zheng',
    description: 'Adam Jasnowski, Schule Schloss Stein w Bawarii. CV w 3D.',
  },
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, paragraphs, scroll } = COPY[lang]
  const aboutRef = useRef<HTMLDivElement>(null)
  // 0 at rest, 1 when the text reaches the top. The effect starts at 60% of the screen height,
  // or at the text's own resting place if that is higher (long text on a phone), so the
  // text is always sharp before scrolling.
  const { scrollY } = useScroll()
  const scrollYProgress = useTransform(scrollY, (y) => {
    const el = aboutRef.current
    if (!el) return 0
    const top = el.getBoundingClientRect().top
    const start = Math.max(1, Math.min(window.innerHeight * 0.6, top + y))
    return Math.min(1, Math.max(0, (start - top) / start))
  })
  // 透明度在 about 顶部升到约 30vh 时归 0：起点 60%→进度 p 时顶部在 0.6×(1−p)，
  // 令 =0.3 解得 p=0.5，故 opacity 区间 [0, 0.5]
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  // 视差：标题上升更快、字距随滚动拉开；正文上升慢一点
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const titleSpacing = useTransform(scrollYProgress, [0, 1], ['0.01em', '0.42em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        ref={aboutRef}
        style={{ filter: blur, opacity }}
      >
        {/* 入场动画放内层，避免其 fill 锁住 opacity 覆盖外层滚动 opacity */}
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {title}
          </motion.h1>
          {paragraphs.map((p, i) => (
            <motion.p key={i} className="about-body" style={{ y: bodyY }}>
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{scroll}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = COPY[lang]
  useEffect(() => {
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', COPY[lang].description)
  }, [lang])
  const changeLang = (l: Lang) => {
    rememberLang(l)
    setLang(l)
  }
  const { scrollY } = useScroll()
  // 作品区蒙层：以作品区顶部从视口底进入到视口中部的进度，驱动 3D 渐暗 + 模糊
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.41)'] // 压暗减半（原 0.82）
  )
  const fogBlur = useTransform(worksProgress, [0, 1], ['blur(0px)', 'blur(10px)'])
  // 滚动渐暗：离开首屏后压暗 3D 场景，保证履历文字可读
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  // 首屏滚动提示随之淡出
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // 首屏底部渐变底色：开始滑动后淡出
  const heroGradientOpacity = useTransform(scrollY, [0, 240], [1, 0])
  // 磨砂右轨：进入履历区后淡入（首屏不磨砂）
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // 首屏装饰画框/角标：滚动后淡出
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])
  // Once faded out, the language switch must not catch clicks or keyboard focus
  const cornerVisibility = useTransform(scrollY, (y) => (y < 280 ? 'visible' : 'hidden'))

  return (
    <>
      {/* 加载遮罩：模型全部加载完成前覆盖全屏，完成后淡出 */}
      <LoadingScreen />

      {/* 固定的 3D 背景 */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0e16']} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* 滚动渐暗蒙层 */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

      {/* 作品区固定蒙层：仅压暗（减半），模糊先注释掉 */}
      <motion.div
        className="stage-fog"
        style={{ background: fogBg /* , backdropFilter: fogBlur, WebkitBackdropFilter: fogBlur */ }}
        aria-hidden="true"
      />

      {/* 固定磨砂右轨（进入履历区淡入） */}
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      {/* 首屏底部渐变底色，滚动后淡出 —— 暂时注释查看效果 */}
      {/* <motion.div
        className="hero-gradient"
        style={{ opacity: heroGradientOpacity }}
        aria-hidden="true"
      /> */}


      {/* 首屏装饰：发丝内框 + 四角定位标 + 角标元数据（随滚动淡出） */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Adam Jasnowski</span>
          <span>{t.role}</span>
        </div>
        <div className="hero-meta hm-tr">Portfolio — 2026</div>
        <div className="hero-meta hm-bl">{t.topics}</div>
        <div className="hero-meta hm-right">{t.based}</div>
      </motion.div>

      <motion.div
        className="lang-corner"
        style={{ opacity: heroChromeOpacity, visibility: cornerVisibility }}
      >
        <LangSwitch lang={lang} onChange={changeLang} />
      </motion.div>

      {/* 全屏胶片噪点蒙层（multiply 混合） */}
      <NoiseOverlay />

      {/* 可滚动内容 */}
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
        <footer className="site-credit">
          <LangSwitch lang={lang} onChange={changeLang} />
          <a href="https://about.senbuzy.com" target="_blank" rel="noopener noreferrer">
            {t.credit}
          </a>
        </footer>
      </main>
    </>
  )
}
