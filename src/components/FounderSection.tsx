import { Award, Flag, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import founderAsset from "@/assets/abhishek-vasudev.jpeg.asset.json";
const founderImage = founderAsset.url;

const achievements = [
  { icon: Award, label: "Multiple National Championship titles" },
  { icon: Flag, label: "Certified Professional Racer" },
  { icon: Users, label: "Trained 7,000+ riders across India" },
  { icon: Star, label: "50+ National Champions produced" },
];

const FounderSection = () => {
  return (
    <section id="founder" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />

      <div className="racing-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-white">
            MEET THE <span className="text-racing-gold">FOUNDER</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Founder Image */}
          <div className="relative flex justify-center">
            <div className="absolute -inset-4 bg-gradient-to-br from-racing-gold/20 to-electric-cyan/20 rounded-3xl blur-2xl" />
            <img
              src={founderImage}
              alt="Abhishek Vasudev – Founder of Mad Rabbit Racing"
              className="relative w-full max-w-md h-auto rounded-2xl shadow-2xl object-cover aspect-[3/4]"
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-[calc(28rem-3rem)] bg-racing-black/80 backdrop-blur-md rounded-xl p-4 text-center">
              <h4 className="font-heading font-bold text-xl text-white">Abhishek Vasudev</h4>
              <p className="font-body text-electric-cyan text-sm font-medium">Founder & Head Coach, Mad Rabbit Racing</p>
            </div>
          </div>

          {/* Founder Story */}
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-bold text-2xl text-white mb-4">
                From Aspiring Rider to <span className="text-racing-gold">Racing Champion</span>
              </h3>
              <div className="space-y-4 font-body text-medium-gray leading-relaxed">
                <p>
                  With over 15 years of racing and coaching experience, Abhishek is an 8-time National Champion and the driving force behind Mad Rabbit Racing. His vision and expertise form the foundation of the academy, shaping how riders are trained, mentored, and developed for competitive success.
                </p>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white shadow-sm border border-steel-gray/10"
                >
                  <div className="w-9 h-9 rounded-lg bg-racing-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className="w-5 h-5 text-racing-gold" />
                  </div>
                  <span className="font-body text-sm text-racing-black font-medium leading-snug">{item.label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase tracking-wider hover:bg-racing-gold/90 transition-colors"
              >
                Know More About Mad Rabbit Racing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
