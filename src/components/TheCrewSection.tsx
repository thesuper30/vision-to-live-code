import { Users } from "lucide-react";

const roles = [
  "Abhishek Vasudev — Chief Trainer",
  "Savion Sabu — Trainer",
  "Mohamed Mikail — Trainer",
  "Sachin Jothees — Trainer",
  "AS James — Trainer",
  "Ajay Ramanan — Classroom Instructor",
  "Bernard Mascarenhas — Classroom Instructor",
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

      <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
        {roles.map((role, i) => (
          <div
            key={`${role}-${i}`}
            className="bg-light-gray border border-white/[0.06] rounded-xl px-6 py-4 text-white text-sm font-medium"
          >
            {role}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TheCrewSection;
