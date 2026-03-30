import { useState } from "react";
import { motion } from "framer-motion";

const riders = [
  { name: "Akhil Rabindra", info: "National Champion 2023", image: "" },
  { name: "Sarthak Chavan", info: "Junior GP Finalist", image: "" },
  { name: "Vivek Pillai", info: "Track Record Holder — Kari", image: "" },
  { name: "Meera Krishnan", info: "Women's Racing Champion", image: "" },
  { name: "Rohit Nair", info: "Superbike Category Winner", image: "" },
  { name: "Arun Prakash", info: "Endurance Series Podium", image: "" },
];

const trainers = [
  { name: "Rajesh Kumar", info: "Head Coach & Founder", image: "" },
  { name: "Arjun Sharma", info: "Senior Racing Instructor", image: "" },
  { name: "Priya Nair", info: "Advanced Techniques Coach", image: "" },
  { name: "Deepak Ravikumar", info: "National Racing Champion", image: "" },
  { name: "Anish Shetty", info: "Certified Performance Coach", image: "" },
  { name: "Vikram Joshi", info: "Superbike Specialist Coach", image: "" },
];

const MadRabbitRiders = () => {
  const [activeTab, setActiveTab] = useState<"riders" | "trainers">("riders");
  const data = activeTab === "riders" ? riders : trainers;

  return (
    <section className="py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase tracking-wide">
            Mad Rabbit <span className="text-racing-gold">Riders</span>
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

        {/* Card Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.map((person) => (
            <div
              key={person.name}
              className="bg-light-gray rounded-xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all group"
            >
              <div className="aspect-[4/3] bg-dark-gray flex items-center justify-center">
                {person.image ? (
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-steel-gray/40 font-heading font-bold text-xs uppercase tracking-widest">
                    {activeTab === "riders" ? "Rider Photo" : "Trainer Photo"}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h4 className="font-heading font-bold text-white text-lg group-hover:text-racing-gold transition-colors">
                  {person.name}
                </h4>
                <p className="text-steel-gray text-sm">{person.info}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MadRabbitRiders;
