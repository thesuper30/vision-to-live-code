import { MapPin, Calendar, Users, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import CountdownTimer from "./CountdownTimer";

const UpcomingSessionSection = () => {
  // Set target date to 15 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 15);

  return (
    <section className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 backdrop-blur-sm text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-4 h-4" />
              Next Session
            </div>
            
            <h2 className="text-white mb-8">
              LEVEL 1 & 2 <span className="text-gradient-gold">TRACK SCHOOL</span>
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-lg">
                    February 24-25, 2026
                  </div>
                  <div className="font-body text-steel-gray/80 text-sm">
                    2 Days • 8:00 AM - 5:00 PM
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-lg">
                    Madras Motor Race Track (MMRT)
                  </div>
                  <div className="font-body text-steel-gray/80 text-sm">
                    Irungattukottai, Chennai
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-racing-gold/10 backdrop-blur-sm border border-racing-gold/30">
                <div className="w-12 h-12 bg-gradient-to-br from-racing-gold to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-racing-gold text-lg">
                    Only 4 Spots Left!
                  </div>
                  <div className="font-body text-steel-gray/80 text-sm">
                    8 of 12 spots booked
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
              <div className="flex items-end gap-4 mb-3">
                <div>
                  <span className="font-body text-sm text-steel-gray/60 line-through">
                    ₹29,999
                  </span>
                  <div className="font-stat text-4xl text-gradient-gold">₹24,999</div>
                </div>
                <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-heading font-bold text-xs uppercase px-3 py-1.5 rounded-full mb-2 shadow-lg">
                  SAVE ₹5,000
                </span>
              </div>
              <p className="font-body text-sm text-steel-gray/70">
                Early bird pricing ends in 5 days. Includes bike rental, F&B, and certification.
              </p>
            </div>

            <Link to="/contact" className="btn-accent">
              Reserve Your Spot Now
            </Link>
          </div>

          {/* Right - Countdown */}
          <div>
            <CountdownTimer targetDate={targetDate} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingSessionSection;