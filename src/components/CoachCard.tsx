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
    <div className="group bg-white border-[3px] border-racing-black overflow-hidden shadow-[8px_8px_0px_hsl(0,0%,0%,0.1)] transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[12px_12px_0px_hsl(195,100%,45%,0.3)]">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden border-b-4 border-racing-gold">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Achievement Badge */}
        <div className="absolute top-4 right-4 w-12 h-12 bg-racing-gold rounded-full border-2 border-white flex items-center justify-center">
          <Trophy className="w-6 h-6 text-racing-black" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="font-heading font-bold text-2xl text-racing-black mb-1">{name}</h4>
        <p className="font-body text-electric-cyan font-medium mb-4">{title}</p>

        {/* Stats */}
        <div className="flex gap-6 mt-4">
          <div>
            <div className="font-stat text-2xl text-racing-gold">{championships}</div>
            <div className="font-body text-xs uppercase tracking-wider text-medium-gray">
              Championships
            </div>
          </div>
          <div>
            <div className="font-stat text-2xl text-racing-gold">{podiums}+</div>
            <div className="font-body text-xs uppercase tracking-wider text-medium-gray">
              Podiums
            </div>
          </div>
          <div>
            <div className="font-stat text-2xl text-racing-gold">{experience}+</div>
            <div className="font-body text-xs uppercase tracking-wider text-medium-gray">
              Yrs Exp
            </div>
          </div>
        </div>

        {/* CTA - appears on hover */}
        <div className="mt-6 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <a href="#" className="btn-secondary w-full justify-center text-sm py-3">
            View Full Profile
          </a>
        </div>
      </div>
    </div>
  );
};

export default CoachCard;
