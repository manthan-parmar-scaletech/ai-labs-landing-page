import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import SectionLabel from '../components/ui/SectionLabel'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

function CountUp({ to, suffix = '', duration = 2 }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let start = 0
    const step = to / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= to) { setValue(to); clearInterval(timer) }
      else setValue(Math.floor(start))
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [started, to, duration])

  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>
}

const benefits = [
  {
    stat: { value: 40, suffix: '%+' },
    label: 'Operational Time Saved',
    desc: 'AI-powered solutions cut the time your team spends on routine work — freeing them for what actually drives growth.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    stat: { value: 60, suffix: '%' },
    label: 'Reduction in Manual Work',
    desc: 'The most time-consuming parts of your operations get handled automatically, with greater accuracy than any human.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    stat: { value: 3, suffix: 'x' },
    label: 'Team Productivity Boost',
    desc: 'When admin vanishes, output per person multiplies. The same team achieves dramatically more — without burning out.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    stat: { value: 10, suffix: 'x' },
    label: 'Scale Without More Hiring',
    desc: 'Handle 10x the volume with the same team. AI absorbs the growth so your headcount stays lean as revenue climbs.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
]

export default function Benefits() {
  return (
    <section className="py-24 lg:py-32 bg-surface/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/6 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-16"
        >
          <SectionLabel>Real Results</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            Numbers that move{' '}
            <span className="gradient-text">your bottom line</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted max-w-2xl mx-auto">
            These aren't projections. They're the outcomes our clients actually see after deploying custom AI solutions.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer(0.12)}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="bg-background border border-border rounded-2xl p-6 relative overflow-hidden group hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all"
            >
              {/* Decorative corner glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/8 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity -translate-y-6 translate-x-6" />

              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                {b.icon}
              </div>
              <div className="text-4xl font-black gradient-text mb-1">
                <CountUp to={b.stat.value} suffix={b.stat.suffix} />
              </div>
              <div className="text-sm font-semibold text-text mb-2">{b.label}</div>
              <p className="text-xs text-muted leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
