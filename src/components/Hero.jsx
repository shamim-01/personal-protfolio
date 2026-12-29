import { lazy, Suspense } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { W, EASE, Magnetic, use3D } from './ui'
import HeroPhoto from './HeroPhoto'
import { useTyped, useClock } from '../hooks'
import { profile, building, ticker } from '../data'

const Network = lazy(() => import('./Scene').then((m) => ({ default: m.HeroNetwork })))

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }
const item = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const slide = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } }

// big title: every letter rises out of a mask
function Letters({ text }) {
  return (
    <span aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden className="-mb-[.1em] inline-block overflow-hidden pb-[.1em] align-bottom">
          <motion.span
            className="animate-namewave inline-block cursor-default"
            style={{ animationDelay: `${2 + i * 0.12}s` }}
            variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.1 + i * 0.05 } } }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ ready }) {
  const typed = useTyped(profile.roles)
  const time = useClock()
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 700], [0, 110])
  const y2 = useTransform(scrollY, [0, 700], [0, -70])

  return (
    <section id="now" className="relative overflow-hidden bg-[#eef5fb] text-[#111820]">
      <motion.div variants={container} initial="hidden" animate={ready ? 'show' : 'hidden'} className={`${W} relative grid min-h-[520px] items-center gap-4 lg:grid-cols-[1.2fr_.8fr]`}>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[#d5e1ea]" />
        <div className="relative z-10 min-w-0 py-14 md:py-16 lg:pr-8">
          <motion.p variants={item} className="mb-2 flex min-w-0 items-baseline overflow-hidden whitespace-nowrap text-[12px] font-medium text-[#71808a] sm:text-[12.5px]">
            <span className="shrink-0">Hey, I'm&nbsp;</span>
            <span className="shrink-0 font-semibold text-[#3f6688]">Shamim Alam</span>
            <span className="shrink-0">&nbsp;—&nbsp;</span>
            <span className="min-w-0 truncate text-[#5f7891]">{typed}</span>
          </motion.p>
          <motion.h1 variants={{ hidden: {}, show: {} }} className="mb-5 max-w-[620px] font-serif text-[clamp(43px,5.2vw,68px)] font-black leading-[1.02] tracking-[-0.035em] text-[#101820]">
            I Build Digital<br />Products That <span className="text-lime">Matter</span>
          </motion.h1>
          <motion.p variants={item} className="max-w-[58ch] text-[13.5px] leading-6 text-[#6d7d88]">
            {profile.intro}
          </motion.p>
          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <a href={profile.cv} download className="shine inline-flex items-center gap-2 rounded-full bg-[#90b9f4] px-5 py-2.5 text-[12px] font-semibold text-[#17314a] no-underline transition-shadow hover:shadow-[0_8px_22px_rgba(88,143,210,.22)]">
                Download CV <span className="flex size-6 items-center justify-center rounded-full bg-[#17283a] text-white">↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#projects" className="inline-flex items-center rounded-full border border-[#b9c9d6] px-5 py-2.5 text-[12px] font-semibold text-[#17314a] no-underline transition-colors hover:border-[#90b9f4]">
                View projects →
              </a>
            </Magnetic>
          </motion.div>
          <motion.div variants={item} className="mt-8 grid max-w-[390px] grid-cols-3 gap-5">
            {[
              ['5+', 'Projects built'],
              ['1000+', 'Records analyzed'],
              ['2', 'Work domains'],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-[#b9c9d6] pl-3 first:border-l-0 first:pl-0">
                <b className="block font-serif text-[24px] leading-none text-[#172a3a]">{value}</b>
                <span className="mt-2 block text-[10.5px] leading-4 text-[#71808a]">{label}</span>
              </div>
            ))}
          </motion.div>
          <motion.div variants={item} className="mt-7 flex items-center gap-2">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex size-7 items-center justify-center rounded-full border border-[#d6e0e8] bg-[#f9fbfd] text-[10px] font-bold no-underline">in</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex size-7 items-center justify-center rounded-full border border-[#d6e0e8] bg-[#f9fbfd] text-[10px] font-bold no-underline">gh</a>
            <span className="ml-1 text-[10.5px] text-[#71808a]">Dhaka, Bangladesh · {time}</span>
          </motion.div>
          <motion.div variants={item} className="mt-5 border-t border-[#d5e1ea] pt-3 text-[11.5px] text-[#71808a]">
            now → <b className="font-medium text-[#3f6688]">{profile.now}</b>
          </motion.div>
        </div>

        <motion.div variants={container} className="relative self-center lg:justify-self-center">
          <motion.div variants={item}>
            {ready ? <HeroPhoto /> : <div className="mx-auto aspect-square w-full max-w-[380px]" />}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
