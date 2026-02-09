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
      className={`group bg-white border-[3px] border-racing-black overflow-hidden transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_hsl(195,100%,45%,0.2)] ${
        featured ? "border-t-[6px] border-t-racing-gold" : ""
      }`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-electric-cyan text-white font-heading font-semibold text-xs uppercase px-3 py-1">
            {level}
          </span>
        </div>
        {featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-3 py-1">
              Popular
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="font-heading font-bold text-2xl text-racing-black mb-2">
          {title}
        </h4>
        <p className="font-body text-dark-gray text-sm leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-medium-gray">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span className="font-body text-sm">{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span className="font-body text-sm">Limited Batch</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-light-gray">
          <div>
            <span className="font-body text-xs text-medium-gray uppercase">Starting from</span>
            <div className="font-stat text-2xl text-racing-gold">{price}</div>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-2 font-heading font-semibold text-sm uppercase text-racing-black hover:text-electric-cyan transition-colors group/link"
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
