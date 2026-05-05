import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BabaSprite, AnneSprite } from '../characters/PixelCharacters';

interface StageDef { text: string; dur: number; }

const STAGES: StageDef[] = [
  { text: 'Kadir sana yaklaşıyor...',              dur: 2000 }, // 0
  { text: 'Kalbini çalıyor!',                      dur: 1800 }, // 1
  { text: 'Sandığa giriyor...',                    dur: 1800 }, // 2
  { text: 'Sen sandığa yürüyorsun...',             dur: 2000 }, // 3
  { text: 'Sandığı açıyorsun...',                  dur: 1800 }, // 4
  { text: '💕 Kalbini geri aldın!',               dur: 2200 }, // 5
  { text: 'Birbirinize sarılıyorsunuz... 🤗',      dur: 3200 }, // 6
  { text: 'Kadir sana bir mektup veriyor... 💌',   dur: 2800 }, // 7
  { text: '',                                      dur: 0    }, // 8 → bitti
];

interface Props { onComplete: () => void; }

export default function ChestCutscene({ onComplete }: Props) {
  const [stage, setStage] = useState(0);

  const advance = useCallback(() => setStage((s) => s + 1), []);

  useEffect(() => {
    const def = STAGES[stage];
    if (!def || def.dur === 0) { onComplete(); return; }
    const t = setTimeout(advance, def.dur);
    return () => clearTimeout(t);
  }, [stage, advance, onComplete]);

  /* Anne x: stage 3'te sandığa doğru yürür */
  const anneX = stage >= 3 ? 160 : 0;

  /* Sandık kapağı */
  const chestOpen = stage >= 4;

  /* Kalpler */
  const showHeartStolen = stage === 1;
  const showHeartReturn = stage === 5;

  return (
    <motion.div
      className="cs-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="cs-stage">

        {/* İrem */}
        <motion.div
          className="cs-anne"
          animate={{ x: anneX }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <div className="cs-char-name">İrem</div>
          <AnneSprite style={{ height: 240, width: 'auto', display: 'block' }} />
        </motion.div>

        {/* Kadir — ilk görünüm (sandığa gitmeye kadar) */}
        <AnimatePresence>
          {stage < 2 && (
            <motion.div
              key="kadir-first"
              className="cs-baba"
              animate={{ x: stage >= 1 ? 200 : 0 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 1.3, ease: 'easeInOut' }}
            >
              <div className="cs-char-name">Kadir</div>
              <BabaSprite style={{ height: 244, width: 'auto', display: 'block' }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Kadir — sarılma & mektup için geri döner */}
        <AnimatePresence>
          {stage >= 6 && (
            <motion.div
              key="kadir-hug"
              className="cs-baba"
              initial={{ x: 260, opacity: 0, scale: 0.8 }}
              animate={{ x: 50, opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            >
              <div className="cs-char-name">Kadir</div>
              <BabaSprite style={{ height: 244, width: 'auto', display: 'block' }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sandık */}
        <div className="cs-chest">
          <CutsceneChestSVG open={chestOpen} />
        </div>

        {/* Kalp — çalınıyor */}
        <AnimatePresence>
          {showHeartStolen && (
            <motion.div className="cs-heart"
              initial={{ x: 0, y: 0, scale: 0 }}
              animate={{ x: 180, y: -60, scale: 1.6 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            >💔</motion.div>
          )}
        </AnimatePresence>

        {/* Kalp — geri dönüyor */}
        <AnimatePresence>
          {showHeartReturn && (
            <motion.div className="cs-heart cs-heart--return"
              initial={{ x: 340, y: 0, scale: 0 }}
              animate={{ x: 0, y: -70, scale: 1.8 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            >💕</motion.div>
          )}
        </AnimatePresence>

        {/* Sarılma kalbi */}
        <AnimatePresence>
          {stage === 6 && (
            <motion.div className="cs-hug-heart"
              initial={{ y: 0, scale: 0, opacity: 0 }}
              animate={{ y: -90, scale: 2.4, opacity: 1 }}
              exit={{ y: -110, scale: 0, opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >❤️</motion.div>
          )}
        </AnimatePresence>

        {/* Mektup */}
        <AnimatePresence>
          {stage === 7 && (
            <motion.div className="cs-letter-anim"
              initial={{ x: 50, y: 0, scale: 0.3, opacity: 0 }}
              animate={{ x: 0, y: -40, scale: 1,  opacity: 1 }}
              exit={{ x: -30, scale: 0.6, opacity: 0 }}
              transition={{ duration: 1.3, ease: 'easeOut' }}
            >
              <CutsceneEnvelopeSVG />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Diyalog kutusu */}
      <AnimatePresence mode="wait">
        {STAGES[stage]?.text && (
          <motion.div
            key={stage}
            className="cs-dialog"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            {STAGES[stage].text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* İlerleme noktaları */}
      <div className="cs-dots">
        {STAGES.slice(0, -1).map((_, i) => (
          <div key={i} className={`cs-dot${i <= stage ? ' cs-dot--active' : ''}`} />
        ))}
      </div>
    </motion.div>
  );
}

/* ── Cutscene sandık ── */
function CutsceneChestSVG({ open }: { open: boolean }) {
  return (
    <img
      src={open ? '/assets/chests/chest_open.png' : '/assets/chests/chest_closed.png'}
      alt="Sandık"
      width={130}
      height={110}
      style={{ display: 'block', imageRendering: 'pixelated' }}
      draggable={false}
    />
  );
}

/* ── Cutscene zarf ── */
function CutsceneEnvelopeSVG() {
  return (
    <svg viewBox="0 0 64 46" width="64" height="46">
      <rect x="2" y="2" width="60" height="42" rx="5" fill="#f5edd8" stroke="#c8a860" strokeWidth="1.8"/>
      <path d="M2 8 L32 26 L62 8" stroke="#c8a860" strokeWidth="1.8" fill="none"/>
      <line x1="2"  y1="44" x2="22" y2="26" stroke="#c8a860" strokeWidth="1.4"/>
      <line x1="62" y1="44" x2="42" y2="26" stroke="#c8a860" strokeWidth="1.4"/>
      {/* Küçük kalp mühür */}
      <path d="M32 18 C32 16 28 14 28 18 C28 21 32 24 32 24 C32 24 36 21 36 18 C36 14 32 16 32 18Z"
        fill="#e03050" opacity="0.8"/>
    </svg>
  );
}
