import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const badges = [
  ['React', 'left-[4%] top-[24%]', 0],
  ['MERN Stack', 'right-[2%] top-[16%]', 0.6],
  ['Data Analysis', 'right-[16%] bottom-[35%]', 1.2],
]

function TypingLabel({ label, delay }) {
  const reduce = useReducedMotion()
  const [visibleCount, setVisibleCount] = useState(reduce ? label.length : 0)

  useEffect(() => {
    if (reduce) {
      setVisibleCount(label.length)
      return
    }

    let index = 0
    let timeout
    const typeNext = () => {
      if (index < label.length) {
        index += 1
        setVisibleCount(index)
        timeout = window.setTimeout(typeNext, 85)
      } else {
        timeout = window.setTimeout(() => {
          index = 0
          setVisibleCount(0)
          timeout = window.setTimeout(typeNext, 450)
        }, 1300)
      }
    }

    timeout = window.setTimeout(typeNext, delay)
    return () => window.clearTimeout(timeout)
  }, [delay, label, reduce])

  return (
    <span role="img" aria-label={label}>
      {[...label].map((letter, i) => (
        <span key={`${letter}-${i}`} aria-hidden="true" className="transition-opacity duration-150" style={{ opacity: i < visibleCount ? 1 : 0 }}>
          {letter === ' ' ? '\u00a0' : letter}
        </span>
      ))}
    </span>
  )
}

export default function HeroPhoto() {
  const reduce = useReducedMotion()
  const enable3D = !reduce
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(pointerY, { stiffness: 150, damping: 22 })
  const rotateY = useSpring(pointerX, { stiffness: 150, damping: 22 })

  const tilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    pointerY.set((0.5 - y) * 9)
    pointerX.set((x - 0.5) * 11)
  }
  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.div
      onMouseMove={enable3D ? tilt : undefined}
      onMouseLeave={enable3D ? resetTilt : undefined}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className="relative mx-auto flex h-[440px] w-full max-w-[580px] items-center justify-center"
    >
      <div className="relative -top-16 z-[1] w-full max-w-[560px] aspect-[1038/868] lg:-top-28">
        <motion.img
          src="/images/hero-workspace-transparent.png"
          alt="Isometric illustration of a developer working at a laptop"
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: [0, -7, 0], scale: 1 }}
          transition={{ opacity: { duration: 0.8 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 0.8 } }}
          className="absolute inset-0 size-full"
        />
        <svg viewBox="0 0 1038 868" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] size-full">
          <motion.rect
            x="654"
            y="479"
            width="5"
            height="12"
            rx="1"
            fill="#4b83bd"
            animate={reduce ? { opacity: 0.8 } : { opacity: [0.9, 0, 0.9] }}
            transition={{ duration: 0.85, repeat: Infinity, ease: 'steps(1)' }}
          />
          {[[596, 583], [620, 594], [646, 605]].map(([x, y], i) => (
            <motion.rect
              key={x}
              x={x}
              y={y}
              width="11"
              height="5"
              rx="1"
              fill="#90b9f4"
              animate={reduce ? { opacity: 0.12 } : { opacity: [0.08, 0.58, 0.08] }}
              transition={{ duration: 0.48, delay: i * 0.16, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      </div>

      {badges.map(([label, pos, delay]) => (
        <motion.span
          key={label}
          style={{ z: enable3D ? 32 : 0 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: reduce ? 0 : [0, -8, 0] }}
          transition={{ opacity: { delay: 0.8 + delay * 0.3 }, scale: { delay: 0.8 + delay * 0.3, type: 'spring' }, y: { duration: 3.5, delay, repeat: Infinity, ease: 'easeInOut' } }}
          className={`absolute z-10 ${pos} rounded-full border border-[#b9c9d6]/80 bg-[#eef5fb]/90 px-3 py-1.5 font-mono text-[10.5px] text-[#456b8d] shadow-[0_5px_18px_rgba(63,103,143,.14)] backdrop-blur`}
        >
          <TypingLabel label={label} delay={900 + delay * 300} />
        </motion.span>
      ))}
    </motion.div>
  )
}
