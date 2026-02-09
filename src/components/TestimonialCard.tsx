import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  program: string;
  rating: number;
  image: string;
}

const TestimonialCard = ({ quote, name, program, rating, image }: TestimonialCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-premium hover:shadow-premium-lg transition-all duration-400 relative overflow-hidden group">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-electric-cyan to-racing-gold" />
      
      {/* Quote Icon */}
      <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center mb-6">
        <Quote className="w-6 h-6 text-electric-cyan" />
      </div>

      {/* Quote Text */}
      <p className="font-body text-lg text-dark-gray leading-relaxed mb-6">
        "{quote}"
      </p>

      {/* Rating */}
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "fill-racing-gold text-racing-gold" : "fill-steel-gray/20 text-steel-gray/20"
            }`}
          />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-4 pt-6 border-t border-steel-gray/10">
        <img
          src={image}
          alt={name}
          className="w-14 h-14 rounded-xl object-cover ring-2 ring-racing-gold/30"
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