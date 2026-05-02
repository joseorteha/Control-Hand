import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GameHeader } from "./GameHeader";
import confetti from "canvas-confetti";

interface QuestionGameProps {
  onHomeClick: () => void;
  onComplete: (stars: number) => void;
}

const QUESTIONS = [
  {
    instruction: "¿Dónde vive el pez?",
    subject: "🐠",
    subjectLabel: "El pez",
    hint: "Piensa... ¿dónde nadan los peces?",
    bg: "from-[#e0f4ff] to-[#f0fbff]",
    color: "#4A90E2",
    shadow: "#2d6db5",
    options: [
      { id: "water", emoji: "🌊", label: "En el agua", bg: "#4A90E2", textColor: "white", isCorrect: true },
      { id: "tree", emoji: "🌳", label: "En un árbol", bg: "#6BCF7F", textColor: "white", isCorrect: false },
      { id: "house", emoji: "🏠", label: "En una casa", bg: "#FF8A3D", textColor: "white", isCorrect: false },
    ],
  },
  {
    instruction: "¿Qué come la vaca?",
    subject: "🐮",
    subjectLabel: "La vaca",
    hint: "Las vacas comen algo verde que hay en el campo...",
    bg: "from-[#e8f5e9] to-[#f5fff7]",
    color: "#6BCF7F",
    shadow: "#3a9e50",
    options: [
      { id: "grass", emoji: "🌿", label: "Pasto verde", bg: "#6BCF7F", textColor: "white", isCorrect: true },
      { id: "pizza", emoji: "🍕", label: "Pizza", bg: "#FF8A3D", textColor: "white", isCorrect: false },
      { id: "fish", emoji: "🐟", label: "Pececitos", bg: "#4A90E2", textColor: "white", isCorrect: false },
    ],
  },
  {
    instruction: "¿Dónde vive el oso polar?",
    subject: "🐻‍❄️",
    subjectLabel: "El oso polar",
    hint: "El oso polar vive en un lugar muy frío...",
    bg: "from-[#e3f2fd] to-[#f8fbff]",
    color: "#4A90E2",
    shadow: "#2d6db5",
    options: [
      { id: "ice", emoji: "❄️", label: "En el hielo", bg: "#4A90E2", textColor: "white", isCorrect: true },
      { id: "desert", emoji: "🌵", label: "En el desierto", bg: "#FFD93D", textColor: "#7a5200", isCorrect: false },
      { id: "jungle", emoji: "🌴", label: "En la selva", bg: "#6BCF7F", textColor: "white", isCorrect: false },
    ],
  },
  {
    instruction: "¿Qué hace el pájaro?",
    subject: "🐦",
    subjectLabel: "El pájaro",
    hint: "Los pájaros tienen alas para...",
    bg: "from-[#ffe8f0] to-[#fff5f8]",
    color: "#FF6B9D",
    shadow: "#c23068",
    options: [
      { id: "fly", emoji: "🕊️", label: "¡Vuela!", bg: "#FF6B9D", textColor: "white", isCorrect: true },
      { id: "swim", emoji: "🏊", label: "¡Nada!", bg: "#4A90E2", textColor: "white", isCorrect: false },
      { id: "dig", emoji: "⛏️", label: "¡Excava!", bg: "#FF8A3D", textColor: "white", isCorrect: false },
    ],
  },
  {
    instruction: "¿De qué color es el sol?",
    subject: "☀️",
    subjectLabel: "El sol",
    hint: "Mira el sol cuando brilla en el cielo...",
    bg: "from-[#fffde7] to-[#fffff5]",
    color: "#FFD93D",
    shadow: "#b8860b",
    options: [
      { id: "yellow", emoji: "💛", label: "¡Amarillo!", bg: "#FFD93D", textColor: "#7a5200", isCorrect: true },
      { id: "blue", emoji: "💙", label: "¡Azul!", bg: "#4A90E2", textColor: "white", isCorrect: false },
      { id: "green", emoji: "💚", label: "¡Verde!", bg: "#6BCF7F", textColor: "white", isCorrect: false },
    ],
  },
];

