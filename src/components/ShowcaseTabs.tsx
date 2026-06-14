import { useState } from 'react'
import type { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Image as ImgIcon, ZoomIn, Clock, ExternalLink } from 'lucide-react'
import { galleryImages, videoItems } from '../data/showcaseData'
import { useModalStore } from './MediaModal'

type Tab = 'images' | 'videos'

const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
  { id: 'images', label: 'In-Game Images', icon: <ImgIcon size={15} /> },
  { id: 'videos', label: 'Gameplay Videos', icon: <Play size={15} /> },
]

const IMG_GRADIENTS = [
  'from-rose-950/80 via-purple-950/60 to-indigo-950/80',
  'from-indigo-950/80 via-rose-950/50 to-purple-950/80',
  'from-purple-950/80 via-orange-950/40 to-rose-950/80',
  'from-purple-900/80 via-rose-950/60 to-orange-950/80',
]

const tabPanel = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: 'easeOut' },
}

export default function ShowcaseTabs() {
  const [activeTab, setActiveTab] = useState<Tab>('images')
  const { openModal } = useModalStore()

  return (
    <section id="showcase" className="relative py-28 px-4 sm:px-8 observe-section">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-mono text-xs tracking-[0.35em] uppercase text-neon-primary/70 mb-3">
            Visual Portfolio
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-on-bg">
            Showcase
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-neon-secondary to-neon-primary mx-auto mt-4" />
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-5 py-3 rounded-sm font-mono text-xs
                tracking-[0.2em] uppercase transition-all duration-250
                ${activeTab === tab.id
                  ? 'bg-neon-primary/10 border border-neon-primary/50 text-neon-primary'
                  : 'border border-outline-dim/20 text-on-surface-muted/50 hover:border-outline/40 hover:text-on-surface-muted'
                }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-sm border border-neon-primary/50"
                  style={{ zIndex: -1 }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'images' && (
            <motion.div key="images" {...tabPanel}>
              <ImageGrid onOpen={openModal} />
            </motion.div>
          )}
          {activeTab === 'videos' && (
            <motion.div key="videos" {...tabPanel}>
              <VideoGrid />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-outline-dim/30 to-transparent" />
    </section>
  )
}

function ImageGrid({ onOpen }: { onOpen: (src: string, caption: string) => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {galleryImages.map((img, idx) => (
        <motion.div
          key={img.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: idx * 0.07 }}
          className="group relative rounded-sm overflow-hidden cursor-pointer aspect-video
            border border-outline-dim/20 hover:border-neon-primary/40 transition-all duration-300
            hover:shadow-[0_0_24px_rgba(255,180,171,0.12)]"
          onClick={() => onOpen(img.src, img.caption)}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${IMG_GRADIENTS[idx] || IMG_GRADIENTS[0]} transition-transform duration-500 group-hover:scale-105`} />

          <img
            src={img.src}
            alt={img.alt}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-80 transition-opacity duration-500"
            onLoad={(e) => {
              ;(e.target as HTMLImageElement).classList.remove('opacity-0')
              ;(e.target as HTMLImageElement).classList.add('opacity-100')
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-10 h-10 rounded-full border border-neon-primary/60 flex items-center justify-center
              bg-bg-base/40 backdrop-blur-sm">
              <ZoomIn size={16} className="text-neon-primary" />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="font-mono text-[11px] tracking-widest uppercase text-neon-primary/80">
              {img.caption}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const VIDEO_GRADIENTS = [
  'from-purple-950/80 via-rose-950/50 to-black',
  'from-indigo-950/80 via-purple-950/50 to-black',
]

function VideoGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
      {videoItems.map((vid, idx) => (
        <motion.article
          key={vid.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          className="group relative rounded-sm overflow-hidden border border-outline-dim/20
            hover:border-neon-secondary/40 transition-all duration-300 bg-bg-card
            hover:shadow-[0_0_28px_rgba(227,181,255,0.12)]"
        >
          <div className="relative aspect-video overflow-hidden bg-black">
            <div className={`absolute inset-0 bg-gradient-to-br ${VIDEO_GRADIENTS[idx] || VIDEO_GRADIENTS[0]} opacity-60`} />
            <iframe
              src={vid.embedUrl}
              title={vid.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h3 className={`font-display text-lg font-bold ${vid.accentClass} group-hover:text-white transition-colors`}>
                {vid.title}
              </h3>
              <div className="flex items-center gap-1 bg-bg-base/70 rounded-sm px-2 py-1 border border-outline-dim/30">
                <Clock size={10} className="text-neon-secondary/70" />
                <span className="font-mono text-[10px] text-neon-secondary/80 uppercase">{vid.duration}</span>
              </div>
            </div>
            <p className="text-xs text-on-surface-muted/50 leading-relaxed mb-4">{vid.description}</p>
            <a
              href={vid.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-neon-secondary hover:text-white transition-colors"
            >
              Open on YouTube <ExternalLink size={12} />
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
