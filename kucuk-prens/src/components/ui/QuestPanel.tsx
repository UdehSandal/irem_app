import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { TASKS } from '../../data/tasks';

/* Görev id → store quests alanı eşleştirmesi */
type QuestKey = 'memoryCabinVisited' | 'analogCabinVisited' | 'flowersQuestDone' | 'heartRecovered';

const QUEST_KEY_MAP: Record<string, QuestKey> = {
  memoryCabinVisited: 'memoryCabinVisited',
  analogCabinVisited: 'analogCabinVisited',
  flowersQuestDone:   'flowersQuestDone',
  heartRecovered:     'heartRecovered',
};

export default function QuestPanel() {
  const questOpened = useGameStore((s) => s.questOpened);
  const quests      = useGameStore((s) => s.quests);
  const [collapsed, setCollapsed] = useState(false);

  if (!questOpened) return null;

  const completedCount = Object.values(quests).filter((v) => v === true).length;
  const totalCount     = TASKS.length;

  return (
    <div className="qp-root">
      <AnimatePresence mode="wait">
        {collapsed ? (
          /* ── Küçültülmüş sekme ── */
          <motion.button
            key="tab"
            className="qp-tab"
            onClick={() => setCollapsed(false)}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.25 }}
            aria-label="Görev listesini aç"
          >
            <ScrollIcon />
            <span className="qp-tab-badge">{completedCount}/{totalCount}</span>
          </motion.button>
        ) : (
          /* ── Açık panel ── */
          <motion.div
            key="panel"
            className="qp-panel"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            {/* Başlık */}
            <div className="qp-header">
              <ScrollIcon />
              <span className="qp-title">Görev Listesi</span>
              <span className="qp-progress">{completedCount}/{totalCount}</span>
              <button
                className="qp-close"
                onClick={() => setCollapsed(true)}
                aria-label="Küçült"
              >✕</button>
            </div>

            {/* Görevler */}
            <ul className="qp-list">
              {TASKS.map((task) => {
                const key  = QUEST_KEY_MAP[task.id];
                const done = key ? quests[key] : false;
                return (
                  <li key={task.id} className={`qp-item${done ? ' qp-item--done' : ''}`}>
                    <span className="qp-checkbox" aria-hidden="true">
                      {done ? <CheckMark /> : <EmptyBox />}
                    </span>
                    <span className="qp-label">{task.label}</span>
                  </li>
                );
              })}
            </ul>

            {/* Tüm görevler tamam */}
            {completedCount === totalCount && (
              <p className="qp-all-done">✨ Tüm görevler tamamlandı!</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── İkonlar ── */
function ScrollIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 40 52" fill="none">
      <rect x="4"  y="8"  width="32" height="40" rx="3" fill="#fdf0c8"/>
      <rect x="4"  y="8"  width="32" height="5"  rx="3" fill="#e8d890"/>
      <rect x="4"  y="43" width="32" height="5"  rx="3" fill="#e8d890"/>
      <line x1="10" y1="18" x2="34" y2="18" stroke="#8b6a30" strokeWidth="2"/>
      <line x1="10" y1="25" x2="34" y2="25" stroke="#8b6a30" strokeWidth="2"/>
      <line x1="10" y1="32" x2="28" y2="32" stroke="#8b6a30" strokeWidth="2"/>
      <ellipse cx="20" cy="8"  rx="16" ry="4" fill="#d4c870"/>
      <ellipse cx="20" cy="48" rx="16" ry="4" fill="#d4c870"/>
    </svg>
  );
}

function CheckMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect width="18" height="18" rx="4" fill="#4aaa4a"/>
      <path d="M4 9 L7.5 13 L14 5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function EmptyBox() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="1" y="1" width="16" height="16" rx="4"
        fill="rgba(253,246,227,.08)" stroke="rgba(232,201,126,.5)" strokeWidth="1.5"/>
    </svg>
  );
}
