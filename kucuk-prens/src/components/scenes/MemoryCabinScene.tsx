import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { specialDates } from '../../data/specialDates';

/* ── Tarih biçimlendirme ── */
const MONTH_TR = [
  'Ocak','Şubat','Mart','Nisan','Mayıs','Haziran',
  'Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık',
];

function fDay(d: string)  { return d === '00' ? '??' : d.padStart(2, '0'); }
function fYear(y: string) { return y === '0000' ? '????' : y; }
function fMonth(m: string) {
  if (m === '00') return '???';
  const n = parseInt(m, 10);
  return MONTH_TR[n - 1] ?? '???';
}

/* ── Takvim sayfası verisi ── */
interface CalendarEntry {
  id: string;
  day: string;
  month: string;
  year: string;
  label: string;
  pinColor: string;
  censored: boolean;
  dateCensored?: boolean;
}

const ENTRIES: CalendarEntry[] = [
  {
    id: 'c1',
    day:   fDay(specialDates[0].day),
    month: fMonth(specialDates[0].month),
    year:  fYear(specialDates[0].year),
    label: 'Teklif',
    pinColor: '#e05050',
    censored: false,
  },
  {
    id: 'c2',
    day:   fDay(specialDates[1].day),
    month: fMonth(specialDates[1].month),
    year:  fYear(specialDates[1].year),
    label: 'Doğum günü',
    pinColor: '#50a868',
    censored: false,
  },
  {
    id: 'c3',
    day:   fDay(specialDates[2].day),
    month: fMonth(specialDates[2].month),
    year:  fYear(specialDates[2].year),
    label: 'Yeniden kavuşma',
    pinColor: '#5080e0',
    censored: false,
  },
  {
    id: 'c4',
    day:   '██',
    month: '████',
    year:  '████',
    label: 'Evlilik',
    pinColor: '#a060c0',
    censored: false,
    dateCensored: true,
  },
];

/* ── Dekor: mantar pano çivisi SVG ── */
function CorkTexture() {
  return (
    <svg
      className="mc-cork-texture"
      width="100%" height="100%"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.18 }}
    >
      {Array.from({ length: 72 }, (_, i) => (
        <circle
          key={i}
          cx={`${(i * 37.3) % 100}%`}
          cy={`${(i * 61.7) % 100}%`}
          r={i % 3 === 0 ? '3' : '2'}
          fill="#7a4a18"
          opacity={0.3 + (i % 5) * 0.12}
        />
      ))}
    </svg>
  );
}

/* ── Sahne ── */
export default function MemoryCabinScene() {
  const setScene         = useGameStore((s) => s.setScene);
  const visitMemoryCabin = useGameStore((s) => s.visitMemoryCabin);
  const [selected, setSelected] = useState<CalendarEntry | null>(null);

  const handleExit = () => { visitMemoryCabin(); setScene('backyard'); };

  return (
    <div className="cabin-scene cabin-scene--memory">
      {/* Arka plan katmanları */}
      <div className="cabin-wall cabin-wall--memory" />
      <div className="cabin-floor" />

      {/* Mantar pano */}
      <div className="mc-corkboard">
        <CorkTexture />
        <div className="mc-calendar">
          {ENTRIES.map((entry) => (
            <motion.div
              key={entry.id}
              className={`mc-page${entry.censored ? ' mc-page--censored' : ''}`}
              whileHover={entry.censored ? {} : { scale: 1.06, y: -5, rotate: 0 }}
              whileTap={entry.censored ? {} : { scale: 0.97 }}
              onClick={() => !entry.censored && setSelected(entry)}
              style={{ cursor: entry.censored ? 'default' : 'pointer' }}
            >
              {/* Mantar pano çivisi */}
              <div
                className="mc-pin"
                style={{ background: `radial-gradient(circle at 38% 32%, ${entry.pinColor}cc, ${entry.pinColor}66)` }}
              />
              <div className="mc-page-inner">
                <div className={`mc-month-label${entry.dateCensored ? ' mc-date-censored' : ''}`}>{entry.month}</div>
                <div className={`mc-day${entry.dateCensored ? ' mc-date-censored' : ''}`}>{entry.day}</div>
                <div className={`mc-year${entry.dateCensored ? ' mc-date-censored' : ''}`}>{entry.year}</div>
                <div className="mc-page-divider" />
                <div className="mc-label">{entry.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mc-board-title">Zaman Çizelgesi</p>
      </div>

      {/* Çıkış */}
      <button className="cabin-exit-btn" onClick={handleExit}>
        ← Bahçeye Dön
      </button>

      {/* Tarih modalı */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="calendar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="calendar-modal"
              initial={{ scale: 0.74, y: 32 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="calendar-modal-stripe" />
              <div className="calendar-modal-month">{selected.month}</div>
              <div className="calendar-modal-date">{selected.day}</div>
              <div className="calendar-modal-year">{selected.year}</div>
              <p className="calendar-modal-label">{selected.label}</p>
              <button
                className="calendar-modal-close"
                onClick={() => setSelected(null)}
              >
                Kapat
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
