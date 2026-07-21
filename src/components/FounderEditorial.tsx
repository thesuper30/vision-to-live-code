import { motion } from "framer-motion";
import founderImage from "@/assets/founder-about.jpg.asset.json";

const stats = [
  { value: "8x", label: "National Champion" },
  { value: "15+", label: "Years Coaching" },
  { value: "7,000+", label: "Riders Trained" },
  { value: "50+", label: "Champions Produced" },
];

const FounderEditorial = () => {
  return (
    <section id="founder" className="py-16 lg:py-24 bg-racing-black relative overflow-hidden">
      {/* Subtle circuit texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.05) 60px, rgba(255,255,255,0.05) 61px), repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.05) 60px, rgba(255,255,255,0.05) 61px)",
        }} />
      </div>

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-[40%_60%] gap-10 lg:gap-16 items-center">
          {/* Left: Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border-l-4 border-racing-gold shadow-2xl">
              <img
                src={founderImage.url}
                alt="Abhishek Vasudev – Founder of Mad Rabbit Racing"
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-racing-black/60 via-transparent to-transparent" />
            </div>
            <div className="mt-6 text-center lg:text-left">
              <h3 className="font-heading font-bold text-2xl text-white">Abhishek Vasudev</h3>
              <p className="text-steel-gray text-sm mt-1">Founder & Head Coach, Mad Rabbit Racing</p>
            </div>
          </motion.div>

          {/* Right: Quote + Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Decorative quote */}
            <div className="relative">
              <span className="text-racing-gold text-7xl md:text-8xl font-heading leading-none absolute -top-4 -left-2 opacity-30">"</span>
              <blockquote className="font-heading text-xl md:text-2xl text-white italic leading-relaxed pl-8 pt-6">
                The goal is simple yet powerful: to provide aspiring racers in India a platform where they can discover their potential, express themselves freely, and grow with purpose.
              </blockquote>
            </div>

            {/* Bio */}
            <div className="space-y-4 font-body text-steel-gray leading-relaxed">
              <p>
                Madrabbit Racing Academy was founded in 2023 in Bangalore by Abhishek Vasudev to bridge the gap between street riding and professional motorsport in India. With over 16 years of racing and 14+ years of coaching experience, he set out to create a structured, performance-driven system that blends real racecraft, technical understanding, and data-led coaching—helping riders not just go faster, but think and evolve.
              </p>
              <p>
                Starting small, the academy grew through strong rider results and word of mouth, expanding into cities like Bangalore and Coimbatore while building credibility by turning street riders into track riders and racers. In 2025, Madrabbit Racing became a National Championship-winning team, cementing its place as both a training academy and competitive force. Today, it stands as a leading rider development ecosystem in India, offering a clear pathway from grassroots riding to professional motorsport.
              </p>
            </div>

            {/* Stat Badges */}
            <div className="flex flex-wrap gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-dark-gray border border-white/[0.08] rounded-full px-5 py-2.5 flex items-center gap-2"
                >
                  <span className="font-stat text-lg text-racing-gold">{stat.value}</span>
                  <span className="text-steel-gray text-xs uppercase tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Signature */}
            <div className="pt-4">
              <p className="font-heading italic text-racing-gold text-2xl opacity-70 tracking-wide">
                — Abhishek Vasudev
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderEditorial;
