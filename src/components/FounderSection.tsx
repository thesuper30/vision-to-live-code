import { Award, Flag, Users, Flame, Star } from "lucide-react";
import founderImage from "@/assets/founder.jpg";

const achievements = [
  { icon: Award, label: "Multiple National Championship titles" },
  { icon: Flag, label: "FMSCI Licensed Professional Racer" },
  { icon: Users, label: "Trained 7,000+ riders across India" },
  { icon: Star, label: "50+ National Champions produced" },
];

const FounderSection = () => {
  return (
    <section id="founder" className="py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />

      <div className="racing-container relative z-10">
        <div className="text-center mb-16">
          <span className="text-pre-heading mb-4 block">THE MAN BEHIND THE MISSION</span>
          <h2 className="text-racing-black">
            MEET THE <span className="text-gradient-gold">FOUNDER</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Founder Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-racing-gold/20 to-electric-cyan/20 rounded-3xl blur-2xl" />
            <img
              src={founderImage}
              alt="Abhishek Vasudev – Founder of Mad Rabbit Racing"
              className="relative w-full h-auto rounded-2xl shadow-2xl object-cover aspect-[3/4]"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-racing-black/80 backdrop-blur-md rounded-xl p-4">
              <h4 className="font-heading font-bold text-xl text-white">Abhishek Vasudev</h4>
              <p className="font-body text-electric-cyan text-sm font-medium">Founder & Head Coach, Mad Rabbit Racing</p>
            </div>
          </div>

          {/* Founder Story */}
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-bold text-2xl text-racing-black mb-4">
                From Street Rider to Racing Champion
              </h3>
              <div className="space-y-4 font-body text-medium-gray leading-relaxed">
                <p>
                  Abhishek Vasudev's journey into motorsport began on the streets of India, where his passion for two wheels was ignited at an early age. What started as weekend rides quickly evolved into a relentless pursuit of speed, precision, and mastery on the racetrack.
                </p>
                <p>
                  After years of competing at the national level — earning multiple championship titles, podium finishes, and an FMSCI racing license — Abhishek realized that India's motorsport ecosystem lacked structured, accessible training for aspiring riders. The gap between street riding and professional racing was vast, and few had the guidance to bridge it safely.
                </p>
                <p>
                  This realization became the spark behind <strong className="text-racing-black">Mad Rabbit Racing</strong>. Founded with the mission to democratize track training, the academy was built on Abhishek's core belief: every passionate rider deserves the chance to learn from the best, on real circuits, with world-class safety standards.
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

            {/* Coaching Philosophy */}
            <div className="bg-gradient-to-br from-racing-black to-dark-gray rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-racing-gold to-orange-500" />
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-6 h-6 text-racing-gold" />
                <h4 className="font-heading font-bold text-lg text-white">Coaching Philosophy</h4>
              </div>
              <p className="font-body text-steel-gray/80 leading-relaxed italic">
                "Racing isn't about recklessness — it's about control, precision, and pushing your limits safely. At Mad Rabbit Racing, we don't just teach people to go fast; we teach them to ride smart, respect the machine, and come back to the track better every single time."
              </p>
              <p className="font-body text-racing-gold text-sm mt-3 font-medium">— Abhishek Vasudev</p>
            </div>

            {/* Vision */}
            <div className="p-6 rounded-xl bg-electric-cyan/5 border border-electric-cyan/10">
              <h4 className="font-heading font-bold text-lg text-racing-black mb-2">Vision for the Future</h4>
              <p className="font-body text-medium-gray leading-relaxed">
                Abhishek envisions Mad Rabbit Racing as Asia's leading motorsport academy — a launchpad for India's next generation of world-class racers. His goal is to make professional-grade track training accessible to every rider in the country, fostering a culture of safety, skill, and competitive excellence in Indian motorsport.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
