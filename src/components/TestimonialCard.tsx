import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  program: string;
  rating: number;
  image: string;
}

const TestimonialCard = ({ quote, name, program, rating, image }: TestimonialCardProps) => {
  return (
    <div className="bg-white border-l-[6px] border-l-electric-cyan border-[3px] border-racing-black p-8 shadow-[8px_8px_0px_hsl(0,0%,0%,0.1)]">
      {/* Quote Mark */}
      <div className="text-racing-gold text-6xl font-heading opacity-30 leading-none mb-4">
        "
      </div>

      {/* Quote Text */}
      <p className="font-body text-lg italic text-dark-gray leading-relaxed mb-6">
        {quote}
      </p>

      {/* Rating */}
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "fill-racing-gold text-racing-gold" : "fill-light-gray text-light-gray"
            }`}
          />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-4 pt-6 border-t border-light-gray">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-[3px] border-racing-gold"
        />
        <div>
          <div className="font-heading font-bold text-lg text-racing-black">{name}</div>
          <div className="font-body text-sm text-electric-cyan">{program}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
