import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-old-banner.png";

interface ProgramHeroBannerProps {
  headline?: string;
  highlightWords?: { text: string; color: "gold" | "cyan" }[];
  nextBatchDate?: string;
  ctaPrice?: string;
  heroVideo?: string;
}

const ProgramHeroBanner = ({
  headline = "Premier Motorcycle Racing Academy & Training in India",
  nextBatchDate = "Next batch: March 15",
  ctaPrice = "₹16,000",
  heroVideo = "/videos/hero-video.mp4",
}: ProgramHeroBannerProps) => {
  return (
    <section className="relative bg-racing-black overflow-hidden pt-20 md:pt-24">
      <div className="racing-container py-12 md:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-[1.1] mb-6">
              {headline.split(/(Racing Academy|Training in India|Riding Foundations|Advanced Riding|Superbike|One-on-One|Corporate|Open Track)/gi).map((part, i) => {
                const goldWords = ["Racing Academy", "Riding Foundations", "Advanced Riding", "Superbike", "One-on-One", "Corporate", "Open Track"];
                const cyanWords = ["Training in India"];
                if (goldWords.some(w => part.toLowerCase() === w.toLowerCase())) {
                  return <span key={i} className="text-racing-gold">{part}</span>;
                }
                if (cyanWords.some(w => part.toLowerCase() === w.toLowerCase())) {
                  return <span key={i} className="text-electric-cyan">{part}</span>;
                }
                return <span key={i}>{part}</span>;
              })}
            </h2>

            {/* Star Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1 bg-racing-gold/20 px-3 py-1.5 rounded-lg">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-racing-gold fill-racing-gold" />
                ))}
                <span className="font-stat text-lg text-white ml-1">4.9</span>
                <span className="text-steel-gray text-sm">/5</span>
              </div>
              <span className="text-steel-gray text-sm">Based on 2,500+ riders</span>
            </div>

            {/* Trust Badges */}
            <div className="space-y-2 mb-8">
              {["Certified Professional Training", "National Champion Coaches", "2,500+ Riders Trained"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-steel-gray text-sm">
                  <CheckCircle className="w-4 h-4 text-electric-cyan flex-shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-6 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
              >
                Book Your Session — {ctaPrice}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 border-2 border-electric-cyan text-electric-cyan font-heading font-bold text-sm uppercase px-6 py-3 rounded-xl hover:bg-electric-cyan/10 transition-colors"
              >
                Upcoming Events
              </Link>
            </div>
          </motion.div>

          {/* Right Side - Hero Video */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Next Batch Badge */}
            <div className="absolute top-4 right-4 z-10 bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-4 py-2 rounded-full shadow-lg">
              {nextBatchDate}
            </div>

            <div className="rounded-2xl overflow-hidden aspect-video">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster={heroImage}
                className="w-full h-full object-cover rounded-2xl"
              >
                <source src={heroVideo} type="video/mp4" />
              </video>
            </div>

            {/* Stats Bar */}
            <div className="mt-4 bg-dark-gray rounded-xl p-4 flex justify-around border border-white/[0.08]">
              {[
                { value: "47", label: "National Champions" },
                { value: "15+", label: "Years Experience" },
                { value: "94%", label: "Podium Rate" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-stat text-2xl text-racing-gold">{stat.value}</div>
                  <div className="text-[10px] text-steel-gray uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramHeroBanner;
