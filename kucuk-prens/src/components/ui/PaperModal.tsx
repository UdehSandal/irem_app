import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

export default function PaperModal() {
  const paperDropped = useGameStore((s) => s.paperDropped);
  const readPaper    = useGameStore((s) => s.readPaper);
  const [open, setOpen] = useState(false);

  if (!paperDropped) return null;

  const close = () => { setOpen(false); readPaper(); };

  return (
    <>
      {/* Yere düşen kağıt parçası */}
      <motion.div
        className="paper-onground"
        initial={{ y: -340, x: -8, rotate: -22 }}
        animate={{ y: 0, x: 14, rotate: 10 }}
        transition={{ type: 'spring', damping: 11, stiffness: 52 }}
        onClick={() => setOpen(true)}
        title="Kağıdı oku"
      >
        <DroppedPaperSVG />
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="paper-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="paper-letter"
              initial={{ scale: 0.78, rotate: -6, y: 40 }}
              animate={{ scale: 1, rotate: -1.5, y: 0 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="paper-letter-inner">
                <div className="paper-letter-lines" aria-hidden="true">
                  {Array.from({ length: 7 }, (_, i) => (
                    <div key={i} className="paper-line" />
                  ))}
                </div>
                <p className="paper-letter-text">
                  &ldquo;Sana bu ağacın<br />altında sarılmak<br />isterdim.&rdquo;
                </p>
                <div className="paper-letter-heart" aria-hidden="true">♥</div>
              </div>
              <button className="paper-letter-close" onClick={close}>
                kapat ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function DroppedPaperSVG() {
  return (
    <svg width="54" height="68" viewBox="0 0 54 68" fill="none">
      <polygon points="3,4 51,0 54,64 0,68" fill="#fdf6e3" stroke="#c8b060" strokeWidth="1.5" />
      <polygon points="3,4 19,2 17,18 0,20" fill="#f0e5b0" />
      <line x1="9"  y1="25" x2="46" y2="23" stroke="#c0a040" strokeWidth="1.2" />
      <line x1="9"  y1="33" x2="46" y2="31" stroke="#c0a040" strokeWidth="1.2" />
      <line x1="9"  y1="41" x2="40" y2="39" stroke="#c0a040" strokeWidth="1.2" />
      <line x1="9"  y1="49" x2="34" y2="47" stroke="#c0a040" strokeWidth="0.9" />
      <path
        d="M23 57 C23 54 20 52 18 54.5 C16 57 20 60 23 62.5 C26 60 30 57 28 54.5 C26 52 23 54 23 57Z"
        fill="#e05050"
        opacity="0.9"
      />
    </svg>
  );
}
