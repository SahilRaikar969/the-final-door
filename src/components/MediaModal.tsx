import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, ZoomOut } from 'lucide-react'

/* ── Tiny global state (no external lib needed) ── */
type ModalState = {
  isOpen: boolean
  src: string
  caption: string
}

type Listener = (state: ModalState) => void

const listeners = new Set<Listener>()
let _state: ModalState = { isOpen: false, src: '', caption: '' }

function setState(next: Partial<ModalState>) {
  _state = { ..._state, ...next }
  listeners.forEach((fn) => fn(_state))
}

export function useModalStore() {
  const [state, setLocal] = useState<ModalState>(_state)

  useEffect(() => {
    const handler = (s: ModalState) => setLocal({ ...s })
    listeners.add(handler)
    return () => { listeners.delete(handler) }
  }, [])

  const openModal  = useCallback((src: string, caption: string) => setState({ isOpen: true, src, caption }), [])
  const closeModal = useCallback(() => setState({ isOpen: false }), [])

  return { ...state, openModal, closeModal }
}

/* ── Component ── */
export default function MediaModal() {
  const { isOpen, src, caption, closeModal } = useModalStore()
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeModal])

  // Reset zoom when modal changes
  useEffect(() => setZoomed(false), [src])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-backdrop"
          className="fixed inset-0 z-[500] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeModal}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

          {/* Panel */}
          <motion.div
            className="relative z-10 max-w-5xl w-full"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Controls */}
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs tracking-widest uppercase text-neon-primary/70">
                {caption}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomed(!zoomed)}
                  className="w-8 h-8 rounded-sm border border-outline-dim/30 flex items-center justify-center
                    text-on-surface-muted/60 hover:text-neon-primary hover:border-neon-primary/40 transition-all"
                >
                  {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                </button>
                <button
                  onClick={closeModal}
                  className="w-8 h-8 rounded-sm border border-outline-dim/30 flex items-center justify-center
                    text-on-surface-muted/60 hover:text-neon-primary hover:border-neon-primary/40 transition-all"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Image */}
            <div className={`relative overflow-hidden rounded-sm border border-outline-dim/20
              ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              onClick={() => setZoomed(!zoomed)}
            >
              <motion.img
                src={src}
                alt={caption}
                className="w-full h-auto block max-h-[80vh] object-contain bg-bg-card"
                animate={{ scale: zoomed ? 1.5 : 1 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                onError={(e) => {
                  // Graceful fallback gradient if image not found
                  const el = e.currentTarget
                  el.style.display = 'none'
                  const parent = el.parentElement
                  if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #1c1014, #1a1330, #1c1014)'
                    parent.style.minHeight = '400px'
                  }
                }}
              />
            </div>

            <p className="mt-2 text-center font-mono text-[10px] text-on-surface-muted/30 tracking-widest uppercase">
              Click image to zoom · ESC to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
