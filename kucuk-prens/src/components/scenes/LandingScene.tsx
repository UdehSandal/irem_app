import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import StarryBackground from '../ui/StarryBackground';
import Planet from '../world/Planet';
import MessageInput from '../ui/MessageInput';
import MessagePopup from '../ui/MessagePopup';
import CloudTransition from '../ui/CloudTransition';
/* Watercolor landing karakterleri — PixelCharacters import'u kullanılmıyor */
import { useGameStore } from '../../store/gameStore';

/* ── Orbit parametreleri ── */
const CX = 450;
const CY = 310;
const RX = 380;
const RY = 140;
const DEG = Math.PI / 180;

const PORTAL_X = 250;
const PORTAL_Y = 560;

interface CharDef {
  type: 'kedi' | 'kiz' | 'anne' | 'baba';
  startDeg: number;
  halfW: number;
  h: number;
}

const CHARS: CharDef[] = [
  { type: 'kedi', startDeg: 195, halfW: 96, h: 180 },
  { type: 'kiz',  startDeg: 285, halfW: 72, h: 240 },
  { type: 'anne', startDeg: 230, halfW: 76, h: 248 },
  { type: 'baba', startDeg: 325, halfW: 76, h: 256 },
];

function orbitLeft(startDeg: number, halfW: number, progress: number): number {
  const angle = startDeg * DEG + progress * 2 * Math.PI;
  return CX + RX * Math.cos(angle) - halfW;
}

function orbitTop(startDeg: number, h: number, progress: number): number {
  const angle = startDeg * DEG + progress * 2 * Math.PI;
  return CY + RY * Math.sin(angle) - h;
}

function orbitPos(def: CharDef, progress: number) {
  return {
    left: orbitLeft(def.startDeg, def.halfW, progress),
    top:  orbitTop(def.startDeg, def.h, progress),
  };
}

/* Landing watercolor karakter yükseklikleri */
const CHAR_H: Record<CharDef['type'], number> = {
  kedi: 180, kiz: 240, anne: 248, baba: 256,
};

const LANDING_SRCS: Record<CharDef['type'], string> = {
  kedi: '/assets/landing/landing_cat_watercolor.png',
  kiz:  '/assets/landing/landing_girl_watercolor.png',
  anne: '/assets/landing/landing_boy_scarf_watercolor.png',
  baba: '/assets/landing/landing_boy_cap_watercolor.png',
};

function SpriteFor({ type }: { type: CharDef['type'] }) {
  const h = CHAR_H[type];
  return (
    <img
      src={LANDING_SRCS[type]}
      alt={type}
      style={{ height: h, width: 'auto', display: 'block' }}
      draggable={false}
    />
  );
}

/* ── Tek karakter — orbit animasyonu ── */
interface CharacterProps {
  def: CharDef;
  orbitProgress: MotionValue<number>;
  entering: boolean;
  enterDelay: number;
  onEntered: () => void;
}

function OrbitCharacter({ def, orbitProgress, entering, enterDelay, onEntered }: CharacterProps) {
  const xMV: MotionValue<number> = useTransform(orbitProgress, (p: number) =>
    orbitLeft(def.startDeg, def.halfW, p)
  );
  const yMV: MotionValue<number> = useTransform(orbitProgress, (p: number) =>
    orbitTop(def.startDeg, def.h, p)
  );

  return (
    <motion.div
      className="char-orbit"
      style={{ left: xMV, top: yMV }}
      animate={entering ? {
        left:    PORTAL_X - def.halfW,
        top:     PORTAL_Y - def.h,
        opacity: 0,
        scale:   0.4,
      } : {}}
      transition={entering ? {
        duration: 0.8,
        ease:     'easeIn',
        delay:    enterDelay,
      } : {}}
      onAnimationComplete={entering ? onEntered : undefined}
    >
      <SpriteFor type={def.type} />
    </motion.div>
  );
}

/* ── Ana sahne ── */
export default function LandingScene() {
  /* Zustand: her değer ayrı selector — obje döndürmekten kaçın (infinite loop) */
  const landingState    = useGameStore((s) => s.landingState);
  const setLandingState = useGameStore((s) => s.setLandingState);
  const setScene        = useGameStore((s) => s.setScene);
  const sendHeart       = useGameStore((s) => s.sendHeart);

  const [popupOpen, setPopupOpen]   = useState(false);
  const [showCloud, setShowCloud]   = useState(false);
  const [portalGlow, setPortalGlow] = useState(false);

  const orbitProgress = useMotionValue(0);
  const orbitCtrlRef  = useRef<ReturnType<typeof animate> | null>(null);
  const enteredRef    = useRef(0);

  const handleHeartSent = () => {
    setPopupOpen(false);
    sendHeart();
    setLandingState('orbit_running');
  };

  /* 3 tur orbit */
  useEffect(() => {
    if (landingState !== 'orbit_running') return;
    orbitProgress.set(0);
    enteredRef.current = 0;
    orbitCtrlRef.current = animate(orbitProgress, 3, {
      duration: 9,
      ease: 'linear',
      onComplete: () => {
        setPortalGlow(true);
        setLandingState('portal_entering');
      },
    });
    return () => { orbitCtrlRef.current?.stop(); };
  }, [landingState]);

  /* Bir karakter portala girince */
  const handleCharEntered = () => {
    enteredRef.current += 1;
    if (enteredRef.current >= CHARS.length) {
      setLandingState('portal_transition');
      setTimeout(() => setShowCloud(true), 180);
    }
  };

  const handleCloudComplete = () => setScene('backyard');

  const isOrbiting  = landingState === 'orbit_running';
  const isEntering  = landingState === 'portal_entering';
  const isAnimating = isOrbiting || isEntering;

  return (
    <div className="landing-scene">
      <StarryBackground />

      <div className="landing-center">
        <div className="planet-stage">
          {/* Yörünge yolu — sadece idle'da görünür */}
          {!isAnimating && <div className="orbit-ellipse" aria-hidden="true" />}

          {/* Karakterler */}
          {isAnimating ? (
            CHARS.map((def, i) => (
              <OrbitCharacter
                key={def.type}
                def={def}
                orbitProgress={orbitProgress}
                entering={isEntering}
                enterDelay={i * 0.65}
                onEntered={handleCharEntered}
              />
            ))
          ) : (
            CHARS.map((def) => {
              const pos = orbitPos(def, 0);
              return (
                <div
                  key={def.type}
                  className="char-orbit"
                  style={{ left: pos.left, top: pos.top }}
                >
                  <SpriteFor type={def.type} />
                </div>
              );
            })
          )}

          {/* Gezegen */}
          <div className={`planet-center${portalGlow ? ' portal-glow-active' : ''}`}>
            <Planet />
          </div>
        </div>
      </div>

      {/* Mesaj alanı — sadece idle / popup açıkken */}
      {(landingState === 'idle' || landingState === 'message_popup_open') && (
        <MessageInput
          onOpen={() => {
            setLandingState('message_popup_open');
            setPopupOpen(true);
          }}
        />
      )}

      <MessagePopup
        open={popupOpen}
        onClose={() => { setPopupOpen(false); setLandingState('idle'); }}
        onHeartSent={handleHeartSent}
      />

      <CloudTransition visible={showCloud} onComplete={handleCloudComplete} />
    </div>
  );
}
