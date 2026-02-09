import { Trophy } from "lucide-react";

interface CoachCardProps {
  name: string;
  title: string;
  image: string;
  championships: number;
  podiums: number;
  experience: number;
}

const CoachCard = ({ name, title, image, championships, podiums, experience }: CoachCardProps) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-xl transition-all duration-400 hover:-translate-y-2">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent" />
        
        {/* Achievement Badge */}
        <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-racing-gold to-racing-gold/80 rounded-xl flex items-center justify-center shadow-lg">
          <Trophy className="w-6 h-6 text-racing-black" />
        </div>
        
        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h4 className="font-heading font-bold text-2xl text-white mb-1">{name}</h4>
          <p className="font-body text-electric-cyan font-medium">{title}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="p-6 bg-gradient-to-r from-racing-black to-dark-gray">
        <div className="flex justify-between">
          <div className="text-center">
            <div className="font-stat text-2xl text-racing-gold">{championships}</div>
            <div className="font-body text-xs uppercase tracking-wider text-steel-gray">
              Championships
            </div>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-center">
            <div className="font-stat text-2xl text-racing-gold">{podiums}+</div>
            <div className="font-body text-xs uppercase tracking-wider text-steel-gray">
              Podiums
            </div>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-center">
            <div className="font-stat text-2xl text-racing-gold">{experience}+</div>
            <div className="font-body text-xs uppercase tracking-wider text-steel-gray">
              Yrs Exp
            </div>
          </div>
        </div>

        {/* CTA - appears on hover */}
        <div className="mt-5 pt-5 border-t border-white/10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <a href="#" className="block text-center font-heading font-semibold text-sm uppercase tracking-wide text-white hover:text-racing-gold transition-colors">
            View Full Profile →
          </a>
        </div>
      </div>
    </div>
  );
};

export default CoachCard;