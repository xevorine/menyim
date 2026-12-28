import { motion, useReducedMotion } from 'framer-motion'
import { useState, useCallback } from 'react'

interface Props {
  className?: string
  style?: React.CSSProperties
}

export function DeerSticker({ className = '', style }: Props) {
  const [isTapped, setIsTapped] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const handleTap = useCallback(() => {
    setClickCount(c => c + 1)
    if (isTapped) return
    setIsTapped(true)
    setTimeout(() => setIsTapped(false), 1500)
  }, [isTapped])

  const showEasterEgg = clickCount >= 3

  return (
    <motion.div
      className={className}
      style={{ ...style, cursor: 'pointer', position: 'relative' }}
      onClick={handleTap}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <defs>
          <filter id="deer-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#000" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* White Sticker Border */}
        <path
          d="M 62 42
             C 42 14, 18 28, 34 64
             C 16 84, 18 134, 44 166
             C 68 192, 132 192, 156 166
             C 182 134, 184 84, 166 64
             C 182 28, 158 14, 138 42
             C 120 18, 80 18, 62 42 Z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="12"
          strokeLinejoin="round"
          filter="url(#deer-shadow)"
        />

        {/* Deer Body & Head */}
        <motion.g
          animate={
            isTapped
              ? { y: [0, -16, 0, -8, 0], rotate: [0, -4, 4, 0] }
              : shouldReduceMotion
              ? {}
              : { rotate: [0, 1.5, -1.5, 0], y: [0, -2, 0] }
          }
          transition={
            isTapped
              ? { duration: 0.6, ease: 'easeOut' }
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ originX: '100px', originY: '165px' }}
        >
          {/* Antlers */}
          <path
            d="M 74 52 C 66 34, 56 26, 48 24 M 64 36 C 70 28, 74 22, 72 16 M 58 30 C 50 32, 44 36, 42 32"
            fill="none"
            stroke="#8d6245"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 126 52 C 134 34, 144 26, 152 24 M 136 36 C 130 28, 126 22, 128 16 M 142 30 C 150 32, 156 36, 158 32"
            fill="none"
            stroke="#8d6245"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Ears */}
          <motion.g
            animate={shouldReduceMotion ? {} : { rotate: [0, -6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '64px', originY: '66px' }}
          >
            <ellipse cx="52" cy="64" rx="18" ry="10" transform="rotate(-24 52 64)" fill="#c8946b" />
            <ellipse cx="52" cy="65" rx="10" ry="5" transform="rotate(-24 52 65)" fill="#f3c5c5" />
          </motion.g>
          <motion.g
            animate={shouldReduceMotion ? {} : { rotate: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            style={{ originX: '136px', originY: '66px' }}
          >
            <ellipse cx="148" cy="64" rx="18" ry="10" transform="rotate(24 148 64)" fill="#c8946b" />
            <ellipse cx="148" cy="65" rx="10" ry="5" transform="rotate(24 148 65)" fill="#f3c5c5" />
          </motion.g>

          {/* Body */}
          <path
            d="M 66 122 C 56 154, 64 176, 100 176 C 136 176, 144 154, 134 122 Z"
            fill="#c8946b"
          />
          {/* Cream Belly */}
          <ellipse cx="100" cy="150" rx="22" ry="20" fill="#f7e7d4" />

          {/* Fawn Spots */}
          <circle cx="76" cy="142" r="3.5" fill="#f7e7d4" opacity="0.85" />
          <circle cx="124" cy="142" r="3.5" fill="#f7e7d4" opacity="0.85" />
          <circle cx="72" cy="154" r="2.5" fill="#f7e7d4" opacity="0.8" />
          <circle cx="128" cy="154" r="2.5" fill="#f7e7d4" opacity="0.8" />

          {/* Little Hooves */}
          <ellipse cx="82" cy="172" rx="8" ry="5" fill="#7a5238" />
          <ellipse cx="118" cy="172" rx="8" ry="5" fill="#7a5238" />

          {/* Head */}
          <ellipse cx="100" cy="86" rx="42" ry="36" fill="#d4a077" />

          {/* Muzzle Patch */}
          <ellipse cx="100" cy="99" rx="20" ry="15" fill="#f7e7d4" />

          {/* Eyes */}
          <circle cx="81" cy="82" r="5" fill="#3a2618" />
          <circle cx="119" cy="82" r="5" fill="#3a2618" />
          <circle cx="79.5" cy="80.5" r="1.8" fill="#ffffff" />
          <circle cx="117.5" cy="80.5" r="1.8" fill="#ffffff" />

          {/* Rosy Cheeks */}
          <ellipse cx="70" cy="93" rx="7" ry="4" fill="#f29ea9" opacity="0.65" />
          <ellipse cx="130" cy="93" rx="7" ry="4" fill="#f29ea9" opacity="0.65" />

          {/* Cute Nose & Smile */}
          <ellipse cx="100" cy="94" rx="5.5" ry="4" fill="#5c3a28" />
          <path
            d="M 94 102 Q 100 107 106 102"
            fill="none"
            stroke="#5c3a28"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Small Flower Accessory on Ear */}
          <circle cx="134" cy="56" r="5" fill="#f7a8b8" />
          <circle cx="134" cy="56" r="2" fill="#fff3b0" />
        </motion.g>
      </svg>

      {showEasterEgg && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          style={{
            position: 'absolute',
            top: '-18px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'white',
            padding: '2px 8px',
            borderRadius: '999px',
            fontSize: '0.7rem',
            color: 'var(--color-burgundy)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          🦌
        </motion.div>
      )}
    </motion.div>
  )
}
