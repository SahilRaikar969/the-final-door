import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Image as ImgIcon, Code2, ChevronDown } from 'lucide-react'

/* ── particle seeds ── */
const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 8,
  duration: 5 + Math.random() * 6,
  size: 1 + Math.random() * 2,
  opacity: 0.2 + Math.random() * 0.4,
}))

/* ── stagger helpers ── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
}
const letterVariant = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
})

const TITLE = 'The Final Door'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  const scrollToOverview = () => {
    document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToShowcase = () => {
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToDev = () => {
    document.getElementById('development')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
    >
      {/* ── Real UE5 hero screenshot with cinematic slow zoom ── */}
      <div className="absolute inset-0 z-0 bg-bg-base overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="/assets/images/hero-final-door.jpg"
            alt="The Final Door Unreal Engine 5 horror menu scene"
            className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-screen"
          />

          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 45% 45% at 50% 44%, rgba(227,181,255,0.14) 0%, transparent 68%),
                radial-gradient(ellipse 70% 55% at 18% 75%, rgba(255,84,75,0.14) 0%, transparent 60%),
                radial-gradient(ellipse 70% 60% at 82% 70%, rgba(255,185,93,0.10) 0%, transparent 60%),
                linear-gradient(90deg, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.38) 42%, rgba(0,0,0,0.86) 100%),
                linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(14,14,14,0.25) 40%, rgba(14,14,14,0.98) 100%)
              `,
            }}
          />

          <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-75" />

          {/* Neon rim streaks */}
          <div className="absolute top-0 left-1/4 w-px h-2/3 bg-gradient-to-b from-transparent via-neon-secondary/25 to-transparent" />
          <div className="absolute top-0 right-1/3 w-px h-1/2 bg-gradient-to-b from-transparent via-neon-primary/20 to-transparent" />
        </motion.div>
      </div>

      {/* ── Fog layers ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <motion.div
          className="absolute inset-0 opacity-40"
          animate={{ x: ['-5%', '5%', '-5%'], scaleX: [1.1, 1, 1.1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(ellipse 120% 40% at 50% 100%, rgba(227,181,255,0.15) 0%, transparent 70%)',
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{ x: ['5%', '-5%', '5%'], scaleX: [1, 1.1, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(ellipse 100% 30% at 50% 0%, rgba(255,180,171,0.10) 0%, transparent 70%)',
          }}
        />
        {/* Bottom edge fog */}
        <div className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: 'linear-gradient(to top, rgba(14,14,14,1) 0%, transparent 100%)' }} />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-neon-secondary"
            style={{
              left: `${p.x}%`,
              bottom: 0,
              width: p.size,
              height: p.size,
              opacity: 0,
            }}
            animate={{
              y: [0, -200],
              opacity: [0, p.opacity, p.opacity * 0.5, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* ── HUD corner decorations ── */}
      <div className="absolute top-8 left-8 z-20 hidden md:block hud-flicker">
        <div className="w-8 h-8 border-l border-t border-neon-primary/40" />
      </div>
      <div className="absolute top-8 right-8 z-20 hidden md:block hud-flicker">
        <div className="w-8 h-8 border-r border-t border-neon-primary/40" />
      </div>
      <div className="absolute bottom-16 left-8 z-20 hidden md:block hud-flicker">
        <div className="w-8 h-8 border-l border-b border-neon-primary/40" />
      </div>
      <div className="absolute bottom-16 right-8 z-20 hidden md:block hud-flicker">
        <div className="w-8 h-8 border-r border-b border-neon-primary/40" />
      </div>

      {/* ── Hero content ── */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto pt-24">

        {/* Genre badge */}
        <motion.div {...fadeUp(0.2)} className="mb-6 flex justify-center">
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.35em] uppercase
            text-neon-primary/80 border border-neon-primary/30 px-4 py-1.5 rounded-sm
            bg-neon-primary/5 backdrop-blur-sm">
            UE5 Horror Experience — BCA Final Year Project
          </span>
        </motion.div>

        {/* Title — character stagger */}
        {loaded && (
          <motion.h1
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black
              leading-none tracking-tight mb-6 select-none"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {TITLE.split('').map((ch, i) => (
              <motion.span
                key={i}
                variants={letterVariant}
                className={ch === ' ' ? 'inline-block w-[0.25em]' : 'inline-block'}
                style={{
                  background:
                    i < 4
                      ? 'linear-gradient(135deg, #ffb4ab 0%, #e3b5ff 60%, #ffb95d 100%)'
                      : i < 10
                      ? 'linear-gradient(135deg, #e3b5ff 0%, #ffb4ab 100%)'
                      : 'linear-gradient(135deg, #ffb95d 0%, #ff544b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 20px rgba(255,180,171,0.3))',
                }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.h1>
        )}

        {/* Subtitle */}
        <motion.p {...fadeUp(0.9)}
          className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase
            text-on-surface-muted/70 mb-4"
        >
          A 3D Horror Game Built In Unreal Engine 5
        </motion.p>

        {/* Description */}
        <motion.p {...fadeUp(1.1)}
          className="font-body text-sm sm:text-base text-on-surface-muted/55 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          A cinematic horror experience built on atmosphere, lighting, and suspense-based gameplay flow.
          Explore. Survive. Find the door.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(1.3)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <HeroButton
            icon={<Play size={14} fill="currentColor" />}
            label="Watch Gameplay"
            primary
            onClick={scrollToShowcase}
          />
          <HeroButton
            icon={<ImgIcon size={14} />}
            label="View Screenshots"
            onClick={scrollToShowcase}
          />
          <HeroButton
            icon={<Code2 size={14} />}
            label="Development Proof"
            onClick={scrollToDev}
          />
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.button
        onClick={scrollToOverview}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.7 }}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-on-surface-muted/40 group-hover:text-neon-primary transition-colors">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-neon-primary/50 group-hover:text-neon-primary transition-colors" />
        </motion.div>
      </motion.button>
    </section>
  )
}

/* ── Hero button sub-component ── */
interface HeroBtnProps {
  icon: React.ReactNode
  label: string
  primary?: boolean
  onClick?: () => void
}

function HeroButton({ icon, label, primary = false, onClick }: HeroBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`group flex items-center gap-2 px-6 py-3 rounded-sm font-mono text-xs
        tracking-[0.2em] uppercase transition-all duration-300
        ${primary
          ? 'bg-neon-primary text-bg-base hover:bg-white hover:shadow-[0_0_24px_rgba(255,180,171,0.6)]'
          : 'border border-neon-primary/30 text-neon-primary/80 hover:border-neon-primary hover:text-neon-primary hover:bg-neon-primary/5 hover:shadow-[0_0_16px_rgba(255,180,171,0.2)]'
        }`}
    >
      <span className={`transition-transform group-hover:scale-110 ${primary ? '' : 'group-hover:rotate-6'}`}>
        {icon}
      </span>
      {label}
    </button>
  )
}
