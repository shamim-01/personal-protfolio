import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function HeroPhoto() {
  const reduce = useReducedMotion()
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
      onMouseMove={!reduce ? tilt : undefined}
      onMouseLeave={!reduce ? resetTilt : undefined}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className="relative mx-auto flex h-[420px] w-full max-w-[450px] items-end justify-center overflow-visible sm:h-[500px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-[410px] w-[350px] sm:h-[480px] sm:w-[410px]"
      >
        <motion.img
          src="/images/profile-cutout.png"
          alt="Shamim Alam"
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 79%, rgba(0,0,0,.78) 89%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 79%, rgba(0,0,0,.78) 89%, transparent 100%)',
          }}
          className="absolute bottom-0 left-1/2 h-[112%] w-[112%] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_18px_25px_rgba(63,103,143,.12)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute left-[2%] top-[31%] z-20 flex items-center gap-2 rounded-full border border-white/90 bg-white/95 px-3 py-2 text-[10px] font-semibold text-ink shadow-[0_10px_24px_rgba(63,103,143,.13)]"
      >
        <span className="size-2 rounded-full bg-lime" />
        Software Engineer
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0, y: reduce ? 0 : [0, -5, 0] }}
        transition={{ opacity: { delay: 0.9 }, x: { delay: 0.9 }, y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-[10%] left-[0%] z-20 w-[128px] rounded-[11px] border border-white/90 bg-white/95 p-2.5 shadow-[0_10px_26px_rgba(63,103,143,.12)] backdrop-blur"
      >
        <p className="mb-1.5 font-mono text-[8px] uppercase tracking-[.1em] text-muted">Current role</p>
        <div className="flex items-center gap-1.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#e8f1ff] text-[11px] text-data">↗</span>
          <div>
            <p className="text-[9px] font-semibold leading-3.5 text-ink">Associate UI Engineer</p>
            <p className="text-[8px] text-muted">ERA-InfoTech</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0, y: reduce ? 0 : [0, 5, 0] }}
        transition={{ opacity: { delay: 1.05 }, x: { delay: 1.05 }, y: { duration: 4.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-[9%] right-[0%] z-20 w-[104px] rounded-[11px] border border-white/90 bg-white/95 p-2.5 shadow-[0_10px_26px_rgba(63,103,143,.12)] backdrop-blur"
      >
        <div className="mb-2 flex items-center justify-between">
          <p className="font-mono text-[8px] uppercase tracking-[.08em] text-muted">Projects</p>
          <span className="size-1.5 rounded-full bg-data" />
        </div>
        <div className="flex items-end gap-2">
          <span className="font-serif text-[23px] font-semibold leading-none text-ink">5+</span>
          <span className="pb-0.5 text-[8px] leading-3 text-muted">built</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
