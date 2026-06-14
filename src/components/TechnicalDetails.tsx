import { motion } from 'framer-motion'
import { techSpecs } from '../data/showcaseData'

export default function TechnicalDetails() {
  return (
    <section className="relative py-28 px-4 sm:px-8 observe-section">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-primary/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(227,181,255,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-mono text-xs tracking-[0.35em] uppercase text-neon-secondary/70 mb-3">
            Under The Hood
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-on-bg">
            Technical Specs
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-neon-primary to-neon-secondary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Spec list — left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="rounded-sm border border-outline-dim/20 bg-bg-card overflow-hidden"
          >
            <div className="border-b border-outline-dim/20 px-6 py-4 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-neon-crimson/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-neon-tertiary/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
              </div>
              <span className="font-mono text-[11px] text-on-surface-muted/40 tracking-widest uppercase">
                system_info.ini
              </span>
            </div>

            <div className="p-6 space-y-0">
              {techSpecs.map((spec, idx) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="flex items-center justify-between py-3 border-b border-outline-dim/10 last:border-0 group"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-on-surface-muted/40 group-hover:text-on-surface-muted/60 transition-colors">
                    {spec.label}
                  </span>
                  <span className={`font-mono text-xs tracking-wider ${spec.color}`}>
                    {spec.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column: project info cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          >
            {/* Project type */}
            <div className="rounded-sm bg-bg-card border border-outline-dim/20 p-6 gradient-border
              hover:bg-bg-card-high transition-all duration-300">
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-primary/60 mb-2">
                Project Context
              </p>
              <h3 className="font-display text-xl font-bold text-on-bg mb-3">
                BCA Final Year Project
              </h3>
              <p className="text-sm text-on-surface-muted/50 leading-relaxed">
                Built as a BCA final year game project and shaped as a recruiter-ready
                portfolio prototype. The website highlights real UE5 screenshots,
                Blueprint-focused development proof, environment design, lighting,
                gameplay flow, and presentation quality.
              </p>
            </div>

            {/* Features list */}
            <div className="rounded-sm bg-bg-card border border-outline-dim/20 p-6">
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-secondary/60 mb-4">
                Core Systems Implemented
              </p>
              <ul className="space-y-2">
                {[
                  'First-person player movement setup',
                  'Blueprint-based object interaction logic',
                  'Door interaction and locked-path flow',
                  'Trigger-based suspense event system',
                  'Interior and outdoor horror environment scenes',
                  'Lighting, shadows, fog, and atmosphere setup',
                  'Playable demo / portfolio prototype presentation',
                ].map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-on-surface-muted/55">
                    <span className="mt-1.5 w-1 h-1 flex-shrink-0 rounded-full bg-neon-primary/60" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Status badge */}
            <div className="flex items-center gap-3 p-4 rounded-sm border border-green-500/20 bg-green-500/5">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-green-400/80">
                  Project Status
                </p>
                <p className="font-mono text-xs text-green-400 mt-0.5">
                  Portfolio Prototype — Playable Demo Ready
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-outline-dim/30 to-transparent" />
    </section>
  )
}
