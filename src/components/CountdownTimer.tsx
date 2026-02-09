import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeUnit {
  value: number;
  label: string;
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeUnit[]>([
    { value: 0, label: "Days" },
    { value: 0, label: "Hours" },
    { value: 0, label: "Minutes" },
    { value: 0, label: "Seconds" },
  ]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        
        setTimeLeft([
          { value: days, label: "Days" },
          { value: hours, label: "Hours" },
          { value: minutes, label: "Minutes" },
          { value: seconds, label: "Seconds" },
        ]);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="relative">
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: "linear-gradient(135deg, hsl(195 100% 45% / 0.2), hsl(40 92% 48% / 0.2))",
          filter: "blur(40px)",
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
          scale: [1, 1.02, 1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      <div className="relative bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-10 border border-white/10">
        <div className="text-center mb-8">
          <h3 className="font-heading font-bold text-2xl text-white mb-2">
            SESSION STARTS IN
          </h3>
          <p className="font-body text-steel-gray/70 text-sm">
            Don't miss the early bird pricing!
          </p>
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          {timeLeft.map((unit, index) => (
            <motion.div
              key={unit.label}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Flip card container */}
              <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-racing-black to-dark-gray border border-white/10 overflow-hidden shadow-xl">
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 4, ease: "linear" }}
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                    width: "50%",
                  }}
                />
                
                {/* Number */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    key={unit.value}
                    className="font-stat text-4xl md:text-5xl lg:text-6xl text-white"
                    initial={{ rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {unit.value.toString().padStart(2, "0")}
                  </motion.span>
                </div>
                
                {/* Center divider */}
                <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10" />
              </div>
              
              {/* Label */}
              <div className="mt-3 text-center">
                <span className="font-body text-xs uppercase tracking-wider text-steel-gray/70">
                  {unit.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Pulsing indicator */}
        <motion.div
          className="mt-8 flex items-center justify-center gap-2"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="w-2 h-2 rounded-full bg-electric-cyan" />
          <span className="font-body text-sm text-electric-cyan">Live countdown</span>
        </motion.div>
      </div>
    </div>
  );
};

export default CountdownTimer;
