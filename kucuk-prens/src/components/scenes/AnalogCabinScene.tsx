import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

/* ── Pixel-art fotoğraf sahneleri ── */
function StarNightSVG({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none"
         style={{ display: 'block', imageRendering: 'pixelated' }}>
      <rect width="90" height="90" fill="#08082a" />
      {/* Yıldızlar */}
      {([[10,5],[25,12],[42,4],[58,9],[72,6],[80,18],[15,22],[50,18],[35,28],[68,25]] as [number,number][])
        .map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="2" height="2"
            fill={i % 3 === 0 ? '#ffd080' : '#ffffff'} />
        ))}
      {/* Ay */}
      <circle cx="70" cy="22" r="10" fill="#ffd868" />
      <circle cx="75" cy="18" r="8"  fill="#08082a" />
      {/* Zemin */}
      <rect x="0" y="70" width="90" height="20" fill="#1a3814" />
      <rect x="0" y="67" width="90" height="5"  fill="#264d1e" />
      {/* Siluet 1 */}
      <rect x="22" y="56" width="4" height="4" fill="#111" />
      <rect x="21" y="60" width="6" height="8" fill="#111" />
      <rect x="20" y="68" width="3" height="4" fill="#111" />
      <rect x="24" y="68" width="3" height="4" fill="#111" />
      {/* Siluet 2 */}
      <rect x="52" y="58" width="4" height="4" fill="#111" />
      <rect x="51" y="62" width="6" height="7" fill="#111" />
      <rect x="50" y="69" width="3" height="3" fill="#111" />
      <rect x="54" y="69" width="3" height="3" fill="#111" />
      {/* Kayan yıldız */}
      <line x1="8" y1="35" x2="26" y2="44" stroke="#ffd080" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function UnderTreeSVG({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none"
         style={{ display: 'block', imageRendering: 'pixelated' }}>
      {/* Gökyüzü */}
      <rect width="90" height="90" fill="#4a8ab5" />
      {/* Bulutlar */}
      <rect x="5"  y="8" width="20" height="6" rx="3" fill="#e8f4ff" opacity="0.7" />
      <rect x="60" y="5" width="24" height="7" rx="3" fill="#e8f4ff" opacity="0.6" />
      {/* Zemin */}
      <rect x="0" y="70" width="90" height="20" fill="#3a7030" />
      <rect x="0" y="67" width="90" height="5"  fill="#4a8838" />
      {/* Ağaç gövdesi */}
      <rect x="40" y="30" width="10" height="40" fill="#6b3a1f" />
      {/* Yapraklar */}
      <ellipse cx="45" cy="28" rx="24" ry="18" fill="#2d7a2d" />
      <ellipse cx="36" cy="32" rx="14" ry="12" fill="#3a8a3a" />
      <ellipse cx="54" cy="32" rx="14" ry="12" fill="#3a8a3a" />
      <ellipse cx="45" cy="16" rx="16" ry="12" fill="#4a9a4a" />
      {/* Kişi 1 */}
      <rect x="22" y="62" width="6" height="6" fill="#e8c090" />
      <rect x="20" y="68" width="10" height="5" fill="#4060c0" />
      {/* Kişi 2 */}
      <rect x="60" y="62" width="6" height="6" fill="#e8b0a0" />
      <rect x="58" y="68" width="10" height="5" fill="#c04060" />
      {/* Çiçekler */}
      <rect x="35" y="75" width="2" height="3" fill="#50a050" />
      <circle cx="36" cy="74" r="2" fill="#ff8080" />
      <rect x="50" y="74" width="2" height="3" fill="#50a050" />
      <circle cx="51" cy="73" r="2" fill="#ffe080" />
    </svg>
  );
}

function PlanetSVG({ size = 90 }: { size?: number }) {
  const id = `pg-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none"
         style={{ display: 'block', imageRendering: 'pixelated' }}>
      <defs>
        <radialGradient id={id} cx="38%" cy="35%">
          <stop offset="0%"   stopColor="#e88840" />
          <stop offset="100%" stopColor="#963010" />
        </radialGradient>
      </defs>
      <rect width="90" height="90" fill="#08081e" />
      {/* Yıldızlar */}
      {([[5,5],[80,8],[15,75],[75,72],[85,40],[3,45]] as [number,number][])
        .map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="2" height="2"
            fill={i % 2 === 0 ? '#ffd080' : '#ffffff'} />
        ))}
      {/* Gezegen */}
      <circle cx="45" cy="55" r="28" fill={`url(#${id})`} />
      <circle cx="38" cy="48" r="10" fill="#e08838" opacity="0.4" />
      <circle cx="55" cy="60" r="6"  fill="#a05018" opacity="0.3" />
      {/* Gül sapı */}
      <rect x="43" y="24" width="4" height="18" fill="#50a050" />
      {/* Yapraklar */}
      <ellipse cx="40" cy="33" rx="5" ry="3" fill="#40904a" transform="rotate(-25 40 33)" />
      <ellipse cx="50" cy="30" rx="5" ry="3" fill="#40904a" transform="rotate(25 50 30)" />
      {/* Gül */}
      <circle cx="45" cy="22" r="7"  fill="#e04060" />
      <circle cx="42" cy="19" r="5"  fill="#e85070" />
      <circle cx="48" cy="18" r="4"  fill="#d03050" />
      <circle cx="45" cy="16" r="3"  fill="#e84068" />
      <circle cx="43" cy="18" r="1.5" fill="#ff90a0" opacity="0.7" />
    </svg>
  );
}

