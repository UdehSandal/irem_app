/* Stardew Valley tarzı ön bahçe öğeleri — PNG varlıkları */

const PIX: React.CSSProperties = { imageRendering: 'pixelated', display: 'block' };

/* ── VERANDA ───────────────────────────────────── */
export function FrontyardVeranda() {
  /* frontyard_scene.png arka planında veranda görünüyor;
     bu bileşen yalnızca konumlandırma konteyneri olarak kalır. */
  return <div style={{ width: 120, height: 90 }} />;
}

/* ── ÇİÇEK TARHLARI ────────────────────────────── */
/* frontyard_scene.png zaten çiçek tarhlarını gösteriyor.
   Bu bileşenler toplanabilir çiçekler için konumlandırma konteyneri sağlar. */
export function DaisyBed() {
  return <div style={{ width: 170, height: 130 }} />;
}

export function RoseBed() {
  return <div style={{ width: 170, height: 130 }} />;
}

export function LilyBed() {
  return <div style={{ width: 170, height: 130 }} />;
}

export function TulipBed() {
  return <div style={{ width: 170, height: 130 }} />;
}

/* ── Renk → çiçek görsel eşlemesi ── */
const COLOR_TO_FLOWER: Record<string, string> = {
  '#ffffff': '/assets/flowers/daisy.png',
  '#e04060': '/assets/flowers/rose.png',
  '#f09030': '/assets/flowers/lily.png',
  '#9040e0': '/assets/flowers/tulip.png',
};

/* ── TOPLANAB‌İLİR ÇİÇEK ────────────────────────── */
export function CollectibleFlower({ color }: { color: string }) {
  const src = COLOR_TO_FLOWER[color] ?? '/assets/flowers/daisy.png';
  return (
    <div className="collectible-flower" title="Çiçeği topla">
      <img src={src} alt="Çiçek" width={58} height={58} style={PIX} draggable={false} />
    </div>
  );
}

/* ── HAZİNE SANDIĞI ─────────────────────────────── */
export function TreasureChest({
  unlocked,
  empty = false,
  onClick,
}: {
  unlocked: boolean;
  empty?: boolean;
  onClick?: () => void;
}) {
  const cls = [
    'fy-chest',
    unlocked && !empty ? ' fy-chest--unlocked' : '',
    empty ? ' fy-chest--empty' : '',
  ].join('');

  const src = empty ? '/assets/chests/chest_open.png' : '/assets/chests/chest_closed.png';

  return (
    <div
      className={cls}
      onClick={unlocked && !empty ? onClick : undefined}
      title={
        empty    ? 'Kalp geri alındı 💕' :
        unlocked ? 'Sandığı aç!' :
                   'Önce tüm çiçekleri topla'
      }
    >
      <img src={src} alt="Sandık" width={130} height={110} style={PIX} draggable={false} />
      {!unlocked && !empty && (
        <div className="fy-chest-hint">4 çiçek topla</div>
      )}
      {empty && (
        <div className="fy-chest-hint fy-chest-hint--done">💕 Kalp geri alındı</div>
      )}
    </div>
  );
}
