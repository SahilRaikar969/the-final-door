import { motion } from 'framer-motion'
import { Play, Download, Github, FileText, Mail, ExternalLink } from 'lucide-react'

const ctaButtons = [
  {
    icon: <Play size={16} fill="currentColor" />,
    label: 'Watch Demo Video',
    href: '#showcase',
    primary: true,
    desc: 'See the game in action',
  },
  {
    icon: <Download size={16} />,
    label: 'Download Game Build',
    href: '#',
    primary: false,
    desc: 'Windows PC — ~2.4 GB',
  },
  {
    icon: <Github size={16} />,
    label: 'GitHub / Project Notes',
    href: 'https://github.com/SahilRaikar969',
    primary: false,
    desc: 'Source & documentation',
    external: true,
  },
  {
    icon: <FileText size={16} />,
    label: 'Download Resume',
    href: '#',
    primary: false,
    desc: 'PDF — Game Dev fresher',
  },
  {
    icon: <Mail size={16} />,
    label: 'Contact Me',
    href: '#contact',
    primary: false,
    desc: 'Open to opportunities',
  },
]

export default function CTASection() {
  const scroll = (href: string) => {
    if (href.startsWith('#')) {
      document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
    } else if (href !== '#') {
      window.open(href, '_blank')
    }
  }

  return (
    <section className="relative py-28 px-4 sm:px-8 observe-section">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-primary/30 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(255,180,171,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.p
          className="font-mono text-xs tracking-[0.35em] uppercase text-neon-primary/70 mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Next Steps
        </motion.p>
        <motion.h2
          className="font-display text-4xl sm:text-5xl font-black text-on-bg mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Ready to Explore More?
        </motion.h2>
        <motion.p
          className="text-sm text-on-surface-muted/50 mb-12 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Watch the demo, download the build, or reach out directly.
          I'm actively looking for game dev roles and internships.
        </motion.p>

        {/* Buttons grid */}
        <motion.div
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, staggerChildren: 0.07 }}
        >
          {ctaButtons.map((btn) => (
            <button
              key={btn.label}
              onClick={() => scroll(btn.href)}
              className={`group flex items-center gap-2.5 px-6 py-3.5 rounded-sm font-mono text-xs
                tracking-[0.2em] uppercase transition-all duration-300 min-w-[200px] justify-center
                ${btn.primary
                  ? 'bg-neon-primary text-bg-base hover:bg-white hover:shadow-[0_0_30px_rgba(255,180,171,0.5)]'
                  : 'border border-outline-dim/30 text-on-surface-muted/70 hover:border-neon-primary/50 hover:text-neon-primary hover:bg-neon-primary/5 hover:shadow-[0_0_16px_rgba(255,180,171,0.1)]'
                }`}
            >
              <span className="transition-transform group-hover:scale-110">{btn.icon}</span>
              {btn.label}
              {btn.external && <ExternalLink size={10} className="opacity-40 group-hover:opacity-70" />}
            </button>
          ))}
        </motion.div>

        {/* Availability note */}
        <motion.div
          className="mt-14 flex items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <p className="font-mono text-[11px] tracking-widest uppercase text-on-surface-muted/40">
            Open to game dev roles, internships, and freelance
          </p>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-outline-dim/30 to-transparent" />
    </section>
  )
}
