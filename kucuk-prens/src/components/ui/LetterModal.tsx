import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { letterMessage } from '../../data/letterMessage';

export default function LetterModal() {
  const finalLetterOpened = useGameStore((s) => s.finalLetterOpened);
  const [dismissed, setDismissed] = useState(false);

  const show = finalLetterOpened && !dismissed;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="letter-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          onClick={() => setDismissed(true)}
        >
          {/* Yıldız parıltıları */}
          <Sparkles />

          {/* Mektup kağıdı */}
          <motion.div
            className="letter-paper"
            initial={{ scale: 0.55, rotate: -10, y: 60 }}
            animate={{ scale: 1,    rotate: -1.5, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 30 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.15 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Üst şerit (takvim/mektup tarzı) */}
            <div className="letter-stripe" />

            {/* Dekor: zarf ikonu */}
            <div className="letter-icon-row" aria-hidden="true">
              <EnvelopeSVG />
            </div>

            {/* İçerik alanı */}
            <div className="letter-content">
              {/* Çizgili kağıt arka planı */}
              <div className="letter-lines" aria-hidden="true">
                {Array.from({ length: 9 }, (_, i) => (
                  <div key={i} className="letter-ruled-line" />
                ))}
              </div>

              <p className="letter-greeting">Sevgilim,</p>
              <p className="letter-message">{letterMessage.trim()}</p>
            </div>

            {/* Mum mühür */}
            <div className="letter-seal-row" aria-hidden="true">
              <WaxSealSVG />
            </div>

            {/* İmza */}
            <p className="letter-signature">— Senin Küçük Prensin 🌹</p>

            {/* Kapat */}
            <button className="letter-close-btn" onClick={() => setDismissed(true)}>
              kapat ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Yıldız parıltıları ── */
const SPARKLE_POSITIONS = [
  { x: 8,  y: 12, s: 22, d: 0    },
  { x: 88, y: 8,  s: 18, d: 0.3  },
  { x: 15, y: 80, s: 20, d: 0.6  },
  { x: 82, y: 75, s: 24, d: 0.2  },
  { x: 50, y: 5,  s: 16, d: 0.9  },
  { x: 5,  y: 45, s: 14, d: 1.1  },
  { x: 92, y: 40, s: 16, d: 0.5  },
  { x: 30, y: 90, s: 20, d: 0.8  },
  { x: 70, y: 88, s: 18, d: 1.4  },
  { x: 45, y: 92, s: 14, d: 0.4  },
];

function Sparkles() {
  return (
    <div className="letter-sparkles" aria-hidden="true">
      {SPARKLE_POSITIONS.map((sp, i) => (
        <motion.span
          key={i}
          className="letter-sparkle"
          style={{ left: `${sp.x}%`, top: `${sp.y}%`, fontSize: sp.s }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0.6, 1, 0],
            scale:   [0, 1.4, 1, 1.2, 0],
            rotate:  [0, 15, -10, 20, 0],
          }}
          transition={{
            delay: sp.d,
            duration: 3,
            repeat: Infinity,
            repeatDelay: 1.5,
          }}
        >
          ✨
        </motion.span>
      ))}
    </div>
  );
}

/* ── Zarf ikonu ── */
function EnvelopeSVG() {
  return (
    <svg viewBox="0 0 56 40" width="56" height="40">
      <rect x="2" y="2" width="52" height="36" rx="4" fill="#f5edd8" stroke="#c8a860" strokeWidth="1.5"/>
      <path d="M2 6 L28 22 L54 6" stroke="#c8a860" strokeWidth="1.5" fill="none"/>
      <line x1="2"  y1="38" x2="20" y2="22" stroke="#c8a860" strokeWidth="1.2"/>
      <line x1="54" y1="38" x2="36" y2="22" stroke="#c8a860" strokeWidth="1.2"/>
    </svg>
  );
}

/* ── Balmumu mühür ── */
function WaxSealSVG() {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64">
      {/* Dış daire */}
      <circle cx="32" cy="32" r="30" fill="#c03030"/>
      <circle cx="32" cy="32" r="27" fill="#d03838"/>
      {/* İç kalp */}
      <path
        d="M32 46 C32 42 20 35 20 26
           C20 20 25 17 32 22
           C39 17 44 20 44 26
           C44 35 32 42 32 46Z"
        fill="#fff"
        opacity="0.92"
      />
      {/* Küçük yıldız noktaları */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <circle
          key={i}
          cx={32 + 23 * Math.cos((deg * Math.PI) / 180)}
          cy={32 + 23 * Math.sin((deg * Math.PI) / 180)}
          r="2" fill="#fff" opacity="0.5"
        />
      ))}
    </svg>
  );
}
