import { useState } from 'react'
import { motion } from 'framer-motion'
import { nav, profile } from '../data'
import { useScrollSpy } from '../hooks'
import { EASE } from './ui'

export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy([...nav.map(([id]) => id), 'contact'])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="sticky top-0 z-50 border-b border-[#dfe8ef] bg-[#f7fbff]/95 pt-[env(safe-area-inset-top)] text-[#101820] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-5 py-3 sm:px-8 sm:py-3.5">
        <a href="#top" className="relative flex items-center gap-2.5 no-underline">
          <span className="text-[14px] font-bold tracking-[-0.02em]">Shamim Alam<span className="text-[#4b83bd]">.</span></span>
        </a>

        <nav className="hidden items-center gap-[18px] min-[860px]:flex min-[1000px]:gap-[30px]">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`relative py-1 text-[12px] no-underline transition-colors ${active === id ? 'font-medium text-[#101820]' : 'text-[#6f7d86] hover:text-[#101820]'}`}>
              {label}
              {active === id && (
                <motion.span layoutId="nav-underline" transition={{ type: 'spring', stiffness: 380, damping: 30 }} className="absolute inset-x-0 -bottom-[3px] h-[1.5px] bg-[#90b9f4]" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden rounded-full bg-[#90b9f4] px-4 py-2 text-[12px] font-semibold text-[#17314a] no-underline transition-colors hover:bg-[#7da9e8] min-[860px]:inline-flex">
            Get in touch ↗
          </a>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex size-[34px] cursor-pointer flex-col justify-center gap-[5px] border-0 bg-transparent p-0 min-[860px]:hidden">
            <span className={`block h-[1.5px] w-full bg-ink transition ${open ? 'translate-y-[6.5px] rotate-45' : ''}`} />
            <span className={`block h-[1.5px] w-full bg-ink transition ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-[1.5px] w-full bg-ink transition ${open ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      <nav className={`flex flex-col overflow-hidden border-soft bg-panel transition-[max-height] duration-300 min-[860px]:hidden ${open ? 'max-h-[420px] border-b' : 'max-h-0'}`}>
        {nav.map(([id, label], i) => (
          <motion.a initial={false} animate={{ x: open ? 0 : -24, opacity: open ? 1 : 0 }} transition={{ delay: open ? i * 0.05 : 0 }} key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`border-t border-soft px-5 py-4 text-[15px] no-underline transition-[padding,color] hover:pl-[26px] hover:text-lime ${active === id ? 'pl-[26px] text-lime' : 'text-muted'}`}>
            {label}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  )
}
