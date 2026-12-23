import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LucideIcon } from "lucide-react";

import trackBriefing from "@/assets/gallery/group-1.jpg";
import bikes from "@/assets/gallery/bikes.jpg";
import riding from "@/assets/gallery/action-1.jpg";
import coaching from "@/assets/gallery/group-2.jpg";
import cornering from "@/assets/gallery/action-2.jpg";
import classroom from "@/assets/classroom-training.jpg";
import personalCoach from "@/assets/coach-training.jpg";
import bodyPosition from "@/assets/gallery/action-3.jpg";
import trackDrill from "@/assets/gallery/action-4.jpg";
import racingLine from "@/assets/gallery/racing-5.jpg";
import braking from "@/assets/gallery/racing-6.jpg";
import racecraft from "@/assets/gallery/racing-7.jpg";
import raceStart from "@/assets/gallery/racing-8.jpg";
import trackSpeed from "@/assets/gallery/racing-9.jpg";
import superbike from "@/assets/gallery/racing-10.jpg";
import team from "@/assets/gallery/team.jpg";

const defaultImages = [trackBriefing, bikes, coaching, riding, cornering, classroom, personalCoach, bodyPosition, trackDrill, racingLine, braking, racecraft, raceStart, trackSpeed, superbike, team];
const moduleImage = (title: string, index: number, used: Set<string>) => {
  let candidates: string[] = [];
  if (/walk|brief|goal|plan|debrief|review|theory|rule|flag|official/i.test(title)) candidates = [classroom, trackBriefing, personalCoach, team];
  else if (/bike|geometry|control|setup|support|tire/i.test(title)) candidates = [bikes, superbike, riding, personalCoach];
  else if (/body|corner|vision|steer|throttle|brak|line/i.test(title)) candidates = [bodyPosition, racingLine, braking, cornering, racecraft, trackSpeed];
  else if (/coach|shadow|mentor|drill|adjust/i.test(title)) candidates = [personalCoach, coaching, trackDrill, riding];
  else if (/start|passing|race/i.test(title)) candidates = [raceStart, racecraft, trackSpeed];
  const rotated = [...defaultImages.slice(index), ...defaultImages.slice(0, index)];
  return [...candidates, ...rotated].find((image) => !used.has(image)) || defaultImages[index % defaultImages.length];
};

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
  const usedImages = new Set(modules.flatMap((mod) => mod.image ? [mod.image] : []));
  const images = modules.map((mod, index) => {
    const image = mod.image || moduleImage(mod.title, index, usedImages);
    usedImages.add(image);
    return image;
  });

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
              image={images[i]}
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
