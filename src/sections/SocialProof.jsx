import { motion } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const testimonials = [
  {
    quote: "We cut our customer support costs by 52% in the first three months. The AI handles the routine tickets flawlessly — our team now focuses on the complex cases that actually need human judgment.",
    name: 'Sarah Chen',
    role: 'VP of Operations',
    company: 'TechScale Inc.',
    avatar: 'SC',
    color: 'bg-blue-500',
  },
  {
    quote: "Implementation was shockingly fast. I expected a 3-month project. We were live in 12 days. The AI Labs team understood our business immediately and built exactly what we needed.",
    name: 'Marcus Reynolds',
    role: 'CEO',
    company: 'Apex Logistics',
    avatar: 'MR',
    color: 'bg-violet-500',
  },
  {
    quote: "Our team was skeptical about AI. AI Labs' approach changed that — they showed us exactly what would be automated and why. Now the team loves it. Productivity is up 3x.",
    name: 'Priya Nair',
    role: 'Head of Product',
    company: 'NovaBuild',
    avatar: 'PN',
    color: 'bg-emerald-500',
  },
]

const logos = [
  'Accenture', 'Salesforce', 'HubSpot', 'Zendesk', 'Stripe', 'Notion',
]

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function SocialProof() {
  return (
    <section className="py-24 lg:py-32 bg-surface/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-16"
        >
          <SectionLabel>Social Proof</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            Teams that automated{' '}
            <span className="gradient-text">love what happened next</span>
          </motion.h2>
        </motion.div>

        {/* Logo Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-center text-xs font-semibold text-muted uppercase tracking-widest mb-6">
            Trusted by teams at leading companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
            {logos.map((logo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="px-5 py-2.5 rounded-xl bg-background border border-border text-sm font-bold text-muted hover:text-text hover:border-primary/30 transition-all cursor-default"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer(0.12)}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="p-6 rounded-2xl bg-background border border-border flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-6 translate-x-6" />

              <StarRating />
              <blockquote className="mt-4 text-sm text-text leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text">{t.name}</div>
                  <div className="text-xs text-muted">{t.role} · {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
