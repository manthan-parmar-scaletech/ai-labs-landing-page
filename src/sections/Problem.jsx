import { motion } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const pains = [
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: 'Too much repetitive work',
    desc: 'Your team spends hours every week on tasks a computer could handle in seconds — copying data, sending emails, routing requests.',
    color: 'text-red-500 bg-red-50 border-red-100 dark:bg-red-950/40 dark:border-red-900/50',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'High operational costs',
    desc: 'Headcount keeps growing to keep up with volume. You hire more people to do the same manual work at ever-increasing cost.',
    color: 'text-orange-500 bg-orange-50 border-orange-100 dark:bg-orange-950/40 dark:border-orange-900/50',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Teams stuck on low-value tasks',
    desc: 'Your best people are buried in admin work instead of strategy and growth. Talent is wasted where it matters most.',
    color: 'text-amber-500 bg-amber-50 border-amber-100 dark:bg-amber-950/40 dark:border-amber-900/50',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M2 10h20" />
      </svg>
    ),
    title: 'Tools that don\'t talk to each other',
    desc: 'You have 10 different software tools and none of them integrate properly. Data lives in silos and nothing flows smoothly.',
    color: 'text-rose-500 bg-rose-50 border-rose-100 dark:bg-rose-950/40 dark:border-rose-900/50',
  },
]

export default function Problem() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle tint */}
      <div className="absolute inset-0 bg-surface/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-16"
        >
          <SectionLabel>The Problem</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            Running a business{' '}
            <span className="gradient-text">shouldn't feel this manual</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted max-w-2xl mx-auto">
            If any of these sound familiar, you're leaving time and money on the table every single day.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer(0.12)}
          className="grid sm:grid-cols-2 gap-5"
        >
          {pains.map((pain, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`flex gap-4 p-6 rounded-2xl border ${pain.color}`}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-white/60 dark:bg-black/20 border border-current/10">
                {pain.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold text-text mb-1.5">{pain.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{pain.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Closing hook */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12 text-base text-muted"
        >
          Sound familiar?{' '}
          <a href="#solution" className="text-primary font-semibold hover:underline">
            Here's how we fix it. →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
