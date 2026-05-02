import { motion } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { NeuralNetworkIllustration } from '../components/AIVisuals'

const steps = [
  {
    number: '01',
    title: 'We understand your business',
    desc: 'We sit down with your team, learn your challenges deeply, and identify exactly where AI can create the most impact.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'We build custom AI solutions',
    desc: 'No templates. No one-size-fits-all. We engineer AI solutions specifically designed for your business challenges and goals.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'We deploy and you scale',
    desc: 'We handle the entire rollout, train your team, and stay onboard to iterate. You focus on growth — not implementation.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
]

export default function Solution() {
  return (
    <section id="solution" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Copy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer(0.12)}
          >
            <SectionLabel>The Solution</SectionLabel>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
            >
              Your business —{' '}
              <span className="gradient-text">powered by AI</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted leading-relaxed mb-8">
              We don't sell you a platform and wish you luck. We become your AI team —
              understanding your operations deeply and building solutions that actually work.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Button size="lg">
                Book a Free Discovery Call
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
              <NeuralNetworkIllustration />
              <p className="mt-3 text-xs text-muted text-center font-mono tracking-widest uppercase opacity-60">
                AI reasoning engine
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Steps */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer(0.15)}
            className="space-y-4"
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ x: 6 }}
                transition={{ duration: 0.2 }}
                className="flex gap-5 p-5 rounded-2xl bg-surface border border-border hover:border-primary/40 hover:bg-primary-light/30 transition-colors"
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  {step.icon}
                </div>
                {/* Text */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-primary/50 font-mono">{step.number}</span>
                    <h3 className="text-base font-semibold text-text">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
