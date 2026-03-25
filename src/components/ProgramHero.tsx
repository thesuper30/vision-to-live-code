import { motion } from "framer-motion";
import { Check } from "lucide-react";
import ProgramLeadForm from "@/components/ProgramLeadForm";

interface ProgramHeroProps {
  badge: string;
  badgeColor?: string;
  headline: string;
  subtext: string;
  highlights?: string[];
  intro?: string;
  backgroundImage: string;
  defaultProgram?: string;
}

const ProgramHero = ({
  badge,
  badgeColor = "bg-racing-gold text-racing-black",
  headline,
  subtext,
  highlights,
  intro,
  backgroundImage,
  defaultProgram,
}: ProgramHeroProps) => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt={headline}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-racing-black/90 via-racing-black/75 to-racing-black/50" />
      </div>

      <div className="racing-container relative z-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className={`inline-block ${badgeColor} font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6`}>
              {badge}
            </div>

            <h1 className="text-white font-heading font-bold text-3xl md:text-5xl uppercase tracking-tight mb-4 leading-tight">
              {headline}
            </h1>

            <p className="text-electric-cyan text-sm md:text-base font-medium mb-6">
              {subtext}
            </p>

            {intro && (
              <p className="text-steel-gray text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                {intro}
              </p>
            )}

            {highlights && highlights.length > 0 && (
              <div className="space-y-2.5">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                    <Check className="w-4 h-4 text-racing-gold flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <ProgramLeadForm defaultProgram={defaultProgram} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramHero;
