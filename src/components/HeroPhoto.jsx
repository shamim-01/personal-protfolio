import { motion, useReducedMotion } from 'framer-motion'

const badges = [
  ['React', 'left-[4%] top-[24%]', 0],
  ['MERN Stack', 'right-[2%] top-[16%]', 0.6],
  ['Data Analysis', 'right-[5%] bottom-[14%]', 1.2],
]

export default function HeroPhoto() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto flex h-[440px] w-full max-w-[580px] items-center justify-center">
      <motion.img
        src="/images/hero-workspace.png"
        alt="Isometric illustration of a developer working at a laptop"
        initial={{ opacity: 0, y: 20, scale: 0.94 }}
        animate={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: [0, -7, 0], scale: 1 }}
        transition={{ opacity: { duration: 0.8 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 0.8 } }}
        className="relative -top-10 z-[1] w-full max-w-[560px] mix-blend-multiply lg:-top-20"
      />

      {badges.map(([label, pos, delay]) => (
        <motion.span
          key={label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: reduce ? 0 : [0, -8, 0] }}
          transition={{ opacity: { delay: 0.8 + delay * 0.3 }, scale: { delay: 0.8 + delay * 0.3, type: 'spring' }, y: { duration: 3.5, delay, repeat: Infinity, ease: 'easeInOut' } }}
          className={`absolute z-10 ${pos} rounded-full border border-white/80 bg-white/90 px-3 py-1.5 font-mono text-[10.5px] text-[#456b8d] shadow-[0_5px_18px_rgba(63,103,143,.14)] backdrop-blur`}
        >
          {label}
        </motion.span>
      ))}
    </div>
  )
}
