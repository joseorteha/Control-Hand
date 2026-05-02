import { motion } from "motion/react";
import { Home, Volume2, VolumeX } from "lucide-react";

interface GameHeaderProps {
  onHomeClick: () => void;
  soundOn: boolean;
  onSoundToggle: () => void;
  currentLevel: number;
  totalLevels: number;
  title?: string;
  gameColor?: string;
}

export function GameHeader({
  onHomeClick,
  soundOn,
  onSoundToggle,
  currentLevel,
  totalLevels,
  title,
  gameColor = "#4A90E2",
}: GameHeaderProps) {
  return (
    <header className="h-[80px] flex items-center justify-between px-6 relative">
      {/* Home button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: -5 }}
        whileTap={{ scale: 0.92 }}
        onClick={onHomeClick}
        className="w-[64px] h-[64px] bg-[#FF8A3D] rounded-2xl flex items-center justify-center shadow-lg border-b-4 border-[#d4701e]"
      >
        <Home className="w-9 h-9 text-white" strokeWidth={2.5} />
      </motion.button>

      {/* Center: title + progress */}
      <div className="flex flex-col items-center gap-1">
        {title && (
          <span
            className="text-white text-[22px] drop-shadow-md"
            style={{ fontWeight: 700, textShadow: `2px 2px 0px ${gameColor}` }}
          >
            {title}
          </span>
        )}
        <div className="flex gap-2 items-center">
          {Array.from({ length: totalLevels }).map((_, index) => (
            <motion.div
              key={index}
              animate={index === currentLevel - 1 ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.5, repeat: index === currentLevel - 1 ? Infinity : 0, repeatDelay: 1 }}
            >
              <div
                className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  index < currentLevel
                    ? "border-[#FFD93D] shadow-md"
                    : "border-white/30"
                }`}
                style={{ backgroundColor: index < currentLevel ? "#FFD93D" : "transparent" }}
              >
                {index < currentLevel && (
                  <span className="text-sm">⭐</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sound button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.92 }}
        onClick={onSoundToggle}
        className={`w-[64px] h-[64px] rounded-2xl flex items-center justify-center shadow-lg border-b-4 ${
          soundOn
            ? "bg-[#4A90E2] border-[#2d6db5]"
            : "bg-gray-400 border-gray-600"
        }`}
      >
        {soundOn ? (
          <Volume2 className="w-9 h-9 text-white" strokeWidth={2.5} />
        ) : (
          <VolumeX className="w-9 h-9 text-white" strokeWidth={2.5} />
        )}
      </motion.button>
    </header>
  );
}
