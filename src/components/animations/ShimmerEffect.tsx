import { motion } from "framer-motion";

interface ShimmerEffectProps {
  className?: string;
}

const ShimmerEffect = ({ className = "" }: ShimmerEffectProps) => {
  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none ${className}`}
      initial={{ x: "-100%" }}
      animate={{ x: "200%" }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatDelay: 3,
        ease: "linear",
      }}
      style={{
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
        width: "50%",
      }}
    />
  );
};

export default ShimmerEffect;
