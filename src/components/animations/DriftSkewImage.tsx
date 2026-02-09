import { useState } from "react";
import { motion } from "framer-motion";

interface DriftSkewImageProps {
  src: string;
  alt: string;
  className?: string;
}

const DriftSkewImage = ({ src, alt, className = "" }: DriftSkewImageProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        animate={{
          scale: isHovered ? 1.05 : 1,
          skewX: isHovered ? -3 : 0,
          filter: isHovered ? "blur(0.5px)" : "blur(0px)",
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
        }}
      />
    </motion.div>
  );
};

export default DriftSkewImage;
