import { motion } from "framer-motion";
import { ArrowRight, Clock, Users, Hexagon } from "lucide-react";
import { ShimmerEffect } from "./animations";

interface ProgramCardProps {
  title: string;
  description: string;
  price: string;
  earlyBird?: string;
  duration: string;
  level: string;
  image: string;
  featured?: boolean;
}

const ProgramCard = ({
  title,
  description,
  price,
  earlyBird,
  duration,
  level,
  image,
  featured = false,
}: ProgramCardProps) => {
  return (
    <motion.div
      className={`group relative bg-dark-gray rounded-2xl overflow-hidden transition-all duration-500 border-2 ${
        featured 
          ? "border-racing-gold shadow-glow-gold" 
          : "border-transparent hover:border-electric-cyan/50"
      }`}
      whileHover={{ y: -10 }}
    >
      {/* Shimmer Effect */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <ShimmerEffect />
      </div>

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-gray via-dark-gray/50 to-transparent" />
        
        {/* Level Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-electric-cyan/90 backdrop-blur-sm text-white font-heading font-semibold text-xs uppercase tracking-wide">
            <Hexagon className="w-3 h-3" />
            {level}
          </span>
        </div>
        
        {featured && (
          <motion.div 
            className="absolute top-4 right-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="px-3 py-1.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-wide shadow-lg">
              ⭐ Popular
            </span>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-electric-cyan transition-colors">
          {title}
        </h4>
        <p className="font-body text-steel-gray text-sm leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-5 text-steel-gray/80">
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
        <div className="flex items-center justify-between pt-5 border-t border-white/10">
          <div>
            {earlyBird && (
              <span className="font-body text-xs text-steel-gray/60 line-through block">
                {price}
              </span>
            )}
            <div className="font-stat text-2xl text-gradient-gold">
              {earlyBird || price}
            </div>
            {earlyBird && (
              <span className="font-body text-xs text-electric-cyan">Early Bird</span>
            )}
          </div>
          <motion.a
            href="#book"
            className="inline-flex items-center gap-2 font-heading font-semibold text-sm uppercase text-white hover:text-electric-cyan transition-all group/link"
            whileHover={{ x: 4 }}
          >
            Learn More
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgramCard;
