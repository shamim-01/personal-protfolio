import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { W, EASE, Reveal, SectionHead, use3D } from './ui'
import { projects } from '../data'

const ProjectOrbitalField = lazy(() => import('./Scene').then((m) => ({ default: m.ProjectOrbitalField })))

function Preview({ item, x, y }) {
  const springX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.35 })
  const [loaded, setLoaded] = useState(false)
  return (
    <motion.div
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0, scale: 0.82, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.88, rotate: 2 }}
      transition={{ duration: 0.28, ease: EASE }}
      className="pointer-events-none fixed left-0 top-0 z-[60] w-[300px] overflow-hidden rounded-[14px] border border-lime/30 bg-panel shadow-[0_24px_70px_rgba(23,42,58,.28)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-soft">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-soft via-panel to-soft" />}
        <motion.img
          src={item.src}
          alt={`${item.name} project preview`}
          onLoad={() => setLoaded(true)}
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: loaded ? 1.03 : 1.12, opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="block size-full object-cover object-top"
        />
        <motion.div
          aria-hidden
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="mb-0.5 font-mono text-[9.5px] uppercase tracking-[.16em] text-data">Live preview</p>
          <p className="text-[13px] font-semibold text-ink">{item.name}</p>
        </div>
        <motion.span animate={{ rotate: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-lime">↗</motion.span>
      </div>
    </motion.div>
  )
}

function Row({ p, index, onPreview, onMove }) {
  const [open, setOpen] = useState(false)
  const [imgOk, setImgOk] = useState(false)
  useEffect(() => { const i = new Image(); i.onload = () => setImgOk(true); i.src = p.shot }, [p.shot])
  const linkCls = 'inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-[7px] font-mono transition-colors hover:border-lime hover:text-lime'

  return (
    <Reveal
      x={index % 2 ? -70 : 70}
      onMouseEnter={(e) => imgOk && onPreview({ src: p.shot, name: p.name }, e)}
      onMouseMove={onMove}
      onMouseLeave={() => onPreview(null)}
      className="group relative border-t border-soft px-4 py-6.5 transition-colors last:border-b hover:bg-lime/[.03] sm:px-7 sm:py-8"
    >
      <span className="absolute left-0 top-[-1px] h-px w-full origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
      <div className="grid grid-cols-[28px_1fr_auto] items-start gap-x-3.5 gap-y-2.5 md:grid-cols-[60px_1.4fr_1fr] md:items-center md:gap-6">
        <div className="pl-1 font-mono text-[13px] text-muted transition-colors group-hover:text-lime">{String(index).padStart(2, '0')}</div>
        <div>
          <h3 className="mb-2 font-serif text-[26px] font-semibold transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime">{p.name}</h3>
          <p className="max-w-[44ch] text-[14.5px] text-muted">{p.desc}</p>
        </div>
        <div className="flex flex-wrap gap-2 max-md:flex-col max-md:items-end max-md:gap-1.5">
          {p.tags.map((t) => (
            <motion.span key={t} whileHover={{ y: -2 }} className="rounded-full border border-lime/25 px-[9px] py-[3px] font-mono text-[11.5px] text-data transition-colors group-hover:border-lime">{t}</motion.span>
          ))}
        </div>

        <div className="col-span-full mt-5 flex flex-wrap items-center gap-3">
          {p.live && <a className={`${linkCls} text-[13px] no-underline`} href={p.live} target="_blank" rel="noopener noreferrer">Live ↗</a>}
          <a className={`${linkCls} group/l text-[13px] no-underline`} href={p.repo} target="_blank" rel="noopener noreferrer">
            View <span className="transition-transform group-hover/l:translate-x-1">→</span>
          </a>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`${linkCls} cursor-pointer bg-transparent text-xs text-muted`}>
            <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.3 }} className="inline-block">+</motion.span>
            {open ? 'Close' : 'Case study'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="ov"
              className="col-span-full overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <motion.div
                initial="hidden" animate="show"
                variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
                className="mt-4 grid gap-5.5 rounded-xl border border-line bg-panel p-6 md:grid-cols-2"
              >
                {imgOk && (
                  <motion.figure variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }} className="m-0 overflow-hidden rounded-[10px] border border-line md:col-span-2">
                    <img src={p.shot} alt={`${p.name} screenshot`} className="max-h-[300px] w-full object-cover object-top" />
                  </motion.figure>
                )}
                {[['Role', p.role], ['Impact', p.impact], ['Problem', p.problem], ['Solution', p.solution]].map(([h, t]) => (
                  <motion.div key={h} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
                    <h5 className="mb-2 font-mono text-[11.5px] uppercase tracking-[.04em] text-data">{h}</h5>
                    <p className="text-sm">{t}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const groups = [...new Set(projects.map((p) => p.group))]
  const [preview, setPreview] = useState(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const canHover = typeof window !== 'undefined' && matchMedia('(hover:hover)').matches
  const show3D = use3D(800)

  const movePreview = (e) => {
    const width = 300
    const x = e.clientX + width + 36 > window.innerWidth ? e.clientX - width - 36 : e.clientX + 24
    const y = Math.max(12, Math.min(e.clientY - 110, window.innerHeight - 250))
    mx.set(x)
    my.set(y)
  }

  const previewProject = (item, event) => {
    if (!item) {
      setPreview(null)
      return
    }
    setPreview(item)
    if (event) movePreview(event)
  }

  let n = 0
  return (
    <section id="projects" className="overflow-x-clip py-22">
      <div className={W}>
        <div className="relative">
          {show3D && (
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.8, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="pointer-events-none absolute -right-16 -top-16 h-[230px] w-[230px]"
            >
              <Suspense fallback={null}><ProjectOrbitalField /></Suspense>
            </motion.div>
          )}
          <SectionHead tag="things I've built" right="hover to preview" title="Projects I've shipped." />
        </div>
        {groups.map((g, gi) => (
          <div key={g}>
            <Reveal className={`mb-1 font-mono text-xs tracking-[.04em] text-data ${gi ? 'mt-11' : ''}`}>{`// ${g}`}</Reveal>
            {projects.filter((p) => p.group === g).map((p) => (
              <Row key={p.name} p={p} index={++n} onPreview={canHover ? previewProject : () => {}} onMove={canHover ? movePreview : () => {}} />
            ))}
          </div>
        ))}
      </div>
      <AnimatePresence>{preview && <Preview key={preview.name} item={preview} x={mx} y={my} />}</AnimatePresence>
    </section>
  )
}
