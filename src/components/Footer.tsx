import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

const socials = [
  {
    icon: <Github size={16} />,
    href: 'https://github.com/SahilRaikar969',
    label: 'GitHub',
  },
  {
    icon: <Linkedin size={16} />,
    href: 'https://www.linkedin.com/in/sahil-raikar-67a5a7358',
    label: 'LinkedIn',
  },
  {
    icon: <Mail size={16} />,
    href: 'mailto:sahilraikar969@gmail.com',
    label: 'Email',
  },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-outline-dim/20 py-14 px-4 sm:px-8">
      {/* Top gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-primary/20 to-transparent" />

      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255,180,171,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand column */}
          <div>
            <h3 className="font-display text-xl font-black text-on-bg mb-1 hud-flicker">
              The Final Door
            </h3>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-primary/50 mb-4">
              UE5 Horror Experience
            </p>
            <p className="text-xs text-on-surface-muted/40 leading-loose">
              A solo-developed cinematic horror game showcasing environment design,
              Blueprint scripting, and atmospheric gameplay — built on Unreal Engine 5.
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-on-surface-muted/40 mb-4">
              Contact
            </p>
            <div className="space-y-2">
              <p className="font-display text-sm font-bold text-on-bg">Sahil Mahendra Raikar</p>
              <a
                href="mailto:sahilraikar969@gmail.com"
                className="font-mono text-xs text-neon-primary/70 hover:text-neon-primary transition-colors block"
              >
                sahilraikar969@gmail.com
              </a>
              <p className="font-mono text-xs text-on-surface-muted/40">
                Mumbai, Maharashtra, India
              </p>
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-on-surface-muted/40 mb-4">
              Find Me
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-sm border border-outline-dim/20 flex items-center justify-center
                    text-on-surface-muted/50 hover:text-neon-primary hover:border-neon-primary/40
                    hover:bg-neon-primary/5 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <p className="font-mono text-[10px] text-on-surface-muted/30 mt-4 leading-relaxed">
              Open to game dev roles, freelance,
              <br />and studio collaborations.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="pt-8 border-t border-outline-dim/10 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-[10px] tracking-widest uppercase text-on-surface-muted/25">
            © 2026 — The Final Door
          </p>
          <p className="font-mono text-[10px] tracking-widest uppercase text-on-surface-muted/25">
            Built by Sahil Mahendra Raikar · BCA Graduate
          </p>
          <p className="font-mono text-[10px] tracking-widest uppercase text-neon-primary/25">
            Unreal Engine 5 · React
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
