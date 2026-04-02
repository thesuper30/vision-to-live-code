import { Play } from "lucide-react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import action1 from "@/assets/gallery/action-1.jpg";

const mentors = [
  { name: "Rajesh Kumar", title: "Head Coach & Founder", image: coach1 },
  { name: "Arjun Sharma", title: "Senior Racing Instructor", image: coach2 },
  { name: "Priya Nair", title: "Advanced Techniques Coach", image: coach3 },
  { name: "Vikram Singh", title: "Track Day Director", image: action1 },
];

const Documentaries = () => {
  return (
    <section className="py-16 lg:py-20 bg-racing-black">
      <div className="racing-container">
        <div className="mb-10">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase tracking-wide">
            Hear Your Mentors
          </h2>
          <div className="w-16 h-1 bg-racing-gold mt-3" />
        </div>

        {/* Horizontal reels-style strip */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-4 md:overflow-visible">
          {mentors.map((mentor) => (
            <div
              key={mentor.name}
              className="flex-shrink-0 w-[75vw] sm:w-[45vw] md:w-auto snap-start relative rounded-2xl overflow-hidden group cursor-pointer border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            >
              <div className="aspect-[3/5] relative">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/90 via-racing-black/20 to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-racing-gold/90 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    <Play className="w-6 h-6 text-racing-black fill-racing-black ml-0.5" />
                  </div>
                </div>

                {/* Name + Title at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-heading font-bold text-lg text-white uppercase group-hover:text-racing-gold transition-colors truncate">
                    {mentor.name}
                  </h3>
                  <p className="text-electric-cyan text-xs font-medium truncate">{mentor.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Documentaries;
