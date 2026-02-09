import { Link } from "react-router-dom";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const coaches = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & Founder",
    credentials: "3x National Champion • 47 Podiums",
    experience: "15 Years",
    image: coach1,
  },
  {
    name: "Priya Menon",
    title: "Superbike Specialist",
    credentials: "International Racer • 28 Podiums",
    experience: "8 Years",
    image: coach2,
  },
  {
    name: "Arjun Singh",
    title: "Track Safety Expert",
    credentials: "Former MotoGP Marshal",
    experience: "10 Years",
    image: coach3,
  },
];

const CoachesSection = () => {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Expert Coaches
          </p>
          <h2 className="text-racing-black mb-4">
            Learn From National Champions
          </h2>
          <p className="font-body text-medium-gray max-w-xl mx-auto">
            Collectively won 6 national championships and trained over 2,500 riders
          </p>
        </div>

        {/* Coach Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {coaches.map((coach) => (
            <div
              key={coach.name}
              className="group bg-white rounded-xl overflow-hidden border border-steel-gray/20 hover:border-steel-gray/40 transition-all duration-300 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent" />
                
                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-electric-cyan font-semibold text-sm mb-1">
                    {coach.title}
                  </p>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">
                    {coach.name}
                  </h4>
                  <p className="text-white/80 text-sm mb-1">
                    {coach.credentials}
                  </p>
                  <p className="text-white/60 text-xs">
                    {coach.experience} Experience
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/about#coaches" className="btn-secondary">
            Meet The Full Team
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;
