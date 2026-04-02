import { useState } from "react";
import { motion } from "framer-motion";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import action1 from "@/assets/gallery/action-1.jpg";
import action2 from "@/assets/gallery/action-2.jpg";
import action3 from "@/assets/gallery/action-3.jpg";

const riders = [
  { name: "Akhil Rabindra", info: "National Champion 2023", image: action1 },
  { name: "Sarthak Chavan", info: "Junior GP Finalist", image: action2 },
  { name: "Vivek Pillai", info: "Track Record Holder — Kari", image: action3 },
  { name: "Meera Krishnan", info: "Women's Racing Champion", image: coach1 },
  { name: "Rohit Nair", info: "Superbike Category Winner", image: coach2 },
  { name: "Arun Prakash", info: "Endurance Series Podium", image: coach3 },
];

const trainers = [
  { name: "Rajesh Kumar", info: "Head Coach & Founder", image: coach1 },
  { name: "Arjun Sharma", info: "Senior Racing Instructor", image: coach2 },
  { name: "Priya Nair", info: "Advanced Techniques Coach", image: coach3 },
  { name: "Deepak Ravikumar", info: "National Racing Champion", image: action1 },
  { name: "Anish Shetty", info: "Certified Performance Coach", image: action2 },
  { name: "Vikram Joshi", info: "Superbike Specialist Coach", image: action3 },
];

const MadRabbitRiders = () => {
  const [activeTab, setActiveTab] = useState<"riders" | "trainers">("riders");
  const data = activeTab === "riders" ? riders : trainers;

  return (
    <section id="riders-trainers" data-submenu-label="Riders & Trainers" className="py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase tracking-wide">
            Mad Rabbit <span className="text-racing-gold">Riders & Trainers</span>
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

        {/* Horizontal scrollable portrait strip (9:16) */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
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
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/90 via-racing-black/20 to-transparent" />
                {/* Name + Info at bottom */}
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
    </section>
  );
};

export default MadRabbitRiders;
