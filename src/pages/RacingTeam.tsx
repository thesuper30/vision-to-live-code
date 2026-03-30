import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import CoachesSection from "@/components/CoachesSection";
import ProgramCards from "@/components/racing-team/ProgramCards";
import ChampionshipsTable from "@/components/racing-team/ChampionshipsTable";
import RacingGalleryCategories from "@/components/racing-team/RacingGalleryCategories";
import RacingTeamCTA from "@/components/racing-team/RacingTeamCTA";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import trackHero from "@/assets/track-hero.jpg";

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
          subtitle="India's premier racing team — developing champions and pushing the limits of motorsport excellence."
          badge="RACING TEAM"
        />
        <CoachesSection />
        <ProgramCards />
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
