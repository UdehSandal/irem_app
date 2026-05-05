import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  visible: boolean;
  onComplete?: () => void;
}

export default function CloudTransition({ visible, onComplete }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cloud-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          onAnimationComplete={onComplete}
          aria-hidden="true"
        >
          {/* Bulut şeritleri soldan ve sağdan kapanıyor */}
          <motion.div
            className="cloud-panel cloud-panel--left"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          />
          <motion.div
            className="cloud-panel cloud-panel--right"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
