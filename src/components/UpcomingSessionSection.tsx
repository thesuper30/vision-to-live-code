import { MapPin, Calendar, Users } from "lucide-react";
import CountdownTimer from "./CountdownTimer";

const UpcomingSessionSection = () => {
  // Set target date to 15 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 15);

  return (
    <section className="section-dark relative overflow-hidden">
      {/* Speed Lines Background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -5deg,
              transparent,
              transparent 80px,
              hsl(195 100% 45%) 80px,
              hsl(195 100% 45%) 82px
            )`,
          }}
        />
      </div>

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-pre-heading mb-4 block">NEXT SESSION</span>
            <h2 className="text-white mb-6">
              LEVEL 1 & 2 <span className="text-racing-gold">TRACK SCHOOL</span>
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-electric-cyan flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-lg">
                    February 24-25, 2026
                  </div>
                  <div className="font-body text-steel-gray text-sm">
                    2 Days • 8:00 AM - 5:00 PM
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-electric-cyan flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-lg">
                    Madras Motor Race Track (MMRT)
                  </div>
                  <div className="font-body text-steel-gray text-sm">
                    Irungattukottai, Chennai
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-racing-gold flex items-center justify-center">
                  <Users className="w-6 h-6 text-racing-black" />
                </div>
                <div>
                  <div className="font-heading font-bold text-racing-gold text-lg">
                    Only 4 Spots Left!
                  </div>
                  <div className="font-body text-steel-gray text-sm">
                    8 of 12 spots booked
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-dark-gray p-6 border-l-4 border-racing-gold mb-8">
              <div className="flex items-end gap-4">
                <div>
                  <span className="font-body text-sm text-steel-gray line-through">
                    ₹29,999
                  </span>
                  <div className="font-stat text-4xl text-racing-gold">₹24,999</div>
                </div>
                <span className="bg-success text-white font-heading font-bold text-xs uppercase px-3 py-1 mb-2">
                  SAVE ₹5,000
                </span>
              </div>
              <p className="font-body text-sm text-steel-gray mt-2">
                Early bird pricing ends in 5 days. Includes bike rental, F&B, and certification.
              </p>
            </div>

            <a href="#book" className="btn-accent">
              Reserve Your Spot Now
            </a>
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
