import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LucideIcon } from "lucide-react";

// Default images pool
import moduleTrackWalk from "@/assets/module-track-walk.jpg";
import moduleBikeGeometry from "@/assets/module-bike-geometry.jpg";
import moduleControls from "@/assets/module-controls.jpg";
import moduleThrottle from "@/assets/module-throttle.jpg";
import moduleBodyPosition from "@/assets/module-body-position.jpg";
import moduleVision from "@/assets/module-vision.jpg";
import moduleCornering from "@/assets/module-cornering.jpg";
import moduleBraking from "@/assets/module-braking.jpg";
import moduleCountersteer from "@/assets/module-countersteer.jpg";

const defaultImages = [
  moduleTrackWalk, moduleBikeGeometry, moduleControls, moduleThrottle,
  moduleBodyPosition, moduleVision, moduleCornering, moduleBraking, moduleCountersteer,
];

interface Module {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
}

interface StackingModulesProps {
  modules: Module[];
  heading?: string;
  subheading?: string;
}

const StackingCard = ({
  mod,
  index,
  total,
  image,
}: {
  mod: Module;
  index: number;
  total: number;
  image: string;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [60, 0]);

  const Icon = mod.icon;

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{ top: `calc(6rem + ${index * 12}px)`, zIndex: index + 1 }}
    >
      <motion.div
        style={{ opacity, y }}
        className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg shadow-black/20 mb-4"
      >
        <div className="flex flex-col md:flex-row">
          {/* Left - Content */}
          <div className="flex-1 p-6 md:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-racing-gold shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-muted-foreground text-xs font-heading font-bold tracking-widest uppercase">
                Module {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg md:text-xl text-foreground uppercase tracking-wide mb-3">
              {mod.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              {mod.description}
            </p>
          </div>

          {/* Right - Image */}
          <div className="md:w-[45%] aspect-[16/10] md:aspect-auto relative overflow-hidden">
            <img
              src={image}
              alt={mod.title}
              loading="lazy"
              width={800}
              height={544}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card/60 via-transparent to-transparent md:block hidden" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const StackingModules = ({
  modules,
  heading = "What You Will Learn",
  subheading,
}: StackingModulesProps) => {
  const total = modules.length;

  return (
    <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="scroll-mt-24">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="text-center mb-14">
          <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-3">
            {heading}
          </h2>
          {subheading && (
            <p className="text-muted-foreground text-sm max-w-md mx-auto">{subheading}</p>
          )}
        </div>

        <div className="relative">
          {modules.map((mod, i) => (
            <StackingCard
              key={mod.title}
              mod={mod}
              index={i}
              total={total}
              image={mod.image || defaultImages[i % defaultImages.length]}
            />
          ))}
          {/* Spacer so last card has room to stick */}
          <div className="h-24" />
        </div>
      </div>
    </section>
  );
};

export default StackingModules;
