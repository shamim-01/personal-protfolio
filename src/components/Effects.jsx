import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity,
} from 'framer-motion'
import { EASE } from './ui'

// first-visit intro screen (once per browser tab)
export function useIntro() {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(() => {
    try { return sessionStorage.getItem('intro') === '1' } catch { return false }
  })
  useEffect(() => {
    if (ready) return
    const t = setTimeout(() => {
      setReady(true)
      try { sessionStorage.setItem('intro', '1') } catch { /* storage blocked */ }
    }, reduce ? 0 : 1400)
    return () => clearTimeout(t)
  }, [ready, reduce])
  return ready
}

export function Intro({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] grid place-items-center bg-bg"
          exit={{ y: '-100%', transition: { duration: 0.7, ease: EASE } }}
        >
          <div className="text-center">
            <div className="flex justify-center font-serif text-[clamp(34px,8vw,64px)] font-semibold">
              {[...'Shamim Alam.'].map((c, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className={c === '.' ? 'text-[#4b83bd]' : 'text-[#172a3a]'}>{c === ' ' ? '\u00a0' : c}</motion.span>
              ))}
            </div>
            <motion.div className="mx-auto mt-4 h-[2px] w-52 origin-left bg-lime" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// soft glow + ring that trail the mouse (desktop only)
export function CursorGlow() {
  const reduce = useReducedMotion()
  const [fine] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)
  const [hot, setHot] = useState(false)
  const x = useMotionValue(-500), y = useMotionValue(-500)
  const rx = useSpring(x, { stiffness: 350, damping: 28 }), ry = useSpring(y, { stiffness: 350, damping: 28 })
  const gx = useSpring(x, { stiffness: 70, damping: 20 }), gy = useSpring(y, { stiffness: 70, damping: 20 })

  useEffect(() => {
    if (!fine) return
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      setHot(!!e.target.closest?.('a, button'))
    }
    addEventListener('mousemove', move, { passive: true })
    return () => removeEventListener('mousemove', move)
  }, [fine, x, y])

  if (!fine || reduce) return null
  return (
    <>
      <motion.div aria-hidden style={{ x: gx, y: gy }} className="pointer-events-none fixed left-0 top-0 z-40">
        <div className="size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(75,131,189,.10),transparent_65%)]" />
      </motion.div>
      <motion.div aria-hidden style={{ x: rx, y: ry }} className="pointer-events-none fixed left-0 top-0 z-[150]">
        <motion.div animate={{ scale: hot ? 1.8 : 1, opacity: hot ? 0.9 : 0.55 }} className="-ml-4 -mt-4 size-8 rounded-full border border-lime" />
      </motion.div>
    </>
  )
}

// giant outlined text that slides sideways; speeds up / reverses with scrolling
export function VelocityBand({ text, direction = 1 }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const boost = useTransform(useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 }), [-1500, 0, 1500], [-5, 0, 5], { clamp: false })
  const base = useMotionValue(0)
  const x = useTransform(base, (v) => `${((((v % 25) + 25) % 25) - 25)}%`)
  const dir = useRef(direction)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const b = boost.get()
    if (b < 0) dir.current = -direction
    else if (b > 0) dir.current = direction
    base.set(base.get() + dir.current * 1.6 * (1 + Math.abs(b)) * (Math.min(delta, 50) / 1000))
  })

  return (
    <div aria-hidden className="overflow-hidden whitespace-nowrap border-y border-soft py-4">
      <motion.div style={{ x }} className="flex w-max">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="pr-10 font-serif text-[clamp(44px,8vw,96px)] font-semibold uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(75,131,189,.45)]">{text} ✦</span>
        ))}
      </motion.div>
    </div>
  )
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

// paragraph that "lights up" word by word as you scroll
export function ScrollWords({ text, className }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'end 0.65'] })
  const words = text.split(' ')
  if (reduce) return <p className={className}>{text}</p>
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  )
}

export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)
  useEffect(() => scrollY.on('change', (v) => setShow(v > 600)), [scrollY])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#top" aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ y: -4 }}
          className="fixed bottom-5 right-5 z-50 grid size-12 place-items-center rounded-full bg-panel text-lime no-underline"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
            <motion.circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
          </svg>
          ↑
        </motion.a>
      )}
    </AnimatePresence>
  )
}

// small lights drifting upward across the whole page
export function Particles() {
  const reduce = useReducedMotion()
  const [dots] = useState(() => Array.from({ length: 26 }, () => ({
    left: Math.random() * 100, size: 2 + Math.random() * 3,
    duration: 10 + Math.random() * 14, delay: -Math.random() * 24,
  })))
  if (reduce) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {dots.map((d, i) => (
        <motion.span
          key={i} className="absolute top-0 rounded-full bg-lime"
          style={{ left: `${d.left}%`, width: d.size, height: d.size }}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{ y: '-5vh', opacity: [0, 0.6, 0] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  )
}
