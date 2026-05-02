import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface MainMenuProps {
  onSelectGame: (game: 'train' | 'words' | 'questions') => void;
}

const games = [
  {
    id: 'train' as const,
    emoji: '🚂',
    label: 'Tren de Vocales',
    sublabel: 'A · E · I · O · U',
    bg: 'from-[#FF6B9D] to-[#FF8A3D]',
    border: '#d4362a',
    shadow: '#c44a1a',
    stars: '⭐⭐⭐',
    tag: '¡Arrastra!',
    tagBg: '#FFD93D',
    tagText: '#a06000',
  },
  {
    id: 'words' as const,
    emoji: '🐾',
    label: '¡Adivina el Animal!',
    sublabel: 'Encuentra al correcto',
    bg: 'from-[#4A90E2] to-[#6BCF7F]',
    border: '#2d6db5',
    shadow: '#2d6db5',
    stars: '⭐⭐⭐',
    tag: '¡Tócalo!',
    tagBg: '#6BCF7F',
    tagText: '#1a6b2e',
  },
  {
    id: 'questions' as const,
    emoji: '🤔',
    label: '¿Quién lo sabe?',
    sublabel: 'Preguntas divertidas',
    bg: 'from-[#FFD93D] to-[#FF8A3D]',
    border: '#d4701e',
    shadow: '#a05510',
    stars: '⭐⭐⭐',
    tag: '¡Piensa!',
    tagBg: '#FF8A3D',
    tagText: '#7a2e00',
  },
];

export function MainMenu({ onSelectGame }: MainMenuProps) {
  const [selectedGameIndex, setSelectedGameIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(event.key)) {
        return;
      }

      event.preventDefault();

      if (event.key === "Enter" || event.key === " ") {
        onSelectGame(games[selectedGameIndex].id);
        return;
      }

      const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      setSelectedGameIndex((currentIndex) => (currentIndex + step + games.length) % games.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSelectGame, selectedGameIndex]);

  return (
    <div className="w-[1024px] h-[768px] relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1a1a5e 0%, #0d3b7a 40%, #1a5c3a 100%)' }}
    >
      {/* Sky background stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white opacity-60"
          style={{
            left: `${(i * 47) % 100}%`,
            top: `${(i * 31) % 50}%`,
            fontSize: `${8 + (i % 5) * 4}px`,
          }}
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [1, 1.3, 1] }}
          transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.3 }}
        >
          ✦
        </motion.div>
      ))}

      {/* Floating clouds */}
      <motion.div
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-10 left-[80px] opacity-20 text-[80px]"
      >
        ☁️
      </motion.div>
      <motion.div
        animate={{ x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute top-16 right-[120px] opacity-20 text-[60px]"
      >
        ☁️
      </motion.div>

      {/* Title area */}
      <div className="flex flex-col items-center pt-8 gap-2">
        {/* App logo / title */}
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <motion.span
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-[64px]"
          >
            🦉
          </motion.span>
          <div className="flex flex-col">
            <span
              className="text-white text-[52px] leading-none drop-shadow-lg"
              style={{ fontWeight: 700, textShadow: '3px 3px 0 #FF8A3D, 6px 6px 0 rgba(0,0,0,0.2)' }}
            >
              ¡Aprende
            </span>
            <span
              className="text-[#FFD93D] text-[52px] leading-none drop-shadow-lg"
              style={{ fontWeight: 700, textShadow: '3px 3px 0 #FF6B9D, 6px 6px 0 rgba(0,0,0,0.2)' }}
            >
              y Juega! 🌟
            </span>
          </div>
          <motion.span
            animate={{ rotate: [8, -8, 8] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="text-[64px]"
          >
            📚
          </motion.span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/80 text-[22px]"
          style={{ fontWeight: 500 }}
        >
          ¡Elige tu aventura y aprende jugando! 🎮
        </motion.p>
      </div>

      {/* Game buttons */}
      <div className="flex items-end justify-center gap-8 mt-6 px-8">
        {games.map((game, i) => (
          <motion.button
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            initial={{ y: 100, opacity: 0 }}
            animate={selectedGameIndex === i ? { y: -12, opacity: 1, scale: 1.06 } : { y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.7, delay: i * 0.15 + 0.3 }}
            whileHover={{ y: -12, scale: 1.04 }}
            whileTap={{ scale: 0.96, y: 0 }}
            className={`w-[290px] h-[340px] rounded-[28px] flex flex-col items-center justify-between py-6 px-4 shadow-2xl relative overflow-hidden cursor-pointer ${selectedGameIndex === i ? "ring-4 ring-white ring-offset-4 ring-offset-transparent" : ""}`}
            style={{
              background: `linear-gradient(160deg, ${game.bg.replace('from-', '').replace(' to-', ', ')})`,
              border: `4px solid rgba(255,255,255,0.3)`,
              boxShadow: `0 8px 0 ${game.shadow}, 0 12px 30px rgba(0,0,0,0.4)`,
            }}
          >
            {/* Shine effect */}
            <div className="absolute top-0 left-0 w-full h-1/3 bg-white/10 rounded-t-[24px]" />

            {/* Tag */}
            <div
              className="absolute top-3 right-3 px-3 py-1 rounded-full text-[14px]"
              style={{ backgroundColor: game.tagBg, color: game.tagText, fontWeight: 700 }}
            >
              {game.tag}
            </div>

            {/* Emoji */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.5 }}
              className="text-[110px] mt-2"
            >
              {game.emoji}
            </motion.div>

            {/* Labels */}
            <div className="flex flex-col items-center gap-1">
              <span
                className="text-white text-[22px] leading-tight text-center"
                style={{ fontWeight: 700, textShadow: '1px 2px 0 rgba(0,0,0,0.3)' }}
              >
                {game.label}
              </span>
              <span className="text-white/80 text-[16px]" style={{ fontWeight: 500 }}>
                {game.sublabel}
              </span>
              <div className="mt-1 text-[20px] tracking-wider">{game.stars}</div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Bottom grass decoration */}
      <div className="absolute bottom-0 left-0 w-full h-[60px] flex items-end">
        <div className="w-full h-[40px] bg-[#2d8a4e] rounded-t-[50%] opacity-50" />
      </div>

      {/* Floating items */}
      <motion.span
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-20 left-16 text-[50px]"
      >
        🌈
      </motion.span>
      <motion.span
        animate={{ y: [0, -10, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-24 right-16 text-[40px]"
      >
        🎈
      </motion.span>
    </div>
  );
}
