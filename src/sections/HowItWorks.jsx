import { motion } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const steps = [
  {
    step: '01',
    title: 'We understand your business',
    desc: 'We start with a deep-dive session — understanding your challenges, identifying pain points, and learning your goals. No assumptions.',
    detail: 'Free 60-min strategy call',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'We design your AI solution',
    desc: 'Our team engineers a custom AI solution tailored exactly to your use case — then presents a clear plan before any build begins.',
    detail: 'Blueprint delivered in 5 days',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'We deploy the solution',
    desc: 'We build, test, and roll out your AI solution with zero disruption to your existing operations. Your team gets full training.',
    detail: 'Live in 2–4 weeks',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l2-8z" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'You scale effortlessly',
    desc: 'With AI solutions delivering results, your team shifts focus to high-value work. We stay available to optimize and expand.',
    detail: 'Ongoing support included',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-surface/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-primary/6 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-16"
        >
          <SectionLabel>How It Works</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            From first call to{' '}
            <span className="gradient-text">real AI impact</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted max-w-2xl mx-auto">
            A simple, proven process — designed so you never have to touch the technical side.
          </motion.p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer(0.15)}
            className="grid grid-cols-4 gap-6 relative"
          >
            {/* Connecting line */}
            <div className="absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-border via-primary/30 to-border" />

            {steps.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center">
                {/* Step circle */}
                <div className="relative mb-6 z-10">
                  <div className="w-20 h-20 rounded-2xl bg-background border-2 border-primary/30 flex items-center justify-center text-primary shadow-lg shadow-primary/10">
                    {s.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 text-[10px] font-bold bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-text mb-2">{s.title}</h3>
                <p className="text-xs text-muted leading-relaxed mb-3">{s.desc}</p>
                <span className="text-[11px] font-semibold text-primary bg-primary-light px-2.5 py-1 rounded-full">
                  {s.detail}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer(0.12)}
            className="space-y-4"
          >
            {steps.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex gap-4 p-5 rounded-2xl bg-background border border-border"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  {s.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-primary/50 mb-0.5 font-mono">STEP {s.step}</div>
                  <h3 className="text-sm font-bold text-text mb-1">{s.title}</h3>
                  <p className="text-xs text-muted leading-relaxed mb-2">{s.desc}</p>
                  <span className="text-[11px] font-semibold text-primary bg-primary-light px-2 py-0.5 rounded-full">
                    {s.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 text-center"
        >
          <Button size="lg">
            Start Your Journey — Book a Demo
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
