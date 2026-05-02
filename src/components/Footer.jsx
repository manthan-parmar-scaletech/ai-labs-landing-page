import { motion } from 'framer-motion'

const links = {
  Product: ['Features', 'Use Cases', 'How It Works', 'Pricing', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Status', 'Privacy Policy', 'Terms of Service'],
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/30">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 3L4 14h7l-2 7 9-11h-7l2-7z" />
                </svg>
              </div>
              <span className="text-[15px] font-bold tracking-tight text-text">AI Labs</span>
            </a>
            <p className="text-sm text-muted leading-relaxed mb-5">
              Custom AI workflows for businesses that are serious about scaling without waste.
            </p>
            <div className="flex gap-3">
              {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-muted hover:text-text hover:border-primary/40 transition-all text-xs font-semibold"
                  title={s}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-bold text-text uppercase tracking-widest mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted hover:text-text transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} AI Labs, Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built for teams that value their time.
          </p>
        </div>
      </div>
    </footer>
  )
}
