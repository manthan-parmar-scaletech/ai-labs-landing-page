import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { AINodeBackground } from '../components/AIVisuals'

export default function FinalCTA() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <AINodeBackground className="opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-primary/12 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.12)}
        >
          {/* Label */}
          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <span className="flex items-center gap-2 text-xs font-bold text-primary bg-primary-light border border-primary/20 px-4 py-1.5 rounded-full uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              The next move is yours
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text tracking-tight mb-6 leading-[1.1]"
          >
            Real business challenges{' '}
            <span className="gradient-text">deserve real AI solutions.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-muted leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Book a free 30-minute discovery call. We'll identify your most impactful business
            challenges and show you exactly how AI would solve them — no commitment required.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mb-10">
            <Button size="xl" className="shadow-2xl shadow-primary/30">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Book a Free Demo
            </Button>
            <Button variant="secondary" size="xl">
              Explore Use Cases
            </Button>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted"
          >
            {[
              { icon: '🔒', text: 'SOC 2 Compliant' },
              { icon: '⚡', text: 'Live in 2–4 weeks' },
              { icon: '🎯', text: 'No technical knowledge needed' },
              { icon: '💬', text: 'Free 30-min discovery call' },
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span>{item.icon}</span>
                {item.text}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
