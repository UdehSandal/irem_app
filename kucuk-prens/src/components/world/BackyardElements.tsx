/* Stardew Valley tarzı arka bahçe öğeleri — PNG varlıkları */

const PIX: React.CSSProperties = { imageRendering: 'pixelated', display: 'block' };

/* ── AĞAÇ + IP ─────────────────────────────────────── */
export function Tree({ onRopeClick }: { onRopeClick?: () => void }) {
  return (
    <div className="by-tree">
      <img src="/assets/objects/tree_stardew.png" alt="Ağaç" width={210} height={285} style={PIX} draggable={false} />
      <div className="tree-rope" onClick={onRopeClick} title="İpe tıkla">
        <img src="/assets/objects/tree_rope.png" alt="ip" width={90} height={90} style={PIX} draggable={false} />
      </div>
    </div>
  );
}

/* ── DUYURU TAHTASI (piknik örtüsü) ──────────── */
export function PicnicBlanket({
  onQuestClick,
  onDreamClick,
}: {
  onQuestClick?: () => void;
  onDreamClick?: () => void;
}) {
  return (
    <div className="by-notice-board">
      <div className="notice-board-body" onClick={onQuestClick} title="Görev listesi">
        <img src="/assets/objects/picnic_table.png" alt="Piknik masası" width={270} height={224} style={PIX} draggable={false} />
        <div className="quest-glow" />
        <div
          className={`notice-board-title${onDreamClick ? ' notice-board-title--clickable' : ''}`}
          onClick={onDreamClick ? (e) => { e.stopPropagation(); onDreamClick(); } : undefined}
          title={onDreamClick ? 'Hayallerimizi yaz ✨' : undefined}
        >
          <img src="/assets/ui/dreams_bubble.png" alt="Hayaller" style={{ height: 52, width: 'auto', imageRendering: 'pixelated' }} draggable={false} />
        </div>
      </div>
      <div className="notice-basket">
        <img src="/assets/objects/picnic_basket.png" alt="Piknik sepeti" width={132} height={120} style={PIX} draggable={false} />
      </div>
    </div>
  );
}

/* ── KULÜBELER ─────────────────────────────────────── */
export function LogCabin({ label, onClick }: { label: string; onClick?: () => void }) {
  const src = label === 'Analog Kulübe'
    ? '/assets/buildings/analog_cabin.png'
    : '/assets/buildings/memory_cabin_timeline.png';
  return (
    <div className="by-cabin" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <img src={src} alt={label} width={440} height={416} style={PIX} draggable={false} />
    </div>
  );
}

/* ── EV ────────────────────────────────────────────── */
export function House() {
  /* Sahne arka planında (backyard_scene.png) ev zaten var.
     Bu bileşen yalnızca frontyard-hint'in konumlandırma konteyneri olarak kalır. */
  return (
    <div className="by-house" style={{ width: 220, height: 222, position: 'relative' }} />
  );
}

/* ── HAYVANLAR ──────────────────────────────────────── */
export function Alpaka({ style }: { style?: React.CSSProperties }) {
  return (
    <img src="/assets/animals/alpaca_stardew.png" alt="Alpaka"
      width={176} height={240} style={{ ...PIX, ...style }} draggable={false} className="animal-svg" />
  );
}

export function Tavuk({ style }: { style?: React.CSSProperties }) {
  return (
    <img src="/assets/animals/chicken_stardew.png" alt="Tavuk"
      width={108} height={100} style={{ ...PIX, ...style }} draggable={false} className="animal-svg" />
  );
}

export function Tavsan({ style }: { style?: React.CSSProperties }) {
  return (
    <img src="/assets/animals/rabbit_stardew.png" alt="Tavşan"
      width={100} height={128} style={{ ...PIX, ...style }} draggable={false} className="animal-svg" />
  );
}

/* ── KEDİ + KIZ (dolaşma NPC) ─────────────────────── */
export function RunningNPCs() {
  return (
    <div className="running-npcs" aria-hidden="true">
      <div className="npc-runner npc-kiz">
        <img src="/assets/characters/child_stardew.png" alt="" width={152} height={256} style={PIX} draggable={false} />
      </div>
      <div className="npc-runner npc-kedi-npc">
        <img src="/assets/characters/cat_stardew.png" alt="" width={88} height={76} style={PIX} draggable={false} />
      </div>
    </div>
  );
}
