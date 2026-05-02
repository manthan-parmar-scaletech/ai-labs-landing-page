import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const useCases = [
  {
    id: 'support',
    label: 'Customer Support',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    headline: 'Resolve customer issues faster with AI',
    desc: 'Your AI understands every incoming request, resolves common issues instantly, routes complex ones to the right person, and drafts personalized replies — so your team focuses only on what needs them.',
    results: [
      { metric: '80%', label: 'of tickets auto-resolved' },
      { metric: '< 2min', label: 'average response time' },
      { metric: '90%', label: 'customer satisfaction' },
    ],
    tags: ['Ticket routing', 'Auto-replies', 'Sentiment detection', 'Escalation logic'],
  },
  {
    id: 'documents',
    label: 'Document Processing',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    headline: 'Turn documents into data in seconds',
    desc: 'Invoices, contracts, forms, reports — our AI extracts the data you need, validates it, and routes it to the right system. Eliminate manual entry entirely.',
    results: [
      { metric: '10,000+', label: 'documents per hour' },
      { metric: '99.2%', label: 'extraction accuracy' },
      { metric: '95%', label: 'faster than manual' },
    ],
    tags: ['Invoice extraction', 'Contract analysis', 'Data validation', 'ERP sync'],
  },
  {
    id: 'insights',
    label: 'Data Insights',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    headline: 'Know what\'s happening before it becomes a problem',
    desc: 'AI monitors your business data continuously, surfaces insights in plain English, and alerts your team when something needs attention — no analyst required.',
    results: [
      { metric: '24/7', label: 'data monitoring' },
      { metric: '5 min', label: 'from data to insight' },
      { metric: '3x', label: 'faster decisions' },
    ],
    tags: ['Trend detection', 'Anomaly alerts', 'Natural language reports', 'Dashboards'],
  },
  {
    id: 'internal',
    label: 'Internal Operations',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07M8.46 8.46a5 5 0 0 0 0 7.07" />
      </svg>
    ),
    headline: 'Streamline the operations slowing your business down',
    desc: 'HR onboarding, approvals, status updates, reporting, meeting summaries — every internal process that drains time gets handled intelligently by AI.',
    results: [
      { metric: '70%', label: 'less time on admin' },
      { metric: 'Zero', label: 'missed approvals' },
      { metric: '2 weeks', label: 'deployment time' },
    ],
    tags: ['HR AI', 'Smart approvals', 'Meeting summaries', 'Status reporting'],
  },
]

export default function UseCases() {
  const [active, setActive] = useState(0)
  const current = useCases[active]

  return (
    <section id="use-cases" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-14"
        >
          <SectionLabel>Use Cases</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            Works for any team,{' '}
            <span className="gradient-text">any challenge</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted max-w-2xl mx-auto">
            Whether you're a 5-person startup or a 500-person enterprise — we've solved it with AI.
          </motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {useCases.map((uc, i) => (
            <button
              key={uc.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === i
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-surface border border-border text-muted hover:border-primary/40 hover:text-text'
              }`}
            >
              {uc.icon}
              {uc.label}
            </button>
          ))}
        </motion.div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-2 gap-8 p-7 rounded-2xl bg-surface border border-border relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            {/* Left */}
            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold text-text mb-4 leading-snug">
                {current.headline}
              </h3>
              <p className="text-muted leading-relaxed mb-6">{current.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {current.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-primary-light text-primary border border-primary/20">
                    {tag}
                  </span>
                ))}
              </div>

              <Button size="md">
                See This in Action
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
            </div>

            {/* Right — Metrics */}
            <div className="relative z-10 grid grid-cols-3 lg:grid-cols-1 lg:gap-4 gap-3">
              {current.results.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-background border border-border text-center"
                >
                  <div className="text-2xl lg:text-3xl font-black gradient-text mb-1">{r.metric}</div>
                  <div className="text-xs text-muted font-medium">{r.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
