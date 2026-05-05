import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { usePlayerMovement } from '../../hooks/usePlayerMovement';
import { AnneSprite, BabaSprite } from '../characters/PixelCharacters';
import {
  Tree, PicnicBlanket, LogCabin, House,
  Alpaka, Tavuk, Tavsan, RunningNPCs,
} from '../world/BackyardElements';
import PaperModal from '../ui/PaperModal';
import DreamsModal from '../ui/DreamsModal';

const SPRITE_H = { anne: 280, baba: 290 } as const;

export default function BackyardScene() {
  const setScene  = useGameStore((s) => s.setScene);
  const openQuest = useGameStore((s) => s.openQuest);
  const pinQuest  = useGameStore((s) => s.pinQuest);
  const dropPaper = useGameStore((s) => s.dropPaper);

  const [dreamsOpen, setDreamsOpen] = useState(false);

  const handleQuestClick = () => { openQuest(); pinQuest(); };

  /* Piknik örtüsü üzerinde başla: left 40%, top 36% + örtü ortası */
  const picnicX = window.innerWidth  * 0.40 + 80;
  const picnicY = window.innerHeight * 0.36 + 55;
  const { annePos, babaPos } = usePlayerMovement(
    { x: picnicX + 30, y: picnicY },
    { x: picnicX - 20, y: picnicY },
  );

  return (
    <div className="backyard-scene">

      {/* ── Zemin ── */}
      <div className="by-ground" />

      {/* ── Sol üst: Analog Kulübe ── */}
      <div className="by-pos by-pos--analog-cabin">
        <LogCabin
          label="Analog Kulübe"
          onClick={() => setScene('analogCabin')}
        />
      </div>

      {/* ── Sol alt: Zaman Çizelgesi ── */}
      <div className="by-pos by-pos--memory-cabin">
        <LogCabin
          label="Zaman Çizelgesi"
          onClick={() => setScene('memoryCabin')}
        />
      </div>

      {/* ── Ağaç + ip ── */}
      <div className="by-pos by-pos--tree">
        <Tree onRopeClick={dropPaper} />
      </div>

      {/* ── Piknik örtüsü + dönen NPC'ler ── */}
      <div className="by-pos by-pos--picnic" style={{ position: 'absolute' }}>
        <PicnicBlanket
          onQuestClick={handleQuestClick}
          onDreamClick={() => setDreamsOpen(true)}
        />
        <RunningNPCs />
      </div>

      {/* ── Ev ── */}
      <div className="by-pos by-pos--house">
        <House />
        <div className="frontyard-hint">→ Ön bahçe</div>
      </div>

      {/* ── Hayvanlar ── */}
      <div className="by-pos by-pos--alpaka"><Alpaka /></div>
      <div className="by-pos by-pos--tavuk1"><Tavuk /></div>
      <div className="by-pos by-pos--tavuk2"><Tavuk style={{ transform: 'scaleX(-1)' }} /></div>
      <div className="by-pos by-pos--tavsan1"><Tavsan /></div>
      <div className="by-pos by-pos--tavsan2"><Tavsan style={{ transform: 'scaleX(-1)' }} /></div>

      {/* ── İp kağıdı (ağaçtan düşer, tıklanabilir) ── */}
      <PaperModal />

      {/* ── Hayaller modali ── */}
      <DreamsModal open={dreamsOpen} onClose={() => setDreamsOpen(false)} />

      {/* ── Kadir (takipçi) ── */}
      <div
        className="player-sprite"
        style={{ left: babaPos.x, top: babaPos.y }}
      >
        <div className="char-name">Kadir</div>
        <BabaSprite style={{ height: SPRITE_H.baba, width: 'auto', display: 'block' }} />
      </div>

      {/* ── İrem (oyuncu) ── */}
      <div
        className="player-sprite player-sprite--anne"
        style={{ left: annePos.x, top: annePos.y }}
      >
        <div className="char-name">İrem</div>
        <AnneSprite style={{ height: SPRITE_H.anne, width: 'auto', display: 'block' }} />
        <div className="control-hint">W A S D</div>
      </div>

      {/* Sağ kenar geçiş alanı */}
      <div className="right-edge-trigger" onClick={() => setScene('frontyard')} />
    </div>
  );
}
