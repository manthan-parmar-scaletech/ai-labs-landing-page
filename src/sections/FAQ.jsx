import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const faqs = [
  {
    q: 'Do I need any AI or technical knowledge?',
    a: 'None whatsoever. We handle all the technical complexity. You tell us what your business needs and we build it. Your involvement is explaining your processes — we take it from there.',
  },
  {
    q: 'How long does implementation take?',
    a: 'Most clients are live with their first AI solution in 2–4 weeks. We start with your highest-impact use case, deploy it fast, and then expand from there. You see results within the first month.',
  },
  {
    q: 'Will this disrupt our existing operations?',
    a: 'No. We design our rollouts to integrate alongside your existing tools and processes. Your team keeps working as normal during implementation. We test thoroughly before anything goes live.',
  },
  {
    q: 'Is our data secure?',
    a: 'Yes — enterprise-grade security from day one. SOC 2 Type II compliance, end-to-end encryption, and your data never leaves your designated infrastructure. We can also work within your existing cloud environment.',
  },
  {
    q: 'What tools and systems do you integrate with?',
    a: 'We integrate with virtually any modern business tool — Salesforce, HubSpot, Slack, Microsoft 365, Google Workspace, SAP, Zendesk, Shopify, and hundreds more. If it has an API, we can connect to it.',
  },
  {
    q: 'What if the AI makes a mistake?',
    a: 'We build human-in-the-loop checkpoints for high-stakes decisions. For everything else, we set confidence thresholds — if the AI isn\'t certain, it flags the item for human review rather than proceeding.',
  },
  {
    q: 'Do you offer ongoing support after deployment?',
    a: 'Yes. We don\'t hand over code and disappear. Every engagement includes ongoing monitoring, iterative improvements, and a dedicated point of contact. Think of us as your embedded AI team.',
  },
  {
    q: 'What size company is this right for?',
    a: 'We work with companies from 10 to 10,000+ employees. The common thread is a clear pain: too much manual work, rising costs, or a need to scale without growing headcount. If that\'s you, we can help.',
  },
]

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="text-sm font-semibold text-text group-hover:text-primary transition-colors">
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0 text-muted group-hover:border-primary/50 group-hover:text-primary transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-muted leading-relaxed pr-10">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-surface/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-16"
        >
          <SectionLabel>FAQ</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            Questions we always get{' '}
            <span className="gradient-text">answered honestly</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted max-w-2xl mx-auto">
            No jargon. No sales spin. Just straight answers to what businesses actually ask us.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto bg-background border border-border rounded-2xl px-6 divide-y-0"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8 text-sm text-muted"
        >
          Still have questions?{' '}
          <a href="#" className="text-primary font-semibold hover:underline">
            Talk to our team →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
