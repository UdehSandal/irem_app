import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import TransitionOverlay from './ui/TransitionOverlay';

const LandingScene = lazy(() => import('./scenes/LandingScene'));
const BackyardScene = lazy(() => import('./scenes/BackyardScene'));
const FrontyardScene = lazy(() => import('./scenes/FrontyardScene'));
const AnalogCabinScene = lazy(() => import('./scenes/AnalogCabinScene'));
const MemoryCabinScene = lazy(() => import('./scenes/MemoryCabinScene'));

function SceneContent() {
  const currentScene = useGameStore((s) => s.currentScene);

  switch (currentScene) {
    case 'landing':
      return <LandingScene />;
    case 'backyard':
      return <BackyardScene />;
    case 'frontyard':
      return <FrontyardScene />;
    case 'analogCabin':
      return <AnalogCabinScene />;
    case 'memoryCabin':
      return <MemoryCabinScene />;
  }
}

export default function SceneManager() {
  const currentScene = useGameStore((s) => s.currentScene);
  const [transitioning, setTransitioning] = useState(false);

  return (
    <div className="scene-manager">
      <TransitionOverlay visible={transitioning} onComplete={() => setTransitioning(false)} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          className="scene-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Suspense fallback={<div className="scene-loading">Yükleniyor...</div>}>
            <SceneContent />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
