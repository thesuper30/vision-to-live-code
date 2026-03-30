import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface MotoGPHeroProps {
  backgroundImage: string;
  backgroundVideo?: string;
  badge?: string;
  headline: string;
  subtitle: string;
  ctaButtons?: { label: string; to: string; primary?: boolean }[];
  showTabs?: boolean;
  showEnrollingBadge?: boolean;
}

const quickTabs = [
  { label: "Programs", to: "/programs" },
  { label: "Events", to: "/events" },
  { label: "Racing Team", to: "/racing-team" },
  { label: "Resources", to: "/resources" },
];

const MotoGPHero = ({
  backgroundImage,
  backgroundVideo,
  badge,
  headline,
  subtitle,
  ctaButtons,
  showTabs = false,
  showEnrollingBadge = false,
}: MotoGPHeroProps) => {
  return (
    <section className="relative h-screen min-h-[600px] max-h-[1000px] w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {backgroundVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={backgroundImage}
            className="w-full h-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={backgroundImage}
            alt={headline}
            className="w-full h-full object-cover"
          />
        )}
        {/* Bottom-heavy gradient only */}
        <div className="absolute inset-0 bg-gradient-to-t from-racing-black via-racing-black/40 to-transparent" />
      </div>

      {/* NOW ENROLLING badge */}
      {showEnrollingBadge && (
        <motion.div
          className="absolute top-28 right-6 md:right-12 z-20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full shadow-lg">
            🔴 Now Enrolling
          </div>
        </motion.div>
      )}

      {/* Bottom-left content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pb-8 md:pb-12">
        <div className="racing-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            {badge && (
              <span className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                {badge}
              </span>
            )}
            <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white uppercase leading-[1.1] mb-3">
              {headline}
            </h1>
            <p className="text-steel-gray text-base md:text-lg max-w-2xl mb-6">
              {subtitle}
            </p>

            {ctaButtons && ctaButtons.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-6">
                {ctaButtons.map((btn) => (
                  <Link
                    key={btn.label}
                    to={btn.to}
                    className={
                      btn.primary
                        ? "inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-6 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
                        : "inline-flex items-center gap-2 border-2 border-white/30 text-white font-heading font-bold text-sm uppercase px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
                    }
                  >
                    {btn.label}
                    {btn.primary && <ArrowRight className="w-4 h-4" />}
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* Quick-access tabs */}
          {showTabs && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-2 mt-2"
            >
              {quickTabs.map((tab) => (
                <Link
                  key={tab.label}
                  to={tab.to}
                  className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-heading font-semibold uppercase tracking-wide border border-white/20 hover:bg-racing-gold hover:text-racing-black hover:border-racing-gold transition-all duration-300"
                >
                  {tab.label}
                </Link>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MotoGPHero;
