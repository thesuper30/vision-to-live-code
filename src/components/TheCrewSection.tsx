import { Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const crew = [
  { name: "Abhishek Vasudev", role: "Chief Trainer", initials: "AV", hue: 45 },
  { name: "Savion Sabu", role: "Trainer", initials: "SS", hue: 200 },
  { name: "Mohamed Mikail", role: "Trainer", initials: "MM", hue: 160 },
  { name: "Sachin Jothees", role: "Trainer", initials: "SJ", hue: 280 },
  { name: "AS James", role: "Trainer", initials: "AJ", hue: 20 },
  { name: "Ajay Ramanan", role: "Classroom Instructor", initials: "AR", hue: 340 },
  { name: "Bernard Mascarenhas", role: "Classroom Instructor", initials: "BM", hue: 120 },
];

const TheCrewSection = () => (
  <section className="py-16 lg:py-24 bg-dark-gray">
    <div className="racing-container">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
        <div>
          <p className="text-pre-heading mb-3">BEHIND THE SCENES</p>
          <h2 className="text-white font-heading font-bold text-2xl md:text-3xl uppercase">
            The <span className="text-racing-gold">Crew</span>
          </h2>
        </div>
        <div className="w-16 h-16 rounded-full bg-racing-gold/10 flex items-center justify-center">
          <Users className="w-8 h-8 text-racing-gold" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {crew.map((member) => (
          <div
            key={member.name}
            className="flex items-center gap-4 bg-light-gray rounded-2xl px-5 py-4 border border-white/[0.06]"
          >
            <Avatar className="h-12 w-12 shrink-0">
              <AvatarImage src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(member.name)}&backgroundColor=${member.hue.toString(16).padStart(2, "0")}4030`} alt={member.name} />
              <AvatarFallback
                className="text-sm font-bold text-white"
                style={{ backgroundColor: `hsl(${member.hue}, 50%, 35%)` }}
              >
                {member.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm leading-tight truncate">{member.name}</p>
              <p className="text-steel-gray text-xs mt-0.5 truncate">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TheCrewSection;
