import { motion, useInView } from 'framer-motion'
import { useRef, useState, useCallback, memo } from 'react'
import type { Memory } from '../types/memory'
import type { PhotoVariant } from '../types/memory'
import { MemoryPolaroid } from './MemoryPolaroid'
import { MemoryLightbox } from './MemoryLightbox'
import styles from './MemoriesGallery.module.css'
import { publicPath } from '../lib/publicPath'

interface Props {
  memories: Memory[]
  featuredIds: Set<string>
}

const VARIANTS: PhotoVariant[] = ['polaroid', 'tape', 'torn', 'clean', 'circular']
const ROTATIONS = [-3, -1.5, 0, 1.5, 3, -2, 2, 1, -1]

// Lazy-rendered item that animates when in view
const GalleryItem = memo(function GalleryItem({
  memory,
  index,
  isFeatured,
  onPhotoClick,
}: {
  memory: Memory
  index: number
  isFeatured: boolean
  onPhotoClick: (memory: Memory) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const variant = isFeatured ? 'polaroid' : VARIANTS[index % VARIANTS.length]
  const rotation = isFeatured ? 0 : ROTATIONS[index % ROTATIONS.length]

  return (
    <motion.div
      ref={ref}
      className={styles.masonryItem}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.03 * (index % 6) }}
    >
      <MemoryPolaroid
        memory={memory}
        variant={variant}
        rotation={rotation}
        onClick={() => onPhotoClick(memory)}
      />
    </motion.div>
  )
})

export function MemoriesGallery({ memories, featuredIds }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const handlePhotoClick = useCallback((memory: Memory) => {
    const idx = memories.findIndex(m => m.id === memory.id)
    if (idx !== -1) setLightboxIndex(idx)
  }, [memories])

  const handleLightboxClose = useCallback(() => setLightboxIndex(null), [])

  if (memories.length === 0) {
    return (
      <section className={styles.empty}>
        <div className={styles.emptyContent}>
          <span className={styles.emptyIcon}>📷</span>
          <h2>Belum ada foto</h2>
          <p>Tambahkan fotomu ke <code>public/photos/memories/</code> lalu jalankan kembali <code>npm run dev</code>.</p>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.gallery} aria-label="Memory gallery">
      <div className={styles.header}>
        <img src={publicPath('flowers/babys-breath.svg')} alt="" aria-hidden="true" className={styles.headerFlower}/>
        <h2 className={styles.heading}>Memories</h2>
        <img src={publicPath('flowers/babys-breath.svg')} alt="" aria-hidden="true" className={styles.headerFlower + ' ' + styles.headerFlowerRight}/>
      </div>

      <div className={styles.masonry}>
        {memories.map((memory, i) => (
          <GalleryItem
            key={memory.id}
            memory={memory}
            index={i}
            isFeatured={featuredIds.has(memory.id)}
            onPhotoClick={handlePhotoClick}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <MemoryLightbox
          memories={memories}
          initialIndex={lightboxIndex}
          onClose={handleLightboxClose}
        />
      )}
    </section>
  )
}
