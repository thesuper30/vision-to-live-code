import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Trophy, Medal, Target, Users, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import winner1 from "@/assets/winners/winner-1.jpg";
import winner2 from "@/assets/winners/winner-2.jpg";
import winner3 from "@/assets/winners/winner-3.jpg";
import winner4 from "@/assets/winners/winner-4.jpg";
import winner5 from "@/assets/winners/winner-5.jpg";
import winner6 from "@/assets/winners/winner-6.jpg";
import winner7 from "@/assets/winners/winner-7.jpg";
import winner8 from "@/assets/winners/winner-8.jpg";
import winner9 from "@/assets/winners/winner-9.jpg";

const racers = [
  {
    name: "Amit Sharma",
    title: "2024 Rookie Champion",
    achievements: "National Champion • 12 Podiums",
    image: coach1,
  },
  {
    name: "Sneha Patel",
    title: "First Female Podium Finisher",
    achievements: "Regional Champion • 8 Podiums",
    image: coach2,
  },
  {
    name: "Karthik Reddy",
    title: "Superbike Division Leader",
    achievements: "2x Regional Champion • 15 Podiums",
    image: coach3,
  },
];

const championships = [
  { year: "2024", event: "National Rookie Championship", position: "1st Place", racer: "Amit Sharma" },
  { year: "2024", event: "Regional Superbike Series", position: "1st Place", racer: "Karthik Reddy" },
  { year: "2023", event: "Women's Racing Championship", position: "3rd Place", racer: "Sneha Patel" },
  { year: "2023", event: "National Championship Round 4", position: "2nd Place", racer: "Team Mad Rabbit" },
  { year: "2022", event: "Rookie of the Year", position: "Winner", racer: "Vikram Singh" },
];

const RacingTeam = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-racing-black text-white">
          <div className="racing-container text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Mad Rabbit Racing Team
            </p>
            <h1 className="text-white mb-6">
              From Students to <span className="text-electric-cyan">Champions</span>
            </h1>
            <p className="font-body text-lg text-steel-gray max-w-2xl mx-auto">
              Our racing team represents the pinnacle of what Mad Rabbit graduates can achieve. 
              Many started as complete beginners in our Level 1 program.
            </p>
          </div>
        </section>

        {/* Our Racers */}
        <section id="racers" className="py-20 bg-white scroll-mt-20">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
                Our Racers
              </p>
              <h2 className="text-racing-black mb-4">Meet The Team</h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                Graduates who've gone from training sessions to championship podiums
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {racers.map((racer) => (
                <div
                  key={racer.name}
                  className="group bg-white rounded-xl overflow-hidden border border-steel-gray/20 hover:border-electric-cyan/30 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={racer.image}
                      alt={racer.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Trophy className="w-8 h-8 text-racing-gold" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-electric-cyan font-semibold text-sm mb-1">{racer.title}</p>
                      <h4 className="font-heading font-bold text-xl text-white mb-2">{racer.name}</h4>
                      <p className="text-white/80 text-sm">{racer.achievements}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Championships */}
        <section id="championships" className="py-20 bg-light-gray scroll-mt-20">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
                Championships & Achievements
              </p>
              <h2 className="text-racing-black mb-4">Our Victories</h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                A track record of success at national and regional championships
              </p>
            </div>

            <div className="bg-white rounded-xl border border-steel-gray/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-racing-black text-white">
                    <tr>
                      <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase">Year</th>
                      <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase">Event</th>
                      <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase">Position</th>
                      <th className="text-left py-4 px-6 font-heading font-semibold text-sm uppercase">Racer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {championships.map((item, index) => (
                      <tr key={index} className="border-b border-steel-gray/10 hover:bg-light-gray/50">
                        <td className="py-4 px-6 font-stat text-racing-black">{item.year}</td>
                        <td className="py-4 px-6 text-racing-black">{item.event}</td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-electric-cyan/10 text-electric-cyan rounded-full text-sm font-semibold">
                            <Medal className="w-4 h-4" />
                            {item.position}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-medium-gray">{item.racer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Winners Gallery Marquee */}
        <section className="py-20 bg-white overflow-hidden">
          <div className="racing-container mb-10">
            <div className="text-center">
              <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
                Our Champions
              </p>
              <h2 className="text-racing-black mb-4">Winners Gallery</h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                Celebrating the achievements of our riders who completed their training with flying colors.
              </p>
            </div>
          </div>

          {/* Overlapping Stacked Scrolling Rows */}
          <div className="relative" style={{ height: "340px" }}>
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-20" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-20" />

            {/* Row 1 (back) - scrolls left */}
            <motion.div
              className="absolute top-0 left-0 flex gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              {[winner1, winner2, winner3, winner4, winner5, winner1, winner2, winner3, winner4, winner5].map((img, i) => (
                <div key={`r1-${i}`} className="flex-shrink-0 w-56 aspect-[4/3] rounded-xl overflow-hidden shadow-lg opacity-60">
                  <img src={img} alt={`Winner ${(i % 5) + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </motion.div>

            {/* Row 2 (front) - scrolls right, overlaps row 1 */}
            <motion.div
              className="absolute top-16 left-0 flex gap-4 z-10"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              {[winner6, winner7, winner8, winner9, winner1, winner6, winner7, winner8, winner9, winner1].map((img, i) => (
                <div key={`r2-${i}`} className="flex-shrink-0 w-64 aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border-2 border-white">
                  <img src={img} alt={`Winner ${(i % 5) + 6}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Join CTA */}
        <section id="join" className="py-20 bg-white scroll-mt-20">
          <div className="racing-container">
            <div className="bg-white rounded-2xl p-10 md:p-16 text-center border border-electric-cyan/20 shadow-sm">
              <Target className="w-12 h-12 text-electric-cyan mx-auto mb-6" />
              <h2 className="text-racing-black mb-4">Want to Join Our Racing Team?</h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto mb-8">
                Start with our training programs and prove yourself on the track. 
                Top performers get invited to join the official Mad Rabbit Racing Team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/programs" className="btn-primary">
                  Start Training
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-electric-cyan text-electric-cyan font-heading font-semibold text-sm uppercase tracking-wider hover:bg-electric-cyan/5 transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RacingTeam;
