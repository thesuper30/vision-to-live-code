import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const stages = [
  {
    level: 1,
    name: "Level 1 — Noob",
    description: "Learn the absolute basics of track riding",
    group: "Foundation",
    groupColor: "bg-racing-gold",
    dotColor: "bg-racing-gold",
    link: "/courses/street-riding-foundation",
  },
  {
    level: 2,
    name: "Level 2 — Rookie Rider",
    description: "Build confidence and core technique",
    group: "Foundation",
    groupColor: "bg-racing-gold",
    dotColor: "bg-racing-gold",
    link: "/courses/street-riding-foundation",
  },
  {
    level: 3,
    name: "Level 3 — Pro",
    description: "Master advanced body position and trail braking",
    group: "Advanced",
    groupColor: "bg-orange-500",
    dotColor: "bg-orange-500",
    link: "/track-riding-training",
  },
  {
    level: 4,
    name: "Level 4 — Champion",
    description: "Racecraft, precision, and speed consistency",
    group: "Advanced",
    groupColor: "bg-orange-500",
    dotColor: "bg-orange-500",
    link: "/track-riding-training",
  },
  {
    level: 5,
    name: "Level 5 — Superbike",
    description: "Elite control of high-performance machines",
    group: "Premium",
    groupColor: "bg-electric-cyan",
    dotColor: "bg-electric-cyan",
    link: "/courses/superbike-school",
  },
];

const groupBrackets = [
  { label: "Foundation", color: "text-racing-gold border-racing-gold", indices: [0, 1] },
  { label: "Advanced", color: "text-orange-500 border-orange-500", indices: [2, 3] },
  { label: "Premium", color: "text-electric-cyan border-electric-cyan", indices: [4, 4] },
];

const LearningPath = () => {
  return (
    <section className="py-16 lg:py-24 bg-racing-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)" }} />
      </div>

      <div className="racing-container relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Structured Progression
          </p>
          <h2 className="text-white mb-4">
            Your Learning <span className="text-racing-gold">Path</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            From absolute beginner to superbike mastery — a clear, structured journey
          </p>
        </div>

        {/* Desktop: horizontal */}
        <div className="hidden lg:block">
          {/* Group labels */}
          <div className="flex items-end mb-6 relative" style={{ paddingLeft: "2%", paddingRight: "2%" }}>
            {groupBrackets.map((group) => {
              const startPct = (group.indices[0] / 5) * 100;
              const spanPct = ((group.indices[1] - group.indices[0] + 1) / 5) * 100;
              return (
                <div
                  key={group.label}
                  className="absolute"
                  style={{ left: `${startPct + 2}%`, width: `${spanPct - 0.5}%` }}
                >
                  <div className={`text-center text-xs font-heading font-bold uppercase tracking-widest ${group.color} mb-2`}>
                    {group.label}
                  </div>
                  <div className={`border-b-2 border-l-2 border-r-2 ${group.color} h-3 rounded-b-lg`} />
                </div>
              );
            })}
          </div>

          {/* Nodes + connecting line */}
          <div className="relative mt-10">
            {/* Connecting line */}
            <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-racing-gold via-orange-500 to-electric-cyan" />
            <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-racing-gold via-orange-500 to-electric-cyan opacity-30 blur-sm" />

            <div className="flex justify-between" style={{ paddingLeft: "2%", paddingRight: "2%" }}>
              {stages.map((stage, i) => (
                <motion.div
                  key={stage.level}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center w-[18%]"
                >
                  <Link to={stage.link} className="group flex flex-col items-center text-center">
                    {/* Node */}
                    <div className={`w-16 h-16 rounded-full ${stage.dotColor} flex items-center justify-center text-racing-black font-stat text-xl shadow-lg group-hover:scale-110 transition-transform relative z-10`}>
                      {stage.level}
                    </div>

                    <h4 className="font-heading font-bold text-white text-sm mt-4 mb-1 group-hover:text-racing-gold transition-colors">
                      {stage.name}
                    </h4>
                    <p className="text-steel-gray text-xs leading-relaxed">
                      {stage.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="lg:hidden">
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-racing-gold via-orange-500 to-electric-cyan" />

            <div className="space-y-8">
              {stages.map((stage, i) => {
                const isNewGroup = i === 0 || stages[i - 1].group !== stage.group;
                return (
                  <div key={stage.level}>
                    {isNewGroup && (
                      <div className={`-ml-8 mb-3 text-xs font-heading font-bold uppercase tracking-widest ${
                        stage.group === "Foundation" ? "text-racing-gold" : stage.group === "Advanced" ? "text-orange-500" : "text-electric-cyan"
                      }`}>
                        {stage.group}
                      </div>
                    )}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Link to={stage.link} className="flex items-start gap-4 group">
                        <div className={`w-10 h-10 rounded-full ${stage.dotColor} flex items-center justify-center text-racing-black font-stat text-sm shadow-lg flex-shrink-0 -ml-[21px] relative z-10 group-hover:scale-110 transition-transform`}>
                          {stage.level}
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-white text-sm group-hover:text-racing-gold transition-colors">
                            {stage.name}
                          </h4>
                          <p className="text-steel-gray text-xs">{stage.description}</p>
                        </div>
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningPath;
