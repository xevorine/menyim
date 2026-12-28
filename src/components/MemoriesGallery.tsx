import { motion, useInView } from 'framer-motion'
import { useRef, useState, useCallback, memo, Fragment } from 'react'
import type { Memory } from '../types/memory'
import type { PhotoVariant } from '../types/memory'
import { MemoryPolaroid } from './MemoryPolaroid'
import { MemoryLightbox } from './MemoryLightbox'
import { DeerSticker } from './DeerSticker'
import { AxolotlSticker } from './AxolotlSticker'
import { PenguinSticker } from './PenguinSticker'
import styles from './MemoriesGallery.module.css'
import { publicPath } from '../lib/publicPath'

interface Props {
  memories: Memory[]
  featuredIds: Set<string>
}

const VARIANTS: PhotoVariant[] = ['polaroid', 'tape', 'torn', 'clean', 'circular']
const ROTATIONS = [-3, -1.5, 0, 1.5, 3, -2, 2, 1, -1]

const FLOWER_TRIOS = [
  ['flowers/rose-pink.svg', 'flowers/babys-breath.svg', 'flowers/leaf-light.svg'],
  ['flowers/tulip-pink.svg', 'flowers/daisy-white.svg', 'flowers/eucalyptus.svg'],
  ['flowers/peony.svg', 'flowers/small-blossom.svg', 'flowers/fern.svg'],
  ['flowers/hydrangea.svg', 'flowers/daisy-pink.svg', 'flowers/leaf.svg'],
  ['flowers/rose-cream.svg', 'flowers/tulip-white.svg', 'flowers/leaf-dark.svg'],
]

const CORNER_FLOWERS = [
  'flowers/small-blossom.svg',
  'flowers/daisy-pink.svg',
  'flowers/rose-pink.svg',
  'flowers/tulip-pink.svg',
  'flowers/loose-petal.svg',
]

const GalleryFlowerDivider = memo(function GalleryFlowerDivider({ index }: { index: number }) {
  const trio = FLOWER_TRIOS[index % FLOWER_TRIOS.length]
  const showAnimal = index % 3 === 1
  const animalIdx = Math.floor(index / 3) % 3

  return (
    <motion.div
      className={styles.flowerAccentItem}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      aria-hidden="true"
    >
      <div className={styles.flowerTrio}>
        <img src={publicPath(trio[2])} alt="" className={styles.flowerLeaf} />
        <img src={publicPath(trio[0])} alt="" className={styles.flowerMain} />
        <img src={publicPath(trio[1])} alt="" className={styles.flowerSecondary} />
      </div>
      {showAnimal && (
        <div className={styles.animalAccent}>
          {animalIdx === 0 && <DeerSticker className={styles.animalSticker} />}
          {animalIdx === 1 && <AxolotlSticker className={styles.animalSticker} />}
          {animalIdx === 2 && <PenguinSticker className={styles.animalSticker} />}
        </div>
      )}
    </motion.div>
  )
})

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
  const showCornerFlower = index % 3 === 0
  const cornerFlower = CORNER_FLOWERS[index % CORNER_FLOWERS.length]

  return (
    <motion.div
      ref={ref}
      className={styles.masonryItem}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.03 * (index % 6) }}
    >
      <div className={styles.cardWrap}>
        <MemoryPolaroid
          memory={memory}
          variant={variant}
          rotation={rotation}
          onClick={() => onPhotoClick(memory)}
        />
        {showCornerFlower && (
          <img
            src={publicPath(cornerFlower)}
            alt=""
            aria-hidden="true"
            className={index % 2 === 0 ? styles.cornerFlowerLeft : styles.cornerFlowerRight}
          />
        )}
      </div>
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
          <Fragment key={memory.id}>
            <GalleryItem
              memory={memory}
              index={i}
              isFeatured={featuredIds.has(memory.id)}
              onPhotoClick={handlePhotoClick}
            />
            {i > 0 && i % 4 === 3 && (
              <GalleryFlowerDivider index={Math.floor(i / 4)} />
            )}
          </Fragment>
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
