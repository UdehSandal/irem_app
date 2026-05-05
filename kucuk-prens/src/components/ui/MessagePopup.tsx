import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  open: boolean;
  onClose: () => void;
  onHeartSent: () => void;
}

export default function MessagePopup({ open, onClose, onHeartSent }: Props) {
  const [value, setValue] = useState('');
  const [shake, setShake]   = useState(false);
  const [hint, setHint]     = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setValue('');
      setHint(false);
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open]);

  const handleSend = () => {
    const v = value.trim();
    if (v === '<3' || v === '❤' || v === '♥' || v === '<33' || v === '❤️') {
      onHeartSent();
    } else {
      setShake(true);
      setHint(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={`popup-card${shake ? ' popup-shake' : ''}`}
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{   opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="popup-close-btn" onClick={onClose} aria-label="Kapat">✕</button>

            <p className="popup-title">Kalbini gönder</p>
            <p className="popup-hint-text">
              {hint ? '❤ Sadece ' : ''}<span className="popup-code">&lt;3</span>{hint ? ' yazmalısın' : ' yazıp gönder'}
            </p>

            <div className="popup-input-row">
              <input
                ref={inputRef}
                className="popup-input"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="<3"
                maxLength={10}
                autoComplete="off"
              />
              <button className="popup-send-btn" onClick={handleSend} aria-label="Gönder">
                <SendArrow />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SendArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 10L17 3L10 17L8.5 11.5L3 10Z"
        fill="#e8c97e" stroke="#c8a050" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  );
}
