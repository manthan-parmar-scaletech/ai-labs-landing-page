import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { AINodeBackground } from '../components/AIVisuals'

/* ── Animated Dashboard Mock ─────────────────────────── */
function DashboardMock() {
  const metrics = [
    { label: 'Problems Solved', value: '12,847', delta: '+18% this month', color: 'text-emerald-500' },
    { label: 'Hours Saved', value: '3,240h', delta: '+8% vs last month', color: 'text-emerald-500' },
    { label: 'Cost Reduced', value: '43%', delta: 'Avg across clients', color: 'text-primary' },
  ]

  const workflows = [
    { name: 'Email Triage', status: 'active', pct: 94 },
    { name: 'Invoice Processing', status: 'active', pct: 78 },
    { name: 'Support Routing', status: 'processing', pct: 41 },
  ]

  return (
    <div className="relative rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden glow">
      {/* Titlebar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-background/60 backdrop-blur-sm">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-[11px] font-mono text-muted ml-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          AI Labs Dashboard — Live
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Metric Row */}
        <div className="grid grid-cols-3 gap-2.5">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.12 }}
              className="rounded-xl bg-background border border-border p-3"
            >
              <p className="text-[10px] text-muted mb-1 truncate">{m.label}</p>
              <p className="text-sm font-bold text-text">{m.value}</p>
              <p className={`text-[10px] mt-0.5 ${m.color}`}>{m.delta}</p>
            </motion.div>
          ))}
        </div>

        {/* Workflow List */}
        <div className="rounded-xl bg-background border border-border p-3">
          <p className="text-[11px] font-semibold text-muted mb-2.5 uppercase tracking-wider">Active AI Solutions</p>
          <div className="space-y-2.5">
            {workflows.map((wf, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-2"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    wf.status === 'active'
                      ? 'bg-emerald-400 animate-pulse'
                      : 'bg-primary animate-pulse'
                  }`}
                />
                <span className="text-[11px] text-text font-medium flex-1 truncate">{wf.name}</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-16 h-1 rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${wf.pct}%` }}
                      transition={{ delay: 1 + i * 0.1, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                  <span className="text-[10px] text-muted w-6 text-right">{wf.pct}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Node Flow */}
        <div className="rounded-xl bg-background border border-border p-3">
          <p className="text-[11px] font-semibold text-muted mb-2.5 uppercase tracking-wider">AI Solution Delivery</p>
          <div className="flex items-center justify-between gap-1 text-center">
            {['Input', 'Analyze', 'Process', 'Output'].map((node, i) => (
              <div key={i} className="flex items-center gap-1 flex-1">
                <div className="flex-1">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2 + i * 0.15, type: 'spring', stiffness: 200 }}
                    className={`mx-auto w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                      i < 3
                        ? 'bg-primary/15 border border-primary/30 text-primary'
                        : 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-500'
                    }`}
                  >
                    {i + 1}
                  </motion.div>
                  <p className="text-[9px] text-muted mt-1">{node}</p>
                </div>
                {i < 3 && (
                  <motion.svg
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 + i * 0.15 }}
                    className="w-3 h-3 text-muted flex-shrink-0 -mt-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </motion.svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Floating Stat Card ───────────────────────────────── */
function FloatCard({ children, className }) {
  return (
    <div
      className={`absolute bg-background/90 backdrop-blur-xl border border-border rounded-xl px-3 py-2 shadow-xl text-xs font-semibold ${className}`}
    >
      {children}
    </div>
  )
}

/* ── Hero ─────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <AINodeBackground className="opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Copy */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.12, 0.1)}
          >
            {/* Trust Badge */}
            <motion.div variants={fadeUp} className="mb-4">
              <Badge>
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Built for Modern Businesses
              </Badge>
            </motion.div>

            {/* GDPR Highlight */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/30">
                <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                A GDPR-First AI Engine product by ScaleTech.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-text mb-6"
            >
              Turn Your Daily{' '}
              <span className="gradient-text">Operations</span>
              {' '}into{' '}
              <span className="gradient-text">AI-Powered</span>
              {' '}Systems
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-muted leading-relaxed mb-10 max-w-lg"
            >
              We design and deploy AI solutions tailored to your business —
              so you save time, reduce costs, and scale faster.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
              <Button size="lg">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Book a Demo
              </Button>
              <Button variant="secondary" size="lg">
                See How It Works
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
            </motion.div>

            {/* Social proof strip */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 text-sm text-muted">
              {[
                { icon: '✓', text: 'No AI expertise needed' },
                { icon: '✓', text: 'Setup in days, not months' },
                { icon: '✓', text: 'Enterprise-grade security' },
              ].map((item, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <span className="text-primary font-bold">{item.icon}</span>
                  {item.text}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative hidden lg:block"
          >
            {/* Floating Cards */}
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
              <FloatCard className="top-4 -left-10 text-text flex items-center gap-2 z-10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                340h saved this month
              </FloatCard>
              <FloatCard className="bottom-10 -right-6 text-text flex items-center gap-2 z-10">
                <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 3L4 14h7l-2 7 9-11h-7l2-7z" />
                </svg>
                43% cost reduction
              </FloatCard>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DashboardMock />
            </motion.div>

            {/* Decorative glow orbs */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary/15 rounded-full blur-xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
