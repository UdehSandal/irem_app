import { AnimatePresence, motion } from 'framer-motion';

interface Props {
  visible: boolean;
  onComplete?: () => void;
}

export default function TransitionOverlay({ visible, onComplete }: Props) {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="transition-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      )}
    </AnimatePresence>
  );
}
