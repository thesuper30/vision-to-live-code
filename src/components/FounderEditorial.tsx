import { motion } from "framer-motion";
import founderImage from "@/assets/founder.jpg";

const stats = [
  { value: "47+", label: "National Titles Coached" },
  { value: "15+", label: "Years on Track" },
  { value: "2,500+", label: "Riders Trained" },
  { value: "94%", label: "Podium Rate" },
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
                src={founderImage}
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
                Every rider has untapped potential. Our mission is to unlock it — safely, systematically, and with the intensity of a championship paddock.
              </blockquote>
            </div>

            {/* Bio */}
            <div className="space-y-4 font-body text-steel-gray leading-relaxed">
              <p>
                Abhishek Vasudev's motorsport journey began on the streets of India, evolving from weekend rides into a relentless pursuit of speed and mastery on the racetrack. After earning multiple championship titles and a professional racing license, he founded Mad Rabbit Racing to bridge the gap between street riding and professional racing.
              </p>
              <p>
                Built on the belief that every passionate rider deserves world-class training, the academy delivers structured, safe, and transformative track experiences on India's premier circuits. Today, Mad Rabbit Racing stands as India's most trusted racing academy.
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
