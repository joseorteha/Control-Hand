import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GameHeader } from "./GameHeader";
import confetti from "canvas-confetti";

interface WordGameProps {
  onHomeClick: () => void;
  onComplete: (stars: number) => void;
}

const LEVELS = [
  {
    instruction: "¡Encuentra al GATO!",
    target: "Gato",
    targetEmoji: "🐱",
    bg: "from-[#e0f0ff] to-[#f5faff]",
    color: "#4A90E2",
    shadow: "#2d6db5",
    options: [
      { id: "cat", emoji: "🐱", label: "Gato", isCorrect: true },
      { id: "cow", emoji: "🐮", label: "Vaca", isCorrect: false },
      { id: "dog", emoji: "🐶", label: "Perro", isCorrect: false },
      { id: "sheep", emoji: "🐑", label: "Oveja", isCorrect: false },
    ],
  },
  {
    instruction: "¡Encuentra al ELEFANTE!",
    target: "Elefante",
    targetEmoji: "🐘",
    bg: "from-[#e8f5e9] to-[#f5fff7]",
    color: "#6BCF7F",
    shadow: "#3a9e50",
    options: [
      { id: "elephant", emoji: "🐘", label: "Elefante", isCorrect: true },
      { id: "lion", emoji: "🦁", label: "León", isCorrect: false },
      { id: "giraffe", emoji: "🦒", label: "Jirafa", isCorrect: false },
      { id: "tiger", emoji: "🐅", label: "Tigre", isCorrect: false },
    ],
  },
  {
    instruction: "¡Encuentra a la MARIPOSA!",
    target: "Mariposa",
    targetEmoji: "🦋",
    bg: "from-[#fff3e0] to-[#fffaf5]",
    color: "#FF8A3D",
    shadow: "#c45a10",
    options: [
      { id: "butterfly", emoji: "🦋", label: "Mariposa", isCorrect: true },
      { id: "bee", emoji: "🐝", label: "Abeja", isCorrect: false },
      { id: "bug", emoji: "🐛", label: "Oruga", isCorrect: false },
      { id: "ladybug", emoji: "🐞", label: "Catarina", isCorrect: false },
    ],
  },
  {
    instruction: "¡Encuentra a la RANA!",
    target: "Rana",
    targetEmoji: "🐸",
    bg: "from-[#fce4ec] to-[#fff5f8]",
    color: "#FF6B9D",
    shadow: "#c23068",
    options: [
      { id: "frog", emoji: "🐸", label: "Rana", isCorrect: true },
      { id: "croc", emoji: "🐊", label: "Cocodrilo", isCorrect: false },
      { id: "turtle", emoji: "🐢", label: "Tortuga", isCorrect: false },
      { id: "lizard", emoji: "🦎", label: "Iguana", isCorrect: false },
    ],
  },
  {
    instruction: "¡Encuentra al DELFÍN!",
    target: "Delfín",
    targetEmoji: "🐬",
    bg: "from-[#ede7f6] to-[#faf5ff]",
    color: "#9B59B6",
    shadow: "#6c3483",
    options: [
      { id: "dolphin", emoji: "🐬", label: "Delfín", isCorrect: true },
      { id: "whale", emoji: "🐳", label: "Ballena", isCorrect: false },
      { id: "shark", emoji: "🦈", label: "Tiburón", isCorrect: false },
      { id: "octopus", emoji: "🐙", label: "Pulpo", isCorrect: false },
    ],
  },
];

