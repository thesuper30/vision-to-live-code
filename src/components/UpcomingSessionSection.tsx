import { motion } from "framer-motion";
import { MapPin, Calendar, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const UpcomingSessionSection = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 5, minutes: 23, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { days = 0; hours = 0; minutes = 0; seconds = 0; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const includes = [
    "Bike rental included",
    "Full safety gear",
    "Completion certificate",
    "Lunch & refreshments",
    "Video of your rides",
    "Post-training support",
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-dark-gray border-y border-white/[0.08]">
      <div className="racing-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Next Available Session
            </p>
            <h2 className="text-white mb-6">
              Upcoming <span className="text-racing-gold">Batches</span>
            </h2>

            {/* Session Details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-white/[0.08]">
                <Calendar className="w-6 h-6 text-electric-cyan" />
                <div>
                  <div className="font-heading font-bold text-white">March 15-16, 2025</div>
                  <div className="text-sm text-steel-gray">Saturday & Sunday • 8:00 AM - 5:00 PM</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-white/[0.08]">
                <MapPin className="w-6 h-6 text-electric-cyan" />
                <div>
                  <div className="font-heading font-bold text-white">Madras Motor Race Track</div>
                  <div className="text-sm text-steel-gray">Irungattukottai, Chennai</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-racing-gold/10 rounded-xl border border-racing-gold/30">
                <Users className="w-6 h-6 text-racing-gold" />
                <div>
                  <div className="font-heading font-bold text-white">Only 5 spots remaining</div>
                  <div className="text-sm text-steel-gray">7 of 12 spots already booked</div>
                </div>
              </div>
            </div>

            {/* What's Included */}
            <div className="mb-8">
              <p className="font-heading font-bold text-white mb-4">What's included:</p>
              <div className="grid grid-cols-2 gap-3">
                {includes.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-steel-gray">
                    <CheckCircle2 className="w-4 h-4 text-racing-gold flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="flex items-end gap-4 mb-8">
              <div>
                <span className="text-sm text-medium-gray line-through">₹18,000</span>
                <div className="font-stat text-3xl sm:text-5xl text-racing-gold">₹16,000</div>
              </div>
              <span className="px-3 py-1 bg-electric-cyan/15 text-electric-cyan text-sm font-semibold rounded-full mb-2">
                Save ₹2,000 • Early Bird
              </span>
            </div>

            <Link
              to="/book-session"
              className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-base sm:text-lg uppercase tracking-wide px-6 sm:px-10 py-4 sm:py-5 rounded-xl hover:bg-racing-gold/90 transition-colors w-full sm:w-auto justify-center"
            >
              Reserve Your Spot Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Right - Countdown */}
          <div>
            <div className="bg-light-gray rounded-2xl p-10 text-center border border-white/[0.08]">
              <p className="text-sm uppercase tracking-widest text-steel-gray font-medium mb-6">
                Early bird pricing ends in
              </p>
              
              <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-8">
                {[
                  { value: timeLeft.days, label: "Days" },
                  { value: timeLeft.hours, label: "Hours" },
                  { value: timeLeft.minutes, label: "Mins" },
                  { value: timeLeft.seconds, label: "Secs" },
                ].map((unit) => (
                  <div key={unit.label} className="bg-dark-gray rounded-xl p-3 sm:p-6 border border-white/[0.08]">
                    <motion.div
                      key={unit.value}
                      className="font-stat text-2xl sm:text-4xl md:text-5xl text-racing-gold"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {String(unit.value).padStart(2, "0")}
                    </motion.div>
                    <div className="text-xs text-steel-gray uppercase tracking-wide mt-2">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-steel-gray">
                After this, price goes back to ₹18,000
              </p>
            </div>

            {/* Guarantee */}
            <div className="mt-6 p-6 bg-light-gray rounded-xl border border-white/[0.08] text-center">
              <p className="font-heading font-bold text-white mb-2">
                100% Money-Back Guarantee
              </p>
              <p className="text-sm text-steel-gray">
                Not satisfied? Get a full refund within 24 hours of the first day. No questions asked.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingSessionSection;
