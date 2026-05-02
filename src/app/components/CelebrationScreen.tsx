import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";

interface CelebrationScreenProps {
  onContinue: () => void;
  stars?: number;
}

const MESSAGES = [
  "¡Lo intentaste muy bien! 💪",
  "¡Eres muy inteligente! 🧠",
  "¡Eres una superestrella! 🌟",
];

export function CelebrationScreen({ onContinue, stars = 3 }: CelebrationScreenProps) {
  useEffect(() => {
    const duration = 4000;
    const end = Date.now() + duration;
    const colors = ["#FFD93D", "#FF8A3D", "#FF6B9D", "#4A90E2", "#6BCF7F"];

    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.6 },
        colors,
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  const message = MESSAGES[Math.min(stars - 1, MESSAGES.length - 1)];

  return (
    <div
      className="w-[1024px] h-[768px] relative overflow-hidden flex flex-col items-center justify-center"
      style={{
        background: "linear-gradient(160deg, #1a1a5e 0%, #0d3b7a 40%, #1a5c3a 100%)",
      }}
    >
      {/* Background sparkles */}
      {[...Array(18)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
          }}
          animate={{
            scale: [0, 1.2, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2 + (i % 3),
            delay: i * 0.25,
            repeat: Infinity,
            repeatDelay: Math.random() * 2,
          }}
        >
          <span className="text-[32px]">
            {["⭐", "✨", "💫", "🌟"][i % 4]}
          </span>
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
        className="flex flex-col items-center gap-0"
      >
        {/* Title */}
        <motion.div className="flex flex-col items-center">
          <span
            className="text-white text-[72px] leading-none"
            style={{ fontWeight: 700, textShadow: "4px 4px 0 #FF8A3D, 8px 8px 0 rgba(0,0,0,0.2)" }}
          >
            ¡FELICIDADES!
          </span>
          <span
            className="text-[#FFD93D] text-[38px] leading-tight mt-1"
            style={{ fontWeight: 700, textShadow: "2px 2px 0 #FF6B9D" }}
          >
            {message}
          </span>
        </motion.div>

        {/* Stars earned */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.4 }}
          className="flex items-center gap-4 mt-4"
        >
          {[1, 2, 3].map((s) => (
            <motion.div
              key={s}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.4 + s * 0.15 }}
            >
              <motion.span
                animate={s <= stars ? { rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity, delay: s * 0.3 }}
                className="text-[70px] block"
                style={{ opacity: s <= stars ? 1 : 0.25, filter: s <= stars ? "none" : "grayscale(1)" }}
              >
                ⭐
              </motion.span>
            </motion.div>
          ))}
        </motion.div>

        {/* Score label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="px-6 py-2 rounded-2xl mt-2"
          style={{ backgroundColor: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.3)" }}
        >
          <span className="text-white text-[22px]" style={{ fontWeight: 600 }}>
            {stars === 3 ? "¡Perfecto! ¡Sin errores! 🏆" : stars === 2 ? "¡Muy buen trabajo! 🥈" : "¡Lo lograste! ¡Sigue practicando! 🥉"}
          </span>
        </motion.div>

        {/* Trophy */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8, delay: 0.3 }}
          className="relative mt-2"
        >
          <motion.span
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[160px] block"
          >
            🏆
          </motion.span>
          {/* Sparkles around trophy */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1, 0], rotate: [0, 180, 360] }}
              transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity, repeatDelay: 1 }}
              className="absolute text-[36px]"
              style={{
                left: `${50 + 45 * Math.cos((i * 2 * Math.PI) / 5)}%`,
                top: `${50 + 45 * Math.sin((i * 2 * Math.PI) / 5)}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              ✨
            </motion.div>
          ))}
        </motion.div>

        {/* Mascot */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="flex items-center gap-4 mt-0"
        >
          <motion.span
            animate={{ rotate: [-10, 10, -10] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[64px]"
          >
            🦉
          </motion.span>
          <div
            className="px-5 py-2 rounded-2xl relative"
            style={{ backgroundColor: "#FFD93D", border: "3px solid white" }}
          >
            <div
              className="absolute -left-4 top-1/2 -translate-y-1/2 w-0 h-0"
              style={{
                borderTop: "12px solid transparent",
                borderBottom: "12px solid transparent",
                borderRight: "18px solid #FFD93D",
              }}
            />
            <span className="text-[20px]" style={{ color: "#7a5200", fontWeight: 700 }}>
              ¡Eres increíble! ¡Vuelve a jugar! 🎮
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Continue button */}
      <motion.button
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", duration: 0.8, delay: 0.8 }}
        whileHover={{ scale: 1.08, y: -4 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
        className="mt-4 px-10 h-[72px] rounded-[24px] flex items-center justify-center gap-3 shadow-2xl"
        style={{
          background: "linear-gradient(135deg, #6BCF7F, #4A90E2)",
          border: "4px solid white",
          boxShadow: "0 8px 0 #2d6db5, 0 12px 30px rgba(0,0,0,0.3)",
        }}
      >
        <span className="text-[32px]">🏠</span>
        <span className="text-white text-[26px]" style={{ fontWeight: 700, textShadow: "1px 2px 0 rgba(0,0,0,0.2)" }}>
          ¡Seguir jugando!
        </span>
        <span className="text-[32px]">🎮</span>
      </motion.button>
    </div>
  );
}
