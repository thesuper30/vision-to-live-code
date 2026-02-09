import { ArrowRight, Clock, Users } from "lucide-react";

interface ProgramCardProps {
  title: string;
  description: string;
  price: string;
  duration: string;
  level: string;
  image: string;
  featured?: boolean;
}

const ProgramCard = ({
  title,
  description,
  price,
  duration,
  level,
  image,
  featured = false,
}: ProgramCardProps) => {
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 shadow-premium hover:shadow-premium-xl ${
        featured ? "ring-2 ring-racing-gold" : "border border-steel-gray/20"
      }`}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-racing-black/60 via-transparent to-transparent" />
        
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 rounded-full bg-electric-cyan/90 backdrop-blur-sm text-white font-heading font-semibold text-xs uppercase tracking-wide">
            {level}
          </span>
        </div>
        {featured && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-wide shadow-lg">
              ⭐ Popular
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="font-heading font-bold text-xl text-racing-black mb-2 group-hover:text-electric-cyan transition-colors">
          {title}
        </h4>
        <p className="font-body text-medium-gray text-sm leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-5 text-medium-gray">
          <div className="flex items-center gap-1.5 text-sm">
            <Clock className="w-4 h-4 text-electric-cyan" />
            <span className="font-body">{duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <Users className="w-4 h-4 text-electric-cyan" />
            <span className="font-body">Limited Batch</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-5 border-t border-steel-gray/10">
          <div>
            <span className="font-body text-xs text-medium-gray uppercase tracking-wide">Starting from</span>
            <div className="font-stat text-2xl text-gradient-gold">{price}</div>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-2 font-heading font-semibold text-sm uppercase text-racing-black hover:text-electric-cyan transition-all group/link"
          >
            Learn More
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;