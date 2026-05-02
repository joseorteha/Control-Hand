import { useState } from "react";
import { MainMenu } from "./components/MainMenu";
import { VowelTrainGame } from "./components/VowelTrainGame";
import { WordGame } from "./components/WordGame";
import { QuestionGame } from "./components/QuestionGame";
import { CelebrationScreen } from "./components/CelebrationScreen";

type Screen = 'menu' | 'train' | 'words' | 'questions' | 'celebration';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [starsEarned, setStarsEarned] = useState(0);
  const [lastGame, setLastGame] = useState<'train' | 'words' | 'questions'>('train');

  const handleGameSelect = (game: 'train' | 'words' | 'questions') => {
    setLastGame(game);
    setCurrentScreen(game);
  };

  const handleGameComplete = (stars: number) => {
    setStarsEarned(stars);
    setCurrentScreen('celebration');
  };

  const handleCelebrationContinue = () => {
    setCurrentScreen('menu');
    setStarsEarned(0);
  };

  const handleHomeClick = () => {
    setCurrentScreen('menu');
  };

  return (
    <div className="size-full flex items-center justify-center bg-[#1a1a2e]">
      {currentScreen === 'menu' && (
        <MainMenu onSelectGame={handleGameSelect} />
      )}

      {currentScreen === 'train' && (
        <VowelTrainGame onHomeClick={handleHomeClick} onComplete={handleGameComplete} />
      )}

      {currentScreen === 'words' && (
        <WordGame onHomeClick={handleHomeClick} onComplete={handleGameComplete} />
      )}

      {currentScreen === 'questions' && (
        <QuestionGame onHomeClick={handleHomeClick} onComplete={handleGameComplete} />
      )}

      {currentScreen === 'celebration' && (
        <CelebrationScreen onContinue={handleCelebrationContinue} stars={starsEarned} />
      )}
    </div>
  );
}
