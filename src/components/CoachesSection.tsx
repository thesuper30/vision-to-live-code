import CoachCarousel from "@/components/CoachCarousel";
import abhishekImg from "@/assets/trainers/abhishek.jpg.asset.json";
import ajayImg from "@/assets/trainers/ajay.jpg.asset.json";
import jamesImg from "@/assets/trainers/james.jpg.asset.json";
import mikailImg from "@/assets/trainers/mikail.jpg.asset.json";
import sachinImg from "@/assets/trainers/sachin.jpg.asset.json";
import savionImg from "@/assets/trainers/savion.png.asset.json";
import vishwadevImg from "@/assets/trainers/vishwadev-muraleedharan.png.asset.json";
import bernardImg from "@/assets/trainers/bernard-mascarenhas.png.asset.json";

const trainers = [
  { name: "Abhishek Vasudev", title: "Chief Trainer", image: abhishekImg.url, bio: "With over 15 years of racing and coaching experience, Abhishek is an 8-time National Champion and the driving force behind Mad Rabbit Racing. His vision and expertise form the foundation of the academy, shaping how riders are trained, mentored, and developed for competitive success." },
  { name: "Savion Sabu", title: "Trainer", image: savionImg.url, bio: "At just 18, Savion represents the next generation of racing talent. A 3-time National Vice Champion, he has competed in prestigious platforms like MSBK and the Thailand Talent Cup. A proud product of the academy, he embodies its philosophy of growth and progression." },
  { name: "Mohamed Mikail", title: "Trainer", image: mikailImg.url, bio: "A 2-time National Champion, Mikail brings elite-level experience to the team. Having competed in the Asia Talent Cup and participated in Red Bull Rookies Cup selections, he is also a track record holder at both Madras International Circuit and Kari Motor Speedway." },
  { name: "Sachin Jothees", title: "Trainer", image: sachinImg.url, bio: "Young, ambitious, and incredibly quick, Sachin has taken his talent to the international stage by competing in the ADAC Junior Cup in Europe. His hunger to improve and push limits makes him an inspiring mentor for upcoming racers." },
  { name: "AS James", title: "Trainer", image: jamesImg.url, bio: "Known for his aggressive and fearless riding style, James is a multiple podium finisher competing on some of the fastest race machines in the country, including the Honda NSF 250R. His intensity and racecraft bring a competitive edge to the academy." },
  { name: "Vishwadev Muraleedharan", title: "Classroom Instructor", image: vishwadevImg.url, bio: "A national champion and dedicated track coach, Vishwadev brings his racing pedigree and hands on coaching experience to every rider he trains. Crowned National Champion in 2015, he combines competitive instinct with a genuine passion for the sport, helping riders sharpen their skills and build the confidence to perform on track." },
  { name: "Ajay Ramanan", title: "Classroom Instructor", image: ajayImg.url, bio: "With over 15 years of teaching experience, Ajay plays a key role in building the theoretical foundation for riders, ensuring they understand the science and strategy behind racing." },
  { name: "Bernard Mascarenhas", title: "Classroom Instructor", image: bernardImg.url, bio: "Bernard brings extensive classroom experience, helping riders connect technical knowledge with on-track performance, and reinforcing the importance of discipline, awareness, and race intelligence." },
];

const CoachesSection = () => {
  return (
    <section id="team" className="py-20 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-14">
          <h2 className="text-white mb-4">
            Our Team <span className="text-electric-cyan">– Mad Rabbit Racing</span>
          </h2>
          <p className="font-body text-steel-gray max-w-3xl mx-auto">
            At Mad Rabbit Racing, our strength lies in our people, a team of racers, mentors, and educators who bring together experience, speed, and a deep passion for the sport.
          </p>
        </div>

        <CoachCarousel coaches={trainers} />

        <p className="font-body text-steel-gray max-w-3xl mx-auto text-center mt-10">
          Together, this team creates a complete ecosystem, combining experience, youth, technical knowledge, and real-world racing exposure, to guide every rider on their journey from learning to competing at the highest levels.
        </p>
      </div>
    </section>
  );
};

export default CoachesSection;