export function QuestionGame({ onHomeClick, onComplete }: QuestionGameProps) {
  const [soundOn, setSoundOn] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [focusedOptionIndex, setFocusedOptionIndex] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showWrong, setShowWrong] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [errors, setErrors] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const q = QUESTIONS[currentQuestion];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(event.key)) {
        return;
      }

      event.preventDefault();

      if (event.key === "Enter" || event.key === " ") {
        handleOptionClick(q.options[focusedOptionIndex]);
        return;
      }

      const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      setFocusedOptionIndex((currentIndex) => (currentIndex + step + q.options.length) % q.options.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusedOptionIndex, handleOptionClick, q.options]);

  const handleOptionClick = (option: (typeof q.options)[0]) => {
    if (showSuccess || selectedOption) return;

    if (option.isCorrect) {
      setSelectedOption(option.id);
      setShowSuccess(true);
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: [q.color, "#FFD93D", "#FF6B9D", "#6BCF7F"],
      });
      setTimeout(() => {
        if (currentQuestion < QUESTIONS.length - 1) {
          setCurrentQuestion((prev) => prev + 1);
          setSelectedOption(null);
          setFocusedOptionIndex(0);
          setShowSuccess(false);
          setShowWrong(false);
          setWrongId(null);
          setShowHint(false);
        } else {
          const stars = errors === 0 ? 3 : errors <= 3 ? 2 : 1;
          onComplete(stars);
        }
      }, 2000);
    } else {
      setErrors((e) => e + 1);
      setWrongId(option.id);
      setSelectedOption(option.id);
      setShowWrong(true);
      setShowHint(true);
      setTimeout(() => {
        setSelectedOption(null);
        setWrongId(null);
        setShowWrong(false);
      }, 800);
    }
  };

  return (
    <div
      className={`w-[1024px] h-[768px] bg-gradient-to-br ${q.bg} relative overflow-hidden`}
      style={{ transition: "background 0.5s" }}
    >
      <GameHeader
        onHomeClick={onHomeClick}
        soundOn={soundOn}
        onSoundToggle={() => setSoundOn(!soundOn)}
        currentLevel={currentQuestion + 1}
        totalLevels={QUESTIONS.length}
        title="🤔 ¡Adivina!"
        gameColor={q.color}
      />

      {/* Question section */}
      <div className="flex items-center justify-center mt-4 px-8 gap-6">
        {/* Subject big display */}
        <div className="flex flex-col items-center">
          <motion.div
            key={currentQuestion}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="relative"
          >
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[160px] block"
            >
              {q.subject}
            </motion.span>
          </motion.div>
          <span
            className="text-[20px] mt-0"
            style={{ color: q.shadow, fontWeight: 700 }}
          >
            {q.subjectLabel}
          </span>
        </div>

        {/* Instruction bubble */}
        <div className="flex flex-col gap-3">
          <motion.div
            key={`inst-${currentQuestion}`}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="px-8 py-4 rounded-3xl shadow-lg relative"
            style={{ backgroundColor: q.color, border: "4px solid white" }}
          >
            {/* Bubble tail */}
            <div
              className="absolute -left-5 top-1/2 -translate-y-1/2 w-0 h-0"
              style={{
                borderTop: "18px solid transparent",
                borderBottom: "18px solid transparent",
                borderRight: `24px solid ${q.color}`,
              }}
            />
            <span className="text-white text-[32px]" style={{ fontWeight: 700, textShadow: "1px 2px 0 rgba(0,0,0,0.2)" }}>
              {q.instruction}
            </span>
          </motion.div>

          {/* Hint */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="px-5 py-2 rounded-2xl flex items-center gap-2"
                style={{ backgroundColor: "#FFF9C4", border: "2px solid #FFD93D" }}
              >
                <span className="text-[24px]">💡</span>
                <span className="text-[16px]" style={{ color: "#7a5200", fontWeight: 600 }}>
                  {q.hint}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Options */}
      <div className="flex items-center justify-center gap-8 mt-6 px-10">
        {q.options.map((option) => {
            const optionIndex = q.options.findIndex((currentOption) => currentOption.id === option.id);
          const isCorrectShown = option.isCorrect && showSuccess;
          const isWrong = wrongId === option.id;
          const shouldFade = showSuccess && !option.isCorrect;
            const isFocused = focusedOptionIndex === optionIndex;

          return (
            <motion.button
              key={`${currentQuestion}-${option.id}`}
              onClick={() => handleOptionClick(option)}
              whileHover={shouldFade || showSuccess ? {} : { scale: 1.06, y: -6 }}
              whileTap={shouldFade || showSuccess ? {} : { scale: 0.96 }}
              animate={{
                opacity: shouldFade ? 0.3 : 1,
                  scale: isCorrectShown ? 1.1 : isFocused ? 1.04 : 1,
                x: isWrong ? [-8, 8, -8, 8, 0] : 0,
              }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-3 w-[260px] h-[240px] rounded-[28px] shadow-xl justify-center relative overflow-hidden"
              style={{
                backgroundColor: option.bg,
                  border: `4px solid ${isCorrectShown ? "#FFD93D" : isWrong ? "#FF3333" : isFocused ? "#ffffff" : "white"}`,
                boxShadow: `0 8px 0 rgba(0,0,0,0.2), 0 12px 30px rgba(0,0,0,0.15)`,
              }}
            >
              {/* Shine */}
              <div className="absolute top-0 left-0 w-full h-1/3 bg-white/15 rounded-t-[24px]" />

              <motion.span
                animate={isCorrectShown ? { y: [0, -10, 0], rotate: [0, 10, 0] } : {}}
                transition={{ duration: 0.8, repeat: isCorrectShown ? Infinity : 0 }}
                className="text-[90px]"
              >
                {option.emoji}
              </motion.span>
              <span
                className="text-[22px]"
                style={{ color: option.textColor, fontWeight: 700, textShadow: "1px 1px 0 rgba(0,0,0,0.2)" }}
              >
                {option.label}
              </span>

              {/* Correct badge */}
              <AnimatePresence>
                {isCorrectShown && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-[#FFD93D] flex items-center justify-center shadow-lg"
                    style={{ border: "3px solid white" }}
                  >
                    <span className="text-[24px]">✅</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Wrong badge */}
              <AnimatePresence>
                {isWrong && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute inset-0 bg-red-500/30 rounded-[24px] flex items-center justify-center"
                  >
                    <span className="text-[60px]">❌</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Success banner */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ scale: 0, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 px-10 py-4 rounded-3xl flex items-center gap-3 shadow-2xl z-50"
            style={{ backgroundColor: q.color, border: "4px solid white" }}
          >
            <span className="text-[40px]">🎉</span>
            <span className="text-white text-[28px]" style={{ fontWeight: 700, textShadow: "1px 2px 0 rgba(0,0,0,0.2)" }}>
              {currentQuestion < QUESTIONS.length - 1
                ? "¡Muy bien! ¡Respuesta correcta! ¡Siguiente!"
                : "¡Felicidades! ¡Lo sabías todo!"}
            </span>
            <span className="text-[40px]">🌟</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating decorative elements */}
      <motion.span
        animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-24 right-10 text-[40px] opacity-30"
      >
        ✨
      </motion.span>
      <motion.span
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="absolute top-32 left-10 text-[35px] opacity-25"
      >
        💫
      </motion.span>
    </div>
  );
}
