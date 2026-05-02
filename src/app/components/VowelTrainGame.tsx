import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { GameHeader } from "./GameHeader";
import confetti from "canvas-confetti";

interface VowelTrainGameProps {
  onHomeClick: () => void;
  onComplete: (stars: number) => void;
}

const LEVELS = [
  {
    vowel: "A",
    color: "#FF6B9D",
    shadow: "#c23068",
    bg: "from-[#ffe0ed] to-[#fff5fb]",
    emoji: "🍎",
    items: [
      { id: "avion", emoji: "✈️", label: "Avión", isCorrect: true },
      { id: "gato", emoji: "🐱", label: "Gato", isCorrect: false },
      { id: "pez", emoji: "🐟", label: "Pez", isCorrect: false },
    ],
  },
  {
    vowel: "E",
    color: "#4A90E2",
    shadow: "#2d6db5",
    bg: "from-[#ddeeff] to-[#f5faff]",
    emoji: "⭐",
    items: [
      { id: "elefante", emoji: "🐘", label: "Elefante", isCorrect: true },
      { id: "manzana", emoji: "🍎", label: "Manzana", isCorrect: false },
      { id: "oso", emoji: "🐻", label: "Oso", isCorrect: false },
    ],
  },
  {
    vowel: "I",
    color: "#6BCF7F",
    shadow: "#3a9e50",
    bg: "from-[#e0f8e6] to-[#f5fff7]",
    emoji: "🦎",
    items: [
      { id: "iguana", emoji: "🦎", label: "Iguana", isCorrect: true },
      { id: "perro", emoji: "🐶", label: "Perro", isCorrect: false },
      { id: "vaca", emoji: "🐮", label: "Vaca", isCorrect: false },
    ],
  },
  {
    vowel: "O",
    color: "#FF8A3D",
    shadow: "#c45a10",
    bg: "from-[#ffe8d5] to-[#fff8f3]",
    emoji: "🐻",
    items: [
      { id: "oso", emoji: "🐻", label: "Oso", isCorrect: true },
      { id: "gato2", emoji: "🐱", label: "Gato", isCorrect: false },
      { id: "mariposa", emoji: "🦋", label: "Mariposa", isCorrect: false },
    ],
  },
  {
    vowel: "U",
    color: "#9B59B6",
    shadow: "#6c3483",
    bg: "from-[#f0e0ff] to-[#fbf5ff]",
    emoji: "🍇",
    items: [
      { id: "uva", emoji: "🍇", label: "Uva", isCorrect: true },
      { id: "pez2", emoji: "🐟", label: "Pez", isCorrect: false },
      { id: "perro2", emoji: "🐶", label: "Perro", isCorrect: false },
    ],
  },
];

interface DraggableItemProps {
  id: string;
  emoji: string;
  label: string;
  color: string;
  isCorrect: boolean;
  disabled: boolean;
  focused: boolean;
}

function DraggableItem({ id, emoji, label, color, isCorrect, disabled, focused }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: "item",
      item: { id, isCorrect },
      canDrag: !disabled,
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [disabled]
  );

  return (
    <motion.div
      ref={(node) => { drag(node); }}
      whileHover={disabled ? {} : { scale: 1.08, y: -6 }}
      animate={{ opacity: isDragging ? 0.4 : disabled ? 0.4 : 1 }}
      className={`flex flex-col items-center gap-2 cursor-grab active:cursor-grabbing ${focused ? "scale-[1.04]" : ""}`}
      style={{ opacity: disabled ? 0.4 : 1 }}
    >
      <div
        className="w-[140px] h-[130px] rounded-3xl flex items-center justify-center shadow-lg border-b-4"
        style={{
          backgroundColor: "white",
          borderColor: focused ? "#ffffff" : color,
          borderBottomWidth: "5px",
          boxShadow: focused ? `0 0 0 4px ${color}55, 0 10px 24px rgba(0,0,0,0.18)` : undefined,
        }}
      >
        <span className="text-[80px] select-none">{emoji}</span>
      </div>
      <span
        className="text-[18px] px-3 py-1 rounded-full text-white"
        style={{ backgroundColor: color, fontWeight: 700 }}
      >
        {label}
      </span>
    </motion.div>
  );
}

