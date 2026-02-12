import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flag, Gauge } from "lucide-react";
import heroImg from "@/assets/racing-team/action-training.jpg";

const RacingTeamHero = () => {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Mad Rabbit Racing Team on track"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        {/* Checkered stripe accent */}
        <div className="absolute bottom-0 left-0 right-0 h-2 checkered-divider opacity-40" />
      </div>

      <div className="racing-container relative z-10 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Flag className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Mad Rabbit Racing Team</span>
          </div>
          <h1 className="text-foreground mb-5">
            From Students to{" "}
            <span className="text-gradient-gold">Champions</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-steel-gray max-w-2xl mb-8 leading-relaxed">
            Our racing team represents the pinnacle of what Mad Rabbit graduates
            can achieve. Many started as complete beginners — now they stand on
            championship podiums across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/programs" className="btn-primary">
              <Gauge className="w-5 h-5" />
              Join Our Racing Team
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RacingTeamHero;
