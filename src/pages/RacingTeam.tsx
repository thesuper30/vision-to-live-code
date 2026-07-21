import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import ChampionshipsTable from "@/components/racing-team/ChampionshipsTable";
import RacingGalleryCategories from "@/components/racing-team/RacingGalleryCategories";
import RacingTeamCTA from "@/components/racing-team/RacingTeamCTA";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import trackHero from "@/assets/track-hero.jpg";
import coach1 from "@/assets/coach-1.jpg";
import abhishekImg from "@/assets/trainers/abhishek.jpg.asset.json";
import ajayImg from "@/assets/trainers/ajay.jpg.asset.json";
import jamesImg from "@/assets/trainers/james.jpg.asset.json";
import mikailImg from "@/assets/trainers/mikail.jpg.asset.json";
import sachinImg from "@/assets/trainers/sachin.jpg.asset.json";
import savionImg from "@/assets/trainers/savion.png.asset.json";
import { ArrowRight, Clock } from "lucide-react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Abhishek Vasudev",
    role: "Chief Trainer",
    image: abhishekImg.url,
    highlights: ["8x National Champion", "15+ Years", "Founder"],
  },
  {
    name: "Savion Sabu",
    role: "Trainer",
    image: savionImg.url,
    highlights: ["3x Vice Champion", "MSBK", "Thailand Talent Cup"],
  },
  {
    name: "Mohamed Mikail",
    role: "Trainer",
    image: mikailImg.url,
    highlights: ["2x National Champion", "Asia Talent Cup", "Track Record Holder"],
  },
  {
    name: "Sachin Jothees",
    role: "Trainer",
    image: sachinImg.url,
    highlights: ["ADAC Junior Cup", "International Racer", "Rising Star"],
  },
  {
    name: "AS James",
    role: "Trainer",
    image: jamesImg.url,
    highlights: ["Multiple Podiums", "Honda NSF 250R", "Aggressive Style"],
  },
  {
    name: "Ajay Ramanan",
    role: "Classroom Instructor",
    image: ajayImg.url,
    highlights: ["15+ Years Teaching", "Theory Expert", "Strategy"],
  },
  {
    name: "Bernard Mascarenhas",
    role: "Classroom Instructor",
    image: coach1,
    highlights: ["Technical Knowledge", "Race Intelligence", "Discipline"],
  },
];

const RacingTeam = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={trackHero}
          headline="Mad Rabbit Racing Team"
          subtitle="Participation in multiple national championship rounds annually. Event types: National Championships, Regional / Zonal Races, Private test sessions. Key circuits: Chennai, Coimbatore, Bangalore, and more."
          badge="RACING TEAM"
        />

        {/* Team Members — Program Card Style */}
        <section id="team" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-widest text-electric-cyan font-semibold mb-2">Our Team</p>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase">
                Meet The <span className="text-racing-gold">Team</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group relative rounded-2xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                >
                  <div className="relative h-[420px] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      width={400}
                      height={420}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-racing-black via-racing-black/40 to-transparent" />

                    {/* Bottom content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-heading font-bold text-xl text-white mb-1 group-hover:text-racing-gold transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-steel-gray text-sm mb-4">{member.role}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {member.highlights.map((h) => (
                          <span key={h} className="inline-flex items-center text-xs text-electric-cyan bg-electric-cyan/10 px-2.5 py-1 rounded-full">
                            {h}
                          </span>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-2 text-racing-gold font-heading font-semibold text-sm uppercase group-hover:gap-3 transition-all">
                        View Profile <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ChampionshipsTable />
        <RacingGalleryCategories />
        <WhatToWatch />
        <Documentaries />
        <RacingTeamCTA />
      </main>
      <Footer />
    </div>
  );
};

export default RacingTeam;
