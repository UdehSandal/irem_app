import { useEffect, useRef, useState } from 'react';

const SPEED   = 3;
const DELAY   = 52; // follower gecikme (frame)

interface Pos { x: number; y: number; }

export function usePlayerMovement(initialAnne?: Pos, initialBaba?: Pos) {
  const defAnne = initialAnne ?? { x: 580, y: Math.min(380, window.innerHeight - 316) };
  const defBaba = initialBaba ?? { x: 530, y: Math.min(380, window.innerHeight - 316) };

  const anneRef   = useRef<Pos>(defAnne);
  const historyRef = useRef<Pos[]>([]);
  const keysRef    = useRef(new Set<string>());
  const frameRef   = useRef<number>(0);

  const [annePos, setAnnePos] = useState<Pos>(defAnne);
  const [babaPos, setBabaPos] = useState<Pos>(defBaba);

  useEffect(() => {
    const dn = (e: KeyboardEvent) => keysRef.current.add(e.key.toLowerCase());
    const up = (e: KeyboardEvent) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', dn);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', dn);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      const k = keysRef.current;
      const dx =
        (k.has('arrowleft')  || k.has('a') ? -SPEED : 0) +
        (k.has('arrowright') || k.has('d') ?  SPEED : 0);
      const dy =
        (k.has('arrowup')   || k.has('w') ? -SPEED : 0) +
        (k.has('arrowdown') || k.has('s') ?  SPEED : 0);

      if (dx !== 0 || dy !== 0) {
        const W = window.innerWidth;
        const H = window.innerHeight;
        /* Sprite: ~280px kare + üstte ~18px isim + altta ~18px ipucu */
        const SPRITE_W = 280;
        const SPRITE_H = 280;
        const next: Pos = {
          x: Math.max(20,            Math.min(W - SPRITE_W - 20, anneRef.current.x + dx)),
          y: Math.max(36, Math.min(H - SPRITE_H - 36, anneRef.current.y + dy)),
        };
        anneRef.current = next;
        setAnnePos({ ...next });

        historyRef.current.push({ ...next });
        if (historyRef.current.length > DELAY) {
          setBabaPos(historyRef.current.shift()!);
        }
      }

      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, []);

  return { annePos, babaPos };
}
