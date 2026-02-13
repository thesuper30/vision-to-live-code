import { useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import action1 from "@/assets/gallery/action-1.jpg";
import action2 from "@/assets/gallery/action-2.jpg";
import action3 from "@/assets/gallery/action-3.jpg";
import action4 from "@/assets/gallery/action-4.jpg";
import certificate from "@/assets/gallery/certificate.jpg";
import group1 from "@/assets/gallery/group-1.jpg";
import group2 from "@/assets/gallery/group-2.jpg";
import bikes from "@/assets/gallery/bikes.jpg";
import team from "@/assets/gallery/team.jpg";
import racing5 from "@/assets/gallery/racing-5.jpg";
import racing6 from "@/assets/gallery/racing-6.jpg";
import racing7 from "@/assets/gallery/racing-7.jpg";
import racing8 from "@/assets/gallery/racing-8.jpg";
import racing9 from "@/assets/gallery/racing-9.jpg";
import racing10 from "@/assets/gallery/racing-10.jpg";

const galleryItems = [
  { id: 1, src: action1, caption: "High-speed cornering mastery", category: "Action", size: "large" },
  { id: 2, src: racing5, caption: "Blue machine attacking the apex", category: "Action", size: "medium" },
  { id: 3, src: bikes, caption: "Premium racing fleet", category: "Equipment", size: "tall" },
  { id: 4, src: racing6, caption: "Leaning into the curve", category: "Action", size: "medium" },
  { id: 5, src: certificate, caption: "Celebrating graduates", category: "Community", size: "medium" },
  { id: 6, src: group1, caption: "Batch ready for the track", category: "Training", size: "wide" },
  { id: 7, src: racing7, caption: "Green suit, full send", category: "Action", size: "medium" },
  { id: 8, src: racing8, caption: "KTM Super Duke on the straight", category: "Action", size: "tall" },
  { id: 9, src: team, caption: "Mad Rabbit family", category: "Community", size: "wide" },
  { id: 10, src: racing9, caption: "Mad Rabbit livery in action", category: "Action", size: "medium" },
  { id: 11, src: racing10, caption: "Aprilia RSV4 at full tilt", category: "Action", size: "large" },
  { id: 12, src: action3, caption: "Perfect lean angle technique", category: "Action", size: "medium" },
  { id: 13, src: group2, caption: "Learning together", category: "Training", size: "medium" },
  { id: 14, src: action4, caption: "Professional racing form", category: "Action", size: "medium" },
  { id: 15, src: action2, caption: "Group track session", category: "Training", size: "wide" },
];

const MagneticCard = ({ 
  item, 
  onClick 
}: { 
  item: typeof galleryItems[0]; 
  onClick: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 150, damping: 15 };
  const x = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
  const y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }, [mouseX, mouseY]);

  const sizeClasses = {
    large: "md:col-span-2 md:row-span-2",
    tall: "md:row-span-2",
    wide: "md:col-span-2",
    medium: "",
  };

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-2xl cursor-pointer group ${sizeClasses[item.size as keyof typeof sizeClasses]}`}
      style={{ x, y, rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative w-full h-full min-h-[200px] md:min-h-[250px] bg-dark-gray">
        <motion.img
          src={item.src}
          alt={item.caption}
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: isHovered ? 1.15 : 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          loading="lazy"
        />
        
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        <motion.div
          className="absolute inset-0 border-2 border-racing-gold rounded-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <motion.div
          className="absolute top-4 left-4 px-3 py-1 rounded-full bg-electric-cyan/90 backdrop-blur-sm text-racing-black text-xs font-heading font-semibold uppercase tracking-wider"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {item.category}
        </motion.div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <p className="font-heading font-bold text-white text-lg leading-tight mb-2">
            {item.caption}
          </p>
          <div className="flex items-center gap-2 text-racing-gold text-sm font-medium">
            <ZoomIn className="w-4 h-4" />
            <span>View full image</span>
          </div>
        </motion.div>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-racing-gold/20"
                  initial={{ scale: 0, x: "-50%", y: "-50%" }}
                  animate={{ scale: [0, 8, 16], opacity: [0.6, 0.3, 0] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: i * 0.6,
                    ease: "easeOut" 
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Lightbox = ({ 
  item, 
  onClose 
}: { 
  item: typeof galleryItems[0] | null; 
  onClose: () => void;
}) => {
  if (!item) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-racing-black/95 backdrop-blur-md p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.button
        className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-racing-gold hover:text-racing-black transition-colors z-10"
        onClick={onClose}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <X className="w-6 h-6" />
      </motion.button>

      <motion.div
        className="relative max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.caption}
          className="w-full h-full object-contain"
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-racing-black/90 to-transparent">
          <span className="inline-block px-3 py-1 rounded-full bg-electric-cyan text-racing-black text-xs font-heading font-semibold uppercase mb-2">
            {item.category}
          </span>
          <p className="font-heading font-bold text-white text-xl">
            {item.caption}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1.5 h-1.5 rounded-full bg-racing-gold/20"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -60, 0],
          x: [0, Math.random() * 30 - 15, 0],
          opacity: [0, 0.5, 0],
          scale: [0, 1, 0],
        }}
        transition={{
          duration: 5 + Math.random() * 3,
          repeat: Infinity,
          delay: Math.random() * 4,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

const MagneticGallery = () => {
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-80 h-80 border border-racing-gold/10 rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
      <FloatingParticles />

      <div className="racing-container relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            Gallery
          </p>
          <h2 className="text-white mb-4">
            Capturing <span className="text-electric-cyan">Speed</span>
          </h2>
          <p className="font-body text-steel-gray max-w-2xl mx-auto">
            Moments of precision, passion, and pure adrenaline from our track sessions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {galleryItems.map((item) => (
            <MagneticCard
              key={item.id}
              item={item}
              onClick={() => setSelectedItem(item)}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold text-sm uppercase hover:underline"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default MagneticGallery;
