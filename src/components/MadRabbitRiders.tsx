import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import action1 from "@/assets/gallery/action-1.jpg";
import action2 from "@/assets/gallery/action-2.jpg";
import action3 from "@/assets/gallery/action-3.jpg";

const riders = [
  { name: "Savion Sabu", info: "3x National Vice Champion", image: action1 },
  { name: "Mohamed Mikail", info: "2x National Champion", image: action2 },
  { name: "Sachin Jothees", info: "ADAC Junior Cup Competitor", image: action3 },
  { name: "AS James", info: "Multiple Podium Finisher", image: coach1 },
];

const trainers = [
  { name: "Abhishek Vasudev", info: "Chief Trainer — 8x National Champion", image: coach1 },
  { name: "Savion Sabu", info: "Trainer — 3x National Vice Champion", image: coach2 },
  { name: "Mohamed Mikail", info: "Trainer — 2x National Champion", image: coach3 },
  { name: "Sachin Jothees", info: "Trainer — ADAC Junior Cup", image: action1 },
  { name: "AS James", info: "Trainer — Honda NSF 250R", image: action2 },
  { name: "Ajay Ramanan", info: "Classroom Instructor", image: action3 },
  { name: "Bernard Mascarenhas", info: "Classroom Instructor", image: coach1 },
];

const MadRabbitRiders = () => {
  const [activeTab, setActiveTab] = useState<"riders" | "trainers">("riders");
  const data = activeTab === "riders" ? riders : trainers;
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
  };

  return (
    <section id="riders-trainers" data-submenu-label="Speed MASTERS" className="py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase tracking-wide">
            MEET THE <span className="text-racing-gold">Speed MASTERS</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-1 mb-12">
          {(["riders", "trainers"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative px-8 py-3 font-heading font-bold text-sm uppercase tracking-wide transition-colors"
            >
              <span className={activeTab === tab ? "text-racing-gold" : "text-steel-gray hover:text-white"}>
                {tab}
              </span>
              {activeTab === tab && (
                <motion.div
                  layoutId="rider-tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-racing-gold"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Horizontal scrollable with nav buttons */}
        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-gray text-electric-cyan flex items-center justify-center hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-gray text-electric-cyan flex items-center justify-center hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
          >
            {data.map((person) => (
              <div
                key={person.name}
                className="flex-shrink-0 w-[55vw] sm:w-[35vw] md:w-[22vw] lg:w-[16vw] snap-start relative rounded-2xl overflow-hidden group cursor-pointer border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
              >
                <div className="aspect-[9/16] relative">
                  <img
                    src={person.image}
                    alt={person.name}
                    width={270}
                    height={480}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-racing-black/90 via-racing-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h4 className="font-heading font-bold text-base text-white uppercase group-hover:text-racing-gold transition-colors truncate">
                      {person.name}
                    </h4>
                    <p className="text-electric-cyan text-xs font-medium truncate">{person.info}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MadRabbitRiders;
