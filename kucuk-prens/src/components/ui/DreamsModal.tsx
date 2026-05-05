import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'kucuk-prens-hayaller';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function DreamsModal({ open, onClose }: Props) {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  /* localStorage'dan yükle */
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setText(stored);
  }, []);

  /* Açıldığında textarea'ya odaklan */
  useEffect(() => {
    if (open) {
      setSaved(false);
      setTimeout(() => areaRef.current?.focus(), 350);
    }
  }, [open]);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, text);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, text);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="dreams-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={handleClose}
        >
          {/* Yıldız parıltıları */}
          <StarField />

          <motion.div
            className="dreams-modal"
            initial={{ scale: 0.6, y: 60, opacity: 0 }}
            animate={{ scale: 1,   y: 0,  opacity: 1 }}
            exit={{ scale: 0.7, y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.05 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Bulut ikonları */}
            <div className="dreams-clouds" aria-hidden="true">
              <CloudSVG className="dc1" />
              <CloudSVG className="dc2" />
              <CloudSVG className="dc3" />
            </div>

            <h2 className="dreams-title">✨ Hayallerimiz</h2>
            <p className="dreams-subtitle">Benimle kurduğun hayalleri buraya yaz</p>

            {/* Çizgili kağıt alanı */}
            <div className="dreams-paper">
              <div className="dreams-lines" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <div key={i} className="dreams-ruled-line" />
                ))}
              </div>
              <textarea
                ref={areaRef}
                className="dreams-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Seni güneşin battığı yere götürmek istiyorum..."
                spellCheck={false}
              />
            </div>

            {/* Alt butonlar */}
            <div className="dreams-footer">
              <motion.button
                className="dreams-save-btn"
                onClick={handleSave}
                whileTap={{ scale: 0.93 }}
              >
                {saved ? '✓ Kaydedildi' : '💾 Kaydet'}
              </motion.button>
              <button className="dreams-close-btn" onClick={handleClose}>
                kapat ✕
              </button>
            </div>

            {/* Küçük Prens alıntısı */}
            <p className="dreams-quote">
              "İnsanlar senin yıldızına bakar ama asıl yıldız sensın."
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Bulut SVG ── */
function CloudSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" className={`dreams-cloud ${className ?? ''}`}>
      <ellipse cx="40" cy="30" rx="34" ry="14" fill="currentColor" />
      <ellipse cx="26" cy="24" rx="18" ry="14" fill="currentColor" />
      <ellipse cx="54" cy="22" rx="20" ry="16" fill="currentColor" />
      <ellipse cx="40" cy="18" rx="22" ry="14" fill="currentColor" />
    </svg>
  );
}

/* ── Yıldız alanı ── */
const STARS = Array.from({ length: 18 }, (_, i) => ({
  x: ((i * 37 + 11) % 97),
  y: ((i * 53 + 7)  % 90),
  s: 10 + (i % 5) * 3,
  d: (i * 0.17) % 2,
}));

function StarField() {
  return (
    <div className="dreams-starfield" aria-hidden="true">
      {STARS.map((st, i) => (
        <motion.span
          key={i}
          className="dreams-star"
          style={{ left: `${st.x}%`, top: `${st.y}%`, fontSize: st.s }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0.3, 0.9, 0] }}
          transition={{ delay: st.d, duration: 3.5, repeat: Infinity, repeatDelay: 1 }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}
