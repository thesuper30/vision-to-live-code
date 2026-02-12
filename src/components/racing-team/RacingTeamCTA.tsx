import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Gauge, Flag } from "lucide-react";

const RacingTeamCTA = () => {
  return (
    <section className="section-dark">
      <div className="racing-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="racing-card-gold text-center py-14 px-8 md:px-16"
        >
          <div className="w-16 h-16 rounded-2xl bg-racing-gold/15 border border-racing-gold/30 flex items-center justify-center mx-auto mb-6">
            <Gauge className="w-8 h-8 text-racing-gold" />
          </div>
          <h2 className="text-foreground mb-4">
            Want to Join Our Racing Team?
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto mb-8">
            Start with our training programs and prove yourself on the track.
            Top performers get invited to join the official Mad Rabbit Racing
            Team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programs" className="btn-primary">
              <Flag className="w-5 h-5" />
              Start Training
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

export default RacingTeamCTA;