export function WordGame({ onHomeClick, onComplete }: WordGameProps) {
  const [soundOn, setSoundOn] = useState(true);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [focusedCardIndex, setFocusedCardIndex] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState(0);
  const [wrongId, setWrongId] = useState<string | null>(null);

  const level = LEVELS[currentLevel];

  const handleCardClick = (card: (typeof level.options)[0]) => {
    if (showSuccess || selectedCard) return;

    if (card.isCorrect) {
      setSelectedCard(card.id);
      setShowSuccess(true);
      confetti({
        particleCount: 160,
        spread: 90,
        origin: { y: 0.5 },
        colors: [level.color, "#FFD93D", "#FF6B9D"],
      });
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel((prev) => prev + 1);
          setSelectedCard(null);
          setFocusedCardIndex(0);
          setShowSuccess(false);
        } else {
          const stars = errors === 0 ? 3 : errors <= 3 ? 2 : 1;
          onComplete(stars);
        }
      }, 1800);
    } else {
      setErrors((e) => e + 1);
      setWrongId(card.id);
      setSelectedCard(card.id);
      setTimeout(() => {
        setSelectedCard(null);
        setWrongId(null);
      }, 700);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(event.key)) {
        return;
      }

      event.preventDefault();

      if (event.key === "Enter" || event.key === " ") {
        handleCardClick(level.options[focusedCardIndex]);
        return;
      }

      const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      setFocusedCardIndex((currentIndex) => (currentIndex + step + level.options.length) % level.options.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusedCardIndex, handleCardClick, level.options]);

  return (
    <div className={`w-[1024px] h-[768px] bg-gradient-to-br ${level.bg} relative overflow-hidden`}>
      <GameHeader
        onHomeClick={onHomeClick}
        soundOn={soundOn}
        onSoundToggle={() => setSoundOn(!soundOn)}
        currentLevel={currentLevel + 1}
        totalLevels={LEVELS.length}
        title="🐾 Adivina el Animal"
        gameColor={level.color}
      />

      {/* Mascot + Instruction speech bubble */}
      <div className="flex items-center justify-center gap-4 px-8 mt-2">
        <motion.span
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[80px]"
        >
          🐰
        </motion.span>

        {/* Speech bubble */}
        <motion.div
          key={currentLevel}
          initial={{ scale: 0.7, opacity: 0, x: -20 }}
          animate={{ scale: 1, opacity: 1, x: 0 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="relative flex items-center px-6 py-3 rounded-3xl shadow-lg"
          style={{ backgroundColor: level.color, border: "4px solid white" }}
        >
          {/* Bubble tail */}
          <div
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-0 h-0"
            style={{
              borderTop: "16px solid transparent",
              borderBottom: "16px solid transparent",
              borderRight: `24px solid ${level.color}`,
            }}
          />
          <span className="text-white text-[26px]" style={{ fontWeight: 700, textShadow: "1px 2px 0 rgba(0,0,0,0.2)" }}>
            {level.instruction}
          </span>
          <motion.span
            animate={{ rotate: [0, 20, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="ml-2 text-[32px]"
          >
            {level.targetEmoji}
          </motion.span>
        </motion.div>
      </div>

      {/* Horizontal hint strip showing target */}
      <div className="flex items-center justify-center mt-3">
        <motion.div
          key={`hint-${currentLevel}`}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 px-6 py-2 rounded-2xl"
          style={{ backgroundColor: level.color + "22", border: `2px solid ${level.color}` }}
        >
          <span className="text-[22px]" style={{ color: level.shadow, fontWeight: 600 }}>
            Busca:
          </span>
          <span className="text-[32px]">{level.targetEmoji}</span>
          <span
            className="text-[28px]"
            style={{ color: level.color, fontWeight: 700, textShadow: `1px 1px 0 ${level.shadow}` }}
          >
            {level.target}
          </span>
        </motion.div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-5 w-[720px] mx-auto mt-5">
        {level.options.map((card) => {
          const cardIndex = level.options.findIndex((currentCard) => currentCard.id === card.id);
          const isSelected = selectedCard === card.id;
          const isCorrectShown = card.isCorrect && showSuccess;
          const isWrong = wrongId === card.id;
          const shouldFade = showSuccess && !card.isCorrect;
          const isFocused = focusedCardIndex === cardIndex;

          return (
            <motion.button
              key={`${currentLevel}-${card.id}`}
              onClick={() => handleCardClick(card)}
              whileHover={shouldFade || showSuccess ? {} : { scale: 1.05, y: -4 }}
              whileTap={shouldFade || showSuccess ? {} : { scale: 0.97 }}
              animate={{
                scale: isCorrectShown ? 1.08 : isFocused ? 1.04 : 1,
                opacity: shouldFade ? 0.3 : 1,
                x: isWrong ? [-8, 8, -8, 8, 0] : 0,
              }}
              transition={{ duration: 0.3 }}
              className="w-full h-[180px] bg-white rounded-[24px] shadow-lg flex items-center gap-5 px-6 relative overflow-hidden"
              style={{
                border: `4px solid ${isCorrectShown ? "#FFD93D" : isWrong ? "#FF6B6B" : isFocused ? "#ffffff" : level.color}`,
                boxShadow: isCorrectShown
                  ? `0 6px 0 #d4a800, 0 12px 30px rgba(0,0,0,0.15)`
                  : `0 6px 0 ${level.shadow}80, 0 8px 20px rgba(0,0,0,0.1)`,
              }}
            >
              {/* Card shine */}
              <div className="absolute top-0 left-0 w-full h-1/3 bg-white/30 rounded-t-[20px]" />

              <span className="text-[90px] select-none">{card.emoji}</span>
              <span
                className="text-[28px]"
                style={{ color: level.shadow, fontWeight: 700 }}
              >
                {card.label}
              </span>

              {/* Correct overlay */}
              <AnimatePresence>
                {isCorrectShown && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="absolute top-2 right-2 text-[40px]"
                  >
                    ✅
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Wrong overlay */}
              <AnimatePresence>
                {isWrong && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-2 right-2 text-[40px]"
                  >
                    ❌
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Success message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ scale: 0, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring" }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 px-8 py-3 rounded-3xl flex items-center gap-3 shadow-2xl z-50"
            style={{ backgroundColor: level.color, border: "4px solid white" }}
          >
            <span className="text-[36px]">🎊</span>
            <span className="text-white text-[26px]" style={{ fontWeight: 700 }}>
              {currentLevel < LEVELS.length - 1 ? `¡Correcto! ¡Es el ${level.target}! → ¡Siguiente!` : "¡Completaste todos los niveles!"}
            </span>
            <span className="text-[36px]">⭐</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
