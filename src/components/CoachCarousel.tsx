import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Coach {
  name: string;
  title: string;
  image: string;
  bio: string;
}

const CoachCarousel = ({ coaches }: { coaches: Coach[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 320;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        onClick={() => scroll("left")}
        className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-gray text-electric-cyan flex items-center justify-center hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-gray text-electric-cyan flex items-center justify-center hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
      >
        {coaches.map((coach) => (
          <div
            key={coach.name}
            className="flex-shrink-0 w-[280px] snap-start rounded-2xl overflow-hidden bg-gradient-to-b from-racing-black to-dark-gray border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={coach.image}
                alt={coach.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-racing-black/90 via-racing-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h4 className="font-heading font-bold text-xl text-white">{coach.name}</h4>
                <p className="text-electric-cyan text-sm font-medium">{coach.title}</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-steel-gray text-sm leading-relaxed">{coach.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoachCarousel;