function DropZone({
  onDrop,
  hasItem,
  droppedEmoji,
  color,
}: {
  onDrop: (item: any) => void;
  hasItem: boolean;
  droppedEmoji?: string;
  color: string;
}) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "item",
    drop: (item) => onDrop(item),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <motion.div
      ref={(node) => { drop(node); }}
      animate={isOver ? { scale: 1.05 } : { scale: 1 }}
      className="w-[160px] h-[130px] rounded-3xl flex flex-col items-center justify-center relative"
      style={{
        backgroundColor: isOver ? `${color}33` : "rgba(255,255,255,0.6)",
        border: `4px dashed ${isOver ? color : "#ccc"}`,
        transition: "all 0.2s",
      }}
    >
      {hasItem ? (
        <motion.span
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="text-[80px]"
        >
          {droppedEmoji}
        </motion.span>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <span className="text-[40px] opacity-30">❓</span>
          <span className="text-gray-400 text-[14px]" style={{ fontWeight: 600 }}>
            ¡Aquí!
          </span>
        </div>
      )}
    </motion.div>
  );
}

function VowelTrainGameContent({ onHomeClick, onComplete }: VowelTrainGameProps) {
  const [soundOn, setSoundOn] = useState(true);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [droppedItem, setDroppedItem] = useState<string | null>(null);
  const [focusedItemIndex, setFocusedItemIndex] = useState(0);
  const [errors, setErrors] = useState(0);
  const [errorItem, setErrorItem] = useState<string | null>(null);

  const level = LEVELS[currentLevel];

  const handleDrop = (item: any) => {
    if (droppedItem) return;

    if (item.isCorrect) {
      setDroppedItem(item.id);
      setShowSuccess(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: [level.color, "#FFD93D", "#FF6B9D", "#6BCF7F"],
      });

      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel((prev) => prev + 1);
          setDroppedItem(null);
          setFocusedItemIndex(0);
          setShowSuccess(false);
          setShowError(false);
        } else {
          const stars = errors === 0 ? 3 : errors <= 3 ? 2 : 1;
          onComplete(stars);
        }
      }, 1800);
    } else {
      setErrors((e) => e + 1);
      setErrorItem(item.id);
      setShowError(true);
      setTimeout(() => {
        setShowError(false);
        setErrorItem(null);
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
        handleDrop(level.items[focusedItemIndex]);
        return;
      }

      const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      setFocusedItemIndex((currentIndex) => (currentIndex + step + level.items.length) % level.items.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusedItemIndex, handleDrop, level.items]);

  const droppedEmoji = droppedItem
    ? level.items.find((i) => i.id === droppedItem)?.emoji
    : undefined;

  return (
    <div
      className={`w-[1024px] h-[768px] relative overflow-hidden bg-gradient-to-br ${level.bg}`}
      style={{ transition: "background 0.5s" }}
    >
      {/* Decorative dots */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-10"
          style={{
            width: `${40 + i * 20}px`,
            height: `${40 + i * 20}px`,
            backgroundColor: level.color,
            left: `${i * 160 + 20}px`,
            top: `${(i % 2) * 120 + 600}px`,
          }}
        />
      ))}

      <GameHeader
        onHomeClick={onHomeClick}
        soundOn={soundOn}
        onSoundToggle={() => setSoundOn(!soundOn)}
        currentLevel={currentLevel + 1}
        totalLevels={LEVELS.length}
        title="🚂 Tren de Vocales"
        gameColor={level.color}
      />

      {/* Instruction banner */}
      <div className="flex items-center justify-center px-8 mt-1">
        <motion.div
          key={currentLevel}
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-3 px-6 py-3 rounded-2xl shadow-md"
          style={{ backgroundColor: level.color + "22", border: `3px solid ${level.color}` }}
        >
          <motion.span
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[36px]"
          >
            🦉
          </motion.span>
          <span
            className="text-[20px]"
            style={{ color: level.shadow, fontWeight: 700 }}
          >
            ¡Arrastra el dibujo que empieza con la vocal{" "}
            <span
              className="text-[28px]"
              style={{ color: level.color }}
            >
              {level.vowel}
            </span>
            !
          </span>
        </motion.div>
      </div>

      {/* Train visual */}
      <div className="flex items-center justify-center mt-4">
        <div className="flex items-end gap-0 relative">
          {/* Locomotive */}
          <motion.div
            animate={showSuccess ? { x: [0, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.3, repeat: showSuccess ? 3 : 0 }}
            className="w-[130px] h-[150px] rounded-3xl flex items-center justify-center shadow-xl relative z-10"
            style={{ backgroundColor: level.color, border: `4px solid white`, boxShadow: `0 6px 0 ${level.shadow}` }}
          >
            <span className="text-[80px]">🚂</span>
            {/* Steam */}
            <AnimatePresence>
              {showSuccess && (
                <>
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 0, x: -10 + i * 10 }}
                      animate={{ opacity: [0, 1, 0], y: -60, x: -20 + i * 15 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, delay: i * 0.2, repeat: 2 }}
                      className="absolute -top-4 text-3xl"
                    >
                      💨
                    </motion.span>
                  ))}
                </>
              )}
            </AnimatePresence>
            {/* Wheels */}
            <div className="absolute -bottom-3 left-4 flex gap-4">
              <motion.div
                animate={{ rotate: showSuccess ? 360 : 0 }}
                transition={{ duration: 0.5, repeat: showSuccess ? Infinity : 0 }}
                className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-400"
              />
              <motion.div
                animate={{ rotate: showSuccess ? 360 : 0 }}
                transition={{ duration: 0.5, repeat: showSuccess ? Infinity : 0, delay: 0.1 }}
                className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-400"
              />
            </div>
          </motion.div>

          {/* Connector */}
          <div className="w-6 h-4 bg-gray-600 rounded-sm mb-5 z-0" />

          {/* Vowel wagon */}
          <div
            className="w-[180px] h-[150px] rounded-3xl flex items-center justify-center shadow-xl relative"
            style={{ backgroundColor: "white", border: `4px solid ${level.color}`, boxShadow: `0 6px 0 ${level.color}` }}
          >
            <motion.span
              key={`${level.vowel}-label`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="text-[100px]"
              style={{ color: level.color, fontWeight: 700, textShadow: `3px 3px 0 ${level.shadow}` }}
            >
              {level.vowel}
            </motion.span>
            {/* Wheels */}
            <div className="absolute -bottom-3 left-4 flex gap-8">
              <div className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-400" />
              <div className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-400" />
            </div>
          </div>

          {/* Connector */}
          <div className="w-6 h-4 bg-gray-600 rounded-sm mb-5" />

          {/* Drop wagon */}
          <div
            className="w-[190px] h-[150px] rounded-3xl flex items-center justify-center shadow-xl relative"
            style={{
              backgroundColor: "#f8f8f8",
              border: `4px solid ${level.color}`,
              boxShadow: `0 6px 0 ${level.color}80`,
            }}
          >
            <DropZone
              onDrop={handleDrop}
              hasItem={!!droppedItem}
              droppedEmoji={droppedEmoji}
              color={level.color}
            />
            {/* Wheels */}
            <div className="absolute -bottom-3 left-4 flex gap-8">
              <div className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-400" />
              <div className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Rails */}
      <div className="flex justify-center mt-5">
        <div className="w-[620px] relative">
          <div className="h-3 bg-gray-700 rounded-full" />
          <div className="flex gap-3 mt-1">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="flex-1 h-4 bg-gray-600 rounded" />
            ))}
          </div>
          <div className="h-3 bg-gray-700 rounded-full mt-1" />
        </div>
      </div>

      {/* Draggable items */}
      <div className="flex items-start justify-center gap-12 mt-8">
        {level.items.map((item) => {
          const itemIndex = level.items.findIndex((currentItem) => currentItem.id === item.id);
          const isErrorItem = errorItem === item.id;
          const isFocused = focusedItemIndex === itemIndex;
          return (
            <motion.div
              key={`${currentLevel}-${item.id}`}
              animate={isErrorItem ? { x: [-8, 8, -8, 8, 0], rotate: [-5, 5, -5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <DraggableItem
                {...item}
                color={level.color}
                disabled={!!droppedItem}
                focused={isFocused}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Error feedback */}
      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl px-8 py-4 shadow-2xl flex items-center gap-3 z-50"
            style={{ border: `4px solid #FF6B6B` }}
          >
            <span className="text-[48px]">😅</span>
            <span className="text-[28px] text-red-400" style={{ fontWeight: 700 }}>
              ¡Inténtalo de nuevo!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success feedback */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 px-10 py-4 rounded-3xl shadow-2xl flex items-center gap-3 z-50"
            style={{ backgroundColor: level.color, border: "4px solid white" }}
          >
            <span className="text-[40px]">🎉</span>
            <span className="text-white text-[30px]" style={{ fontWeight: 700, textShadow: "1px 2px 0 rgba(0,0,0,0.2)" }}>
              {currentLevel < LEVELS.length - 1 ? "¡Muy bien! ¡Siguiente vocal! →" : "¡Excelente! ¡Terminaste!"}
            </span>
            <span className="text-[40px]">⭐</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function VowelTrainGame(props: VowelTrainGameProps) {
  return (
    <DndProvider backend={HTML5Backend}>
      <VowelTrainGameContent {...props} />
    </DndProvider>
  );
}
