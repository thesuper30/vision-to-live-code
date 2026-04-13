import { Link } from "react-router-dom";
import CoachCarousel from "@/components/CoachCarousel";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const trainers = [
  { name: "Abhishek Vasudev", title: "Chief Trainer", image: coach1, bio: "With over 15 years of racing and coaching experience, Abhishek is an 8-time National Champion and the driving force behind Mad Rabbit Racing. His vision and expertise form the foundation of the academy, shaping how riders are trained, mentored, and developed for competitive success." },
  { name: "Savion Sabu", title: "Trainer", image: coach2, bio: "At just 18, Savion represents the next generation of racing talent. A 3-time National Vice Champion, he has competed in prestigious platforms like MSBK and the Thailand Talent Cup. A proud product of the academy, he embodies its philosophy of growth and progression." },
  { name: "Mohamed Mikail", title: "Trainer", image: coach3, bio: "A 2-time National Champion, Mikail brings elite-level experience to the team. Having competed in the Asia Talent Cup and participated in Red Bull Rookies Cup selections, he is also a track record holder at both Madras International Circuit and Kari Motor Speedway." },
  { name: "Sachin Jothees", title: "Trainer", image: coach1, bio: "Young, ambitious, and incredibly quick, Sachin has taken his talent to the international stage by competing in the ADAC Junior Cup in Europe. His hunger to improve and push limits makes him an inspiring mentor for upcoming racers." },
  { name: "AS James", title: "Trainer", image: coach2, bio: "Known for his aggressive and fearless riding style, James is a multiple podium finisher competing on some of the fastest race machines in the country, including the Honda NSF 250R. His intensity and racecraft bring a competitive edge to the academy." },
  { name: "Ajay Ramanan", title: "Classroom Instructor", image: coach3, bio: "With over 15 years of teaching experience, Ajay plays a key role in building the theoretical foundation for riders, ensuring they understand the science and strategy behind racing." },
  { name: "Bernard Mascarenhas", title: "Classroom Instructor", image: coach1, bio: "Bernard brings extensive classroom experience, helping riders connect technical knowledge with on-track performance, and reinforcing the importance of discipline, awareness, and race intelligence." },
];

const CoachesSection = () => {
  return (
    <section id="team" className="py-20 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Expert Instructors
          </p>
          <h2 className="text-white mb-4">
            Expert <span className="text-electric-cyan">Trainers</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Learn from national champions who've competed at the highest levels and now dedicate themselves to developing the next generation.
          </p>
        </div>

        <CoachCarousel coaches={trainers} />

        <div className="text-center mt-10">
          <Link to="/about#coaches" className="btn-secondary">
            Meet The Full Team
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;
