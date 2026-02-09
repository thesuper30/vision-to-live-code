import { motion } from "framer-motion";

interface SpeedLinesProps {
  className?: string;
  color?: "cyan" | "gold" | "white";
  opacity?: number;
}

const SpeedLines = ({ className = "", color = "cyan", opacity = 0.1 }: SpeedLinesProps) => {
  const colorMap = {
    cyan: "hsl(195 100% 45%)",
    gold: "hsl(40 92% 48%)",
    white: "hsl(0 0% 100%)",
  };

  const lines = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    width: Math.random() * 150 + 50,
    top: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 1.5 + Math.random(),
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="absolute h-px"
          style={{
            width: line.width,
            top: `${line.top}%`,
            right: "100%",
            background: `linear-gradient(90deg, transparent, ${colorMap[color]}, transparent)`,
            opacity: opacity,
            filter: "blur(0.5px)",
          }}
          animate={{
            x: ["0%", "calc(100vw + 100%)"],
          }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default SpeedLines;
