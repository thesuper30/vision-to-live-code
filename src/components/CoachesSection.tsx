import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const trainers = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & Founder",
    specialty: "Track Racing Specialist",
    image: coach1,
    experience: "15+ years",
    credentials: ["3x National Champion", "47 Podium Finishes", "Licensed Professional Racer"],
    studentsCount: "2,500+",
    quote: "Racing is not just speed — it's reading the track, feeling the machine, and executing with precision.",
    certifications: ["Level A Certified", "Advanced Race Instructor"],
  },
  {
    name: "Priya Menon",
    title: "Superbike Specialist",
    specialty: "High-Performance Riding Coach",
    image: coach2,
    experience: "8+ years",
    credentials: ["International Racer", "28 Podium Finishes", "Women in Motorsport Ambassador"],
    studentsCount: "1,200+",
    quote: "Confidence on the track comes from technique, not bravado. We build riders who trust their skill.",
    certifications: ["FIM Certified", "Sports Psychology Diploma"],
  },
  {
    name: "Arjun Singh",
    title: "Track Safety Expert",
    specialty: "Race Craft & Safety Specialist",
    image: coach3,
    experience: "10+ years",
    credentials: ["Former MotoGP Marshal", "Safety Course Designer", "Emergency Response Certified"],
    studentsCount: "1,800+",
    quote: "The fastest riders aren't the bravest — they're the smartest. Safety unlocks true speed.",
    certifications: ["MotoGP Safety Marshal", "Advanced First Responder"],
  },
];

const CoachesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setActiveIndex((i) => (i + 1) % trainers.length), []);
  const prev = useCallback(() => setActiveIndex((i) => (i - 1 + trainers.length) % trainers.length), []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const toggleFlip = (index: number) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  const getVisibleTrainers = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(trainers[(activeIndex + i) % trainers.length]);
    }
    return result;
  };

  return (
    <section
      id="team"
      className="py-20 bg-racing-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="racing-container">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Expert Instructors
          </p>
          <h2 className="text-white mb-4">
            Expert <span className="text-electric-cyan">Trainers</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Learn from national champions who've competed at the highest levels and now dedicate themselves to developing the next generation.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <button
            onClick={prev}
            className="absolute -left-1 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-dark-gray text-electric-cyan flex items-center justify-center hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={next}
            className="absolute -right-1 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-dark-gray text-electric-cyan flex items-center justify-center hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Desktop: 3 cards */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {getVisibleTrainers().map((trainer, i) => (
              <TrainerCard
                key={`${trainer.name}-${i}`}
                trainer={trainer}
                isFlipped={flippedIndex === i}
                onFlip={() => toggleFlip(i)}
              />
            ))}
          </div>

          {/* Mobile: Single card */}
          <div className="lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <TrainerCard
                  trainer={trainers[activeIndex]}
                  isFlipped={flippedIndex === 0}
                  onFlip={() => toggleFlip(0)}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {trainers.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === activeIndex ? "bg-racing-gold w-6" : "bg-medium-gray"
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link to="/about#coaches" className="btn-secondary">
            Meet The Full Team
          </Link>
        </div>
      </div>
    </section>
  );
};

/* Flip Card Component */
const TrainerCard = ({
  trainer,
  isFlipped,
  onFlip,
}: {
  trainer: (typeof trainers)[0];
  isFlipped: boolean;
  onFlip: () => void;
}) => {
  return (
    <div
      className="relative cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={onFlip}
    >
      <motion.div
        className="relative w-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="bg-light-gray rounded-xl border border-white/[0.08] overflow-hidden hover:border-electric-cyan/30 transition-colors"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={trainer.image}
              alt={trainer.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-electric-cyan font-semibold text-sm mb-1">
                {trainer.specialty}
              </p>
              <h4 className="font-heading font-bold text-xl text-white mb-1">
                {trainer.name}
              </h4>
              <p className="text-white/70 text-sm">{trainer.title}</p>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-steel-gray">Experience</span>
              <span className="font-heading font-bold text-white">{trainer.experience}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-steel-gray">Students Trained</span>
              <span className="font-heading font-bold text-white">{trainer.studentsCount}</span>
            </div>

            <ul className="space-y-1 pt-2 border-t border-white/[0.08]">
              {trainer.credentials.map((c) => (
                <li key={c} className="text-sm text-steel-gray flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-racing-gold flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-white/[0.08] flex gap-2">
              <Quote className="w-4 h-4 text-racing-gold flex-shrink-0 mt-0.5" />
              <p className="text-xs text-steel-gray italic leading-relaxed">
                "{trainer.quote}"
              </p>
            </div>

            <p className="text-xs text-electric-cyan text-center pt-2">
              Tap to see certifications →
            </p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-dark-gray rounded-xl p-6 flex flex-col justify-center items-center text-center border border-white/[0.08]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <img
            src={trainer.image}
            alt={trainer.name}
            className="w-20 h-20 rounded-full object-cover border-2 border-racing-gold mb-4"
          />
          <h4 className="font-heading font-bold text-xl text-white mb-1">{trainer.name}</h4>
          <p className="text-electric-cyan text-sm mb-6">{trainer.specialty}</p>

          <h5 className="text-steel-gray text-xs uppercase tracking-widest mb-3">Certifications</h5>
          <div className="space-y-2 mb-6">
            {trainer.certifications.map((cert) => (
              <div key={cert} className="px-4 py-2 rounded-full bg-white/10 text-white text-sm">
                {cert}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {trainer.credentials.map((c) => (
              <span key={c} className="px-3 py-1 rounded-full bg-racing-gold/20 text-racing-gold text-xs font-medium">
                {c}
              </span>
            ))}
          </div>

          <p className="text-xs text-white/40 mt-6">Tap to flip back</p>
        </div>
      </motion.div>
    </div>
  );
};

export default CoachesSection;
