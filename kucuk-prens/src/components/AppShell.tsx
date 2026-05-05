import { useEffect } from 'react';
import SceneManager from './SceneManager';
import QuestPanel from './ui/QuestPanel';
import LetterModal from './ui/LetterModal';
import { useGameStore } from '../store/gameStore';

export default function AppShell() {
  /* Görev tamamlama takibi — bireysel seçicilerle (infinite loop önleme) */
  const memoryCabinVisited = useGameStore((s) => s.quests.memoryCabinVisited);
  const analogCabinVisited = useGameStore((s) => s.quests.analogCabinVisited);
  const flowersQuestDone   = useGameStore((s) => s.quests.flowersQuestDone);
  const heartRecovered     = useGameStore((s) => s.quests.heartRecovered);
  const finalLetterOpened  = useGameStore((s) => s.finalLetterOpened);
  const openFinalLetter    = useGameStore((s) => s.openFinalLetter);

  /* Tüm görevler tamamlanınca mektubu otomatik aç */
  useEffect(() => {
    if (
      memoryCabinVisited &&
      analogCabinVisited &&
      flowersQuestDone   &&
      heartRecovered     &&
      !finalLetterOpened
    ) {
      const t = setTimeout(openFinalLetter, 1400);
      return () => clearTimeout(t);
    }
  }, [
    memoryCabinVisited, analogCabinVisited,
    flowersQuestDone, heartRecovered,
    finalLetterOpened, openFinalLetter,
  ]);

  return (
    <div className="app-shell">
      <SceneManager />
      {/* QuestPanel tüm sahnelerde sabit katmanda yaşar */}
      <QuestPanel />
      {/* Final mektubu — tüm görevler tamamlanınca otomatik açılır */}
      <LetterModal />
    </div>
  );
}
