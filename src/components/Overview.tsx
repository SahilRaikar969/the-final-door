import { motion } from 'framer-motion'
import { overviewFeatures } from '../data/showcaseData'

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0 },
}

export default function Overview() {
  return (
    <section id="overview" className="relative py-28 px-4 sm:px-8 observe-section">
      {/* Section glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            className="font-mono text-xs tracking-[0.35em] uppercase text-neon-secondary/70 mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What Was Built
          </motion.p>
          <motion.h2
            className="font-display text-4xl sm:text-5xl font-black text-on-bg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Game Overview
          </motion.h2>
          <motion.div
            className="w-16 h-px bg-gradient-to-r from-neon-primary to-neon-secondary mx-auto mt-4"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </div>

        {/* Feature grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          {overviewFeatures.map((feat) => (
            <motion.div
              key={feat.id}
              variants={cardVariants}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={`group relative rounded-sm bg-bg-card border border-outline-dim/20
                p-6 cursor-default transition-all duration-300
                hover:bg-bg-card-high hover:border-opacity-50
                hover:shadow-[0_0_30px_rgba(255,180,171,0.06)]
                gradient-border ${feat.borderHoverClass}`}
            >
              {/* Number */}
              <span className={`absolute top-4 right-5 font-mono text-xs tracking-widest
                ${feat.accentClass} opacity-20 group-hover:opacity-40 transition-opacity`}>
                {feat.number}
              </span>

              {/* Icon */}
              <div className={`mb-4 w-10 h-10 rounded-sm flex items-center justify-center
                bg-gradient-to-br ${feat.gradientClass} bg-opacity-10`}
                style={{ background: 'rgba(255,180,171,0.06)' }}>
                <svg viewBox="0 0 24 24" className={`w-5 h-5 ${feat.accentClass}`}
                  fill="none" stroke="currentColor" strokeWidth={1.5}
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d={feat.icon} />
                </svg>
              </div>

              {/* Text */}
              <h3 className="font-display text-lg font-bold text-on-bg mb-2 group-hover:text-white transition-colors">
                {feat.title}
              </h3>
              <p className="text-sm text-on-surface-muted/55 leading-relaxed">
                {feat.description}
              </p>

              {/* Bottom gradient line on hover */}
              <div className={`absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100
                bg-gradient-to-r ${feat.gradientClass} transition-transform duration-400 origin-left`} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-outline-dim/30 to-transparent" />
    </section>
  )
}
