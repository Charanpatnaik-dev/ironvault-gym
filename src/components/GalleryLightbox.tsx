import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react'
import type { GalleryItem } from '../data/site'

interface GalleryLightboxProps {
  items: GalleryItem[]
  index: number | null
  onClose: () => void
  onIndexChange: (index: number) => void
}

export function GalleryLightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: GalleryLightboxProps) {
  const isOpen = index !== null

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && index !== null)
        onIndexChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft' && index !== null)
        onIndexChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, index, items.length, onClose, onIndexChange])

  return (
    <AnimatePresence>
      {isOpen && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${items[index].title} image viewer`}
          className="fixed inset-0 z-[140] flex flex-col bg-black/95 p-4 backdrop-blur-md sm:p-8"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <p className="eyebrow">{items[index].category} · GALLERY</p>
              <p className="display text-2xl sm:text-3xl">{items[index].title}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="meta mr-2 hidden sm:inline">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-lime hover:bg-lime hover:text-bg"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-6">
            <motion.img
              key={items[index].id}
              src={items[index].image}
              alt={items[index].title}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-full max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() => onIndexChange((index - 1 + items.length) % items.length)}
              aria-label="Previous image"
              className="absolute left-0 flex h-12 w-12 items-center justify-center border border-line-strong bg-bg/80 text-ink transition-colors hover:border-lime hover:bg-lime hover:text-bg sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onIndexChange((index + 1) % items.length)}
              aria-label="Next image"
              className="absolute right-0 flex h-12 w-12 items-center justify-center border border-line-strong bg-bg/80 text-ink transition-colors hover:border-lime hover:bg-lime hover:text-bg sm:right-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-line pt-4">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onIndexChange(i)}
                aria-label={`View ${item.title}`}
                aria-current={i === index}
                className={`h-12 w-20 shrink-0 overflow-hidden border transition-all ${
                  i === index ? 'border-lime opacity-100' : 'border-line opacity-50 hover:opacity-90'
                }`}
              >
                <img src={item.image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