/* ── Dekor SVG'leri ── */
function CabinWindowSVG() {
  return (
    <svg width="100" height="130" viewBox="0 0 100 130" fill="none">
      <defs>
        <radialGradient id="win-light" cx="50%" cy="25%">
          <stop offset="0%"   stopColor="#fff8d0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#90b8d0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="96" height="126" rx="4" fill="#5a3018" stroke="#7d4a28" strokeWidth="3" />
      <rect x="8" y="8" width="84" height="114" rx="2" fill="#c8dff0" opacity="0.55" />
      <rect x="8" y="8" width="84" height="114" rx="2" fill="url(#win-light)" />
      <rect x="49" y="8"  width="4" height="114" fill="#5a3018" opacity="0.75" />
      <rect x="8"  y="68" width="84" height="4"  fill="#5a3018" opacity="0.75" />
      {/* Dışarıda ay */}
      <circle cx="72" cy="28" r="11" fill="#ffd060" opacity="0.7" />
      <circle cx="78" cy="24" r="9"  fill="#b0c8e0" opacity="0.8" />
      {/* Yıldız */}
      <rect x="18" y="18" width="3" height="3" fill="#ffffc0" opacity="0.65" />
      <rect x="28" y="36" width="2" height="2" fill="#ffffff"  opacity="0.55" />
      <rect x="66" y="46" width="2" height="2" fill="#ffd080"  opacity="0.5" />
    </svg>
  );
}

function LampSVG() {
  return (
    <svg width="56" height="90" viewBox="0 0 56 90" fill="none">
      <line x1="28" y1="0" x2="28" y2="22" stroke="#3a2010" strokeWidth="3" />
      <path d="M8 22 Q28 16 48 22 L42 52 Q28 58 14 52Z" fill="#8b3a18" />
      <path d="M8 22 Q28 16 48 22 L46 27 Q28 22 10 27Z" fill="#c05022" />
      <ellipse cx="28" cy="52" rx="20" ry="9" fill="#ffe080" opacity="0.12" />
      <ellipse cx="28" cy="58" rx="16" ry="7" fill="#ffe080" opacity="0.08" />
      <circle cx="28" cy="48" r="5" fill="#ffe8a0" opacity="0.9" />
      <circle cx="28" cy="48" r="2.5" fill="#fffbe0" />
    </svg>
  );
}

/* ── Fotoğraf tanımları ── */
type PhotoComponent = React.FC<{ size?: number }>;

interface PhotoDef {
  id: string;
  caption: string;
  Component: PhotoComponent;
}

const PHOTOS: PhotoDef[] = [
  { id: 'p1', caption: 'İlk bakıştan beri...', Component: StarNightSVG },
  { id: 'p2', caption: 'Hep seninleyim.',      Component: UnderTreeSVG },
  { id: 'p3', caption: 'Gezegenimiz bizim.',   Component: PlanetSVG   },
];

/* ── Sahne ── */
export default function AnalogCabinScene() {
  const setScene         = useGameStore((s) => s.setScene);
  const visitAnalogCabin = useGameStore((s) => s.visitAnalogCabin);
  const [selected, setSelected] = useState<PhotoDef | null>(null);

  const handleExit = () => { visitAnalogCabin(); setScene('backyard'); };

  return (
    <div className="cabin-scene cabin-scene--analog">
      {/* Arka plan katmanları */}
      <div className="cabin-wall" />
      <div className="cabin-floor" />

      {/* Tavan lambası */}
      <div className="cabin-lamp-wrap">
        <LampSVG />
      </div>

      {/* Pencere (sol) */}
      <div className="cabin-window-wrap">
        <CabinWindowSVG />
      </div>

      {/* Ahşap raf çizgisi */}
      <div className="ac-shelf" />

      {/* Fotoğraf çerçeveleri */}
      <div className="ac-photos">
        {PHOTOS.map((photo) => (
          <motion.div
            key={photo.id}
            className="ac-frame"
            whileHover={{ scale: 1.07, y: -6 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelected(photo)}
          >
            <div className="ac-frame-inner">
              <photo.Component size={92} />
            </div>
            <div className="ac-frame-caption">{photo.caption}</div>
          </motion.div>
        ))}
      </div>

      {/* Çıkış */}
      <button className="cabin-exit-btn" onClick={handleExit}>
        ← Bahçeye Dön
      </button>

      {/* Büyütülmüş fotoğraf */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="photo-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="photo-enlarged"
              initial={{ scale: 0.68, rotate: -5 }}
              animate={{ scale: 1,    rotate: -1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="photo-enlarged-img">
                <selected.Component size={220} />
              </div>
              <p className="photo-enlarged-caption">{selected.caption}</p>
              <button
                className="photo-enlarged-close"
                onClick={() => setSelected(null)}
                aria-label="Kapat"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
