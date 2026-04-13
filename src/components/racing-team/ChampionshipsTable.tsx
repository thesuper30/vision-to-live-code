import { Flag, Award } from "lucide-react";

const championships = [
  { year: "2025", event: "National Championship", position: "1st Place", racer: "Team Mad Rabbit" },
  { year: "2025", event: "National Championship", position: "Multiple Podiums", racer: "Mad Rabbit Riders" },
  { year: "2024", event: "National Championship Rounds", position: "Multiple Podiums", racer: "Team Mad Rabbit" },
  { year: "2024", event: "Academy to Racing Transition", position: "Successful", racer: "Academy Graduates" },
  { year: "2023", event: "National Championship", position: "Consistent Improvement", racer: "Team Mad Rabbit" },
];

const ChampionshipsTable = () => {
  return (
    <section id="championships" className="section-accent">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Flag className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Championships & Achievements</span>
          </div>
          <h2 className="text-foreground mb-4">Our Victories</h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            A track record of success at national and regional championships
          </p>
        </div>

        <div className="racing-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-racing-black">
                <tr>
                  <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase text-racing-gold">Year</th>
                  <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase text-racing-gold">Event</th>
                  <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase text-racing-gold">Position</th>
                  <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase text-racing-gold">Racer</th>
                </tr>
              </thead>
              <tbody>
                {championships.map((item, index) => (
                  <tr key={index} className="border-b border-white/[0.06] hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-6 font-stat text-foreground">{item.year}</td>
                    <td className="py-4 px-6 text-foreground">{item.event}</td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-racing-gold/15 text-racing-gold rounded-full text-sm font-semibold border border-racing-gold/20">
                        <Award className="w-4 h-4" />
                        {item.position}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-steel-gray">{item.racer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChampionshipsTable;
