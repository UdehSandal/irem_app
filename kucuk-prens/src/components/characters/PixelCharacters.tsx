/* Stardew Valley tarzı pixel-art sprite karakterler — PNG varlıkları */

interface SpriteProps {
  className?: string;
  style?: React.CSSProperties;
}

export function BabaSprite({ className = '', style }: SpriteProps) {
  return (
    <img
      src="/assets/characters/father_stardew.png"
      alt="Baba"
      className={`pixel-sprite ${className}`}
      style={style}
      draggable={false}
    />
  );
}

export function AnneSprite({ className = '', style }: SpriteProps) {
  return (
    <img
      src="/assets/characters/mother_stardew.png"
      alt="Anne"
      className={`pixel-sprite ${className}`}
      style={style}
      draggable={false}
    />
  );
}

export function KizSprite({ className = '', style }: SpriteProps) {
  return (
    <img
      src="/assets/characters/child_stardew.png"
      alt="Kız Çocuğu"
      className={`pixel-sprite ${className}`}
      style={style}
      draggable={false}
    />
  );
}

export function KediSprite({ className = '', style }: SpriteProps) {
  return (
    <img
      src="/assets/characters/cat_stardew.png"
      alt="Kedi"
      className={`pixel-sprite ${className}`}
      style={style}
      draggable={false}
    />
  );
}
