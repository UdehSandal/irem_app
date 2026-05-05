import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { usePlayerMovement } from '../../hooks/usePlayerMovement';
import { AnneSprite, BabaSprite } from '../characters/PixelCharacters';
import { House } from '../world/BackyardElements';
import {
  DaisyBed, RoseBed, LilyBed, TulipBed,
  CollectibleFlower, TreasureChest, FrontyardVeranda,
} from '../world/FrontyardElements';
import ChestCutscene from '../ui/ChestCutscene';

const SPRITE_H = { anne: 280, baba: 290 } as const;

type FlowerId = 'daisy' | 'rose' | 'lily' | 'tulip';

const FLOWER_REACH = 70;
const CHEST_REACH  = 110;

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

/* DOM'daki gerçek pozisyonları viewport koordinatlarında döndürür */
const FLOWER_SELECTORS: Record<FlowerId, string> = {
  daisy: '.fy-pos--daisy .fy-collectible-wrap',
  rose:  '.fy-pos--rose  .fy-collectible-wrap',
  lily:  '.fy-pos--lily  .fy-collectible-wrap',
  tulip: '.fy-pos--tulip .fy-collectible-wrap',
};

function getCenter(selector: string): { x: number; y: number } | null {
  const el = document.querySelector(selector);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

function getAnneCenter(): { x: number; y: number } | null {
  const el = document.querySelector('.player-sprite--anne');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

export default function FrontyardScene() {
  const setScene          = useGameStore((s) => s.setScene);
  const collectFlower     = useGameStore((s) => s.collectFlower);
  const flowersCollected  = useGameStore((s) => s.quests.flowersCollected);
  const flowersQuestDone  = useGameStore((s) => s.quests.flowersQuestDone);
  const heartRecovered    = useGameStore((s) => s.quests.heartRecovered);
  const recoverHeart      = useGameStore((s) => s.recoverHeart);
  const playCutscene      = useGameStore((s) => s.playCutscene);

  const [collectedIds, setCollectedIds] = useState<Set<FlowerId>>(new Set());
  const [showCutscene, setShowCutscene] = useState(false);
  const [chestNearby, setChestNearby]   = useState(false);
  const { annePos, babaPos } = usePlayerMovement();

  /* Yakınlık: çiçek toplama */
  useEffect(() => {
    if (flowersQuestDone) return;
    const pc = getAnneCenter();
    if (!pc) return;
    const toCollect = (['daisy', 'rose', 'lily', 'tulip'] as FlowerId[]).filter((id) => {
      if (collectedIds.has(id)) return false;
      const fc = getCenter(FLOWER_SELECTORS[id]);
      return fc !== null && dist(pc, fc) < FLOWER_REACH;
    });
    if (!toCollect.length) return;
    setCollectedIds((prev) => {
      const next = new Set(prev);
      toCollect.forEach((id) => next.add(id));
      return next;
    });
    toCollect.forEach(() => collectFlower());
  }, [annePos, collectedIds, flowersQuestDone, collectFlower]);

  /* Yakınlık: sandık aktifleşme */
  useEffect(() => {
    if (!flowersQuestDone || heartRecovered || showCutscene) {
      setChestNearby(false);
      return;
    }
    const pc = getAnneCenter();
    const cc = getCenter('.fy-pos--chest');
    if (!pc || !cc) { setChestNearby(false); return; }
    setChestNearby(dist(pc, cc) < CHEST_REACH);
  }, [annePos, flowersQuestDone, heartRecovered, showCutscene]);

  const isCollected = (id: FlowerId) => collectedIds.has(id) || flowersQuestDone;

  const handleChestClick = () => {
    if (!chestNearby || heartRecovered) return;
    playCutscene();
    setShowCutscene(true);
  };

  const handleCutsceneComplete = useCallback(() => {
    recoverHeart();
    setShowCutscene(false);
  }, [recoverHeart]);

  const chestUnlocked = chestNearby && flowersQuestDone && !heartRecovered && !showCutscene;
  const chestEmpty    = heartRecovered;

  return (
    <div className="frontyard-scene">
      {/* Zemin */}
      <div className="fy-ground" />

      {/* Çakıl yol */}
      <div className="fy-path" />

      {/* Ev (sol) */}
      <div className="fy-pos fy-pos--house">
        <House />
        <div className="fy-back-hint" onClick={() => setScene('backyard')}>← Arka bahçe</div>
      </div>

      {/* Veranda */}
      <div className="fy-pos fy-pos--veranda">
        <FrontyardVeranda />
      </div>

      {/* Papatyalar — sol üst */}
      <div className="fy-pos fy-pos--daisy">
        <DaisyBed />
        {!isCollected('daisy') && (
          <div className="fy-collectible-wrap">
            <CollectibleFlower color="#ffffff" />
          </div>
        )}
        {isCollected('daisy') && <CollectedBadge />}
      </div>

      {/* Güller — sol alt */}
      <div className="fy-pos fy-pos--rose">
        <RoseBed />
        {!isCollected('rose') && (
          <div className="fy-collectible-wrap">
            <CollectibleFlower color="#e04060" />
          </div>
        )}
        {isCollected('rose') && <CollectedBadge />}
      </div>

      {/* Zambaklar — sağ üst */}
      <div className="fy-pos fy-pos--lily">
        <LilyBed />
        {!isCollected('lily') && (
          <div className="fy-collectible-wrap">
            <CollectibleFlower color="#f09030" />
          </div>
        )}
        {isCollected('lily') && <CollectedBadge />}
      </div>

      {/* Laleler — sağ alt */}
      <div className="fy-pos fy-pos--tulip">
        <TulipBed />
        {!isCollected('tulip') && (
          <div className="fy-collectible-wrap">
            <CollectibleFlower color="#9040e0" />
          </div>
        )}
        {isCollected('tulip') && <CollectedBadge />}
      </div>

      {/* Hazine sandığı */}
      <div className="fy-pos fy-pos--chest">
        <TreasureChest
          unlocked={chestUnlocked}
          empty={chestEmpty}
          onClick={handleChestClick}
        />
        {flowersQuestDone && !heartRecovered && !chestNearby && !showCutscene && (
          <div className="fy-chest-approach-hint">Sandığa yaklaş →</div>
        )}
      </div>

      {/* Çiçek sayacı */}
      <div className="fy-counter">
        <span className="fy-counter-flower">🌸</span>
        <span className="fy-counter-num">{flowersCollected}</span>
        <span className="fy-counter-sep">/</span>
        <span className="fy-counter-total">4</span>
      </div>

      {/* Bildirimler */}
      <AnimatePresence>
        {flowersQuestDone && !heartRecovered && !showCutscene && (
          <motion.div
            className="fy-quest-done"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            🌸 Tüm çiçekler toplandı! Sandığa git →
          </motion.div>
        )}
      </AnimatePresence>

      {/* Oyuncular (cutscene varsa gizle) */}
      {!showCutscene && (
        <>
          <div className="player-sprite" style={{ left: babaPos.x, top: babaPos.y }}>
            <div className="char-name">Kadir</div>
            <BabaSprite style={{ height: SPRITE_H.baba, width: 'auto', display: 'block' }} />
          </div>
          <div className="player-sprite player-sprite--anne" style={{ left: annePos.x, top: annePos.y }}>
            <div className="char-name">İrem</div>
            <AnneSprite style={{ height: SPRITE_H.anne, width: 'auto', display: 'block' }} />
          </div>
        </>
      )}

      {/* Sol kenar: arka bahçeye geç */}
      {!showCutscene && (
        <div className="left-edge-trigger" onClick={() => setScene('backyard')} />
      )}

      {/* ── Cutscene ── */}
      <AnimatePresence>
        {showCutscene && (
          <ChestCutscene onComplete={handleCutsceneComplete} />
        )}
      </AnimatePresence>
    </div>
  );
}

function CollectedBadge() {
  return (
    <motion.div
      className="fy-collected-badge"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
    >
      ✓
    </motion.div>
  );
}
