import { motion } from 'framer-motion'
import { Layers, Monitor, Cpu } from 'lucide-react'
import { roleItems } from '../data/showcaseData'

const icons = [Layers, Monitor, Cpu]

export default function RoleSection() {
  return (
    <section id="development" className="relative py-28 px-4 sm:px-8 observe-section">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-tertiary/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <p className="font-mono text-xs tracking-[0.35em] uppercase text-neon-tertiary/70 mb-3">
              Who Built This
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-on-bg mb-2">
              My Role
            </h2>
            <div className="w-12 h-px bg-gradient-to-r from-neon-tertiary to-neon-primary mb-6" />

            <p className="text-base text-neon-secondary/80 font-display font-bold mb-4">
              Solo Developer · Level Designer · Environment Designer
            </p>

            <p className="text-sm text-on-surface-muted/55 leading-loose mb-8">
              I worked on environment design, lighting setup, scene composition,
              player movement, object interactions, level flow, horror atmosphere,
              and gameplay presentation. The screenshots on this website are placed
              to show the actual project visually and professionally.
            </p>

            {/* Skill bars */}
            <div className="space-y-3">
              {[
                { label: 'UE5 / Level Design',   val: 88, color: 'from-neon-primary to-neon-secondary' },
                { label: 'Blueprints / Interaction', val: 75, color: 'from-neon-secondary to-purple-700' },
                { label: 'Lighting / Atmosphere', val: 90, color: 'from-neon-tertiary to-orange-700' },
                { label: 'Environment Art',       val: 80, color: 'from-neon-primary to-neon-tertiary' },
              ].map((skill) => (
                <div key={skill.label}>
                  <div className="flex justify-between mb-1">
                    <span className="font-mono text-[11px] tracking-widest uppercase text-on-surface-muted/60">
                      {skill.label}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-muted/40">{skill.val}%</span>
                  </div>
                  <div className="h-px bg-outline-dim/20 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.val}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: role cards */}
          <motion.div
            className="grid grid-cols-1 gap-4"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.15 }}
          >
            {roleItems.map((item, idx) => {
              const Icon = icons[idx]
              return (
                <div
                  key={item.title}
                  className="group flex gap-5 p-5 rounded-sm bg-bg-card border border-outline-dim/20
                    hover:bg-bg-card-high hover:border-outline/30 transition-all duration-300
                    gradient-border"
                >
                  <div className={`mt-0.5 w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0
                    bg-bg-surface border border-outline-dim/20 ${item.iconClass}
                    group-hover:border-current/40 transition-all`}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-on-bg mb-1 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-on-surface-muted/50 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}

            {/* Credit card */}
            <div className="p-5 rounded-sm border border-neon-primary/20 bg-neon-primary/5 neon-border">
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-primary/60 mb-2">
                Identity
              </p>
              <p className="font-display text-xl font-bold text-on-bg">Sahil Mahendra Raikar</p>
              <p className="font-mono text-xs text-on-surface-muted/50 mt-1">
                BCA Graduate · Unreal Engine & Game Dev Fresher
              </p>
              <p className="font-mono text-xs text-neon-primary/60 mt-1">
                sahilraikar969@gmail.com
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-outline-dim/30 to-transparent" />
    </section>
  )
}
