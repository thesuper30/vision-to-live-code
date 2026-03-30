import { Trophy } from "lucide-react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const trainers = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & Founder",
    bio: "Multiple-time national champion with 15+ years of experience in professional motorcycle racing and coaching.",
    image: coach1,
    championships: 5,
    experience: 15,
  },
  {
    name: "Arjun Sharma",
    title: "Senior Racing Instructor",
    bio: "Specializes in advanced riding techniques and has coached over 500 riders from beginner to podium level.",
    image: coach2,
    championships: 3,
    experience: 8,
  },
  {
    name: "Priya Nair",
    title: "Advanced Techniques Coach",
    bio: "One of India's top female racing coaches, known for her precision-driven coaching approach.",
    image: coach3,
    championships: 2,
    experience: 6,
  },
];

const ExpertTrainers = () => {
  return (
    <section className="py-16 lg:py-24 bg-dark-gray">
      <div className="racing-container">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Learn from the Best
          </p>
          <h2 className="text-white">
            Expert <span className="text-racing-gold">Trainers</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 bg-racing-gold rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-racing-black" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h4 className="font-heading font-bold text-xl text-white">{trainer.name}</h4>
                  <p className="text-electric-cyan text-sm font-medium">{trainer.title}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-steel-gray text-sm leading-relaxed mb-4">{trainer.bio}</p>
                <div className="flex justify-between text-center border-t border-white/[0.08] pt-4">
                  <div>
                    <div className="font-stat text-xl text-racing-gold">{trainer.championships}</div>
                    <div className="text-[10px] text-steel-gray uppercase">Championships</div>
                  </div>
                  <div>
                    <div className="font-stat text-xl text-racing-gold">{trainer.experience}+</div>
                    <div className="text-[10px] text-steel-gray uppercase">Yrs Exp</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertTrainers;
