import { motion } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const tiers = [
  {
    name: 'Starter',
    tag: 'For small teams',
    price: 'Custom',
    desc: 'Perfect for businesses ready to deploy their first high-impact AI solution and see immediate results.',
    features: [
      '1 custom AI solution',
      'Up to 3 tool integrations',
      'Analytics dashboard',
      'Email support',
      '30-day onboarding',
    ],
    cta: 'Book a Demo',
    highlight: false,
  },
  {
    name: 'Growth',
    tag: 'Most popular',
    price: 'Custom',
    desc: 'For scaling businesses that need multiple AI solutions and want to compound impact across teams.',
    features: [
      'Up to 5 custom AI solutions',
      'Unlimited integrations',
      'Advanced analytics',
      'Priority support',
      'Dedicated success manager',
      'Quarterly strategy reviews',
    ],
    cta: 'Book a Demo',
    highlight: true,
  },
  {
    name: 'Enterprise',
    tag: 'For large teams',
    price: 'Custom',
    desc: 'Full-scale AI transformation across your entire organization with dedicated engineering and enterprise-grade SLAs.',
    features: [
      'Unlimited AI solutions',
      'Custom model training',
      'SSO & advanced security',
      '24/7 dedicated support',
      'On-site workshops',
      'SLA guarantees',
    ],
    cta: 'Talk to Sales',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.1)}
          className="text-center mb-16"
        >
          <SectionLabel>Pricing</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight mb-5"
          >
            Priced for the{' '}
            <span className="gradient-text">value you receive</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted max-w-2xl mx-auto">
            Every engagement is custom-scoped to your needs. No hidden fees, no bloated packages —
            you pay for exactly what drives results in your business.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer(0.12)}
          className="grid md:grid-cols-3 gap-6 items-start"
        >
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className={`rounded-2xl p-7 relative overflow-hidden ${
                tier.highlight
                  ? 'bg-primary border-2 border-primary shadow-2xl shadow-primary/25'
                  : 'bg-surface border border-border'
              }`}
            >
              {tier.highlight && (
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-sm font-bold ${tier.highlight ? 'text-white/90' : 'text-text'}`}>
                    {tier.name}
                  </span>
                  {tier.tag && (
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      tier.highlight
                        ? 'bg-white/20 text-white'
                        : 'bg-primary-light text-primary'
                    }`}>
                      {tier.tag}
                    </span>
                  )}
                </div>

                <div className={`text-3xl font-black mb-1 ${tier.highlight ? 'text-white' : 'text-text'}`}>
                  {tier.price}
                </div>
                <p className={`text-sm mb-6 ${tier.highlight ? 'text-white/70' : 'text-muted'}`}>
                  {tier.desc}
                </p>

                <ul className="space-y-2.5 mb-7">
                  {tier.features.map((f, j) => (
                    <li key={j} className={`flex items-center gap-2.5 text-sm ${
                      tier.highlight ? 'text-white/90' : 'text-text'
                    }`}>
                      <svg
                        className={`w-4 h-4 flex-shrink-0 ${tier.highlight ? 'text-white/70' : 'text-primary'}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                {tier.highlight ? (
                  <button className="w-full py-3.5 rounded-xl bg-white text-primary font-bold text-sm hover:bg-white/90 transition-colors">
                    {tier.cta}
                  </button>
                ) : (
                  <Button variant="secondary" className="w-full">
                    {tier.cta}
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 text-sm text-muted"
        >
          Not sure which plan fits?{' '}
          <a href="#" className="text-primary font-semibold hover:underline">
            Book a free 30-min discovery call →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
