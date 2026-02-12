import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RacingTeamHero from "@/components/racing-team/RacingTeamHero";
import CoachesSection from "@/components/CoachesSection";
import ProgramCards from "@/components/racing-team/ProgramCards";
import ChampionshipsTable from "@/components/racing-team/ChampionshipsTable";
import RacingGalleryCategories from "@/components/racing-team/RacingGalleryCategories";
import RacingTeamCTA from "@/components/racing-team/RacingTeamCTA";

const RacingTeam = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <RacingTeamHero />
        <CoachesSection />
        <ProgramCards />
        <ChampionshipsTable />
        <RacingGalleryCategories />
        <RacingTeamCTA />
      </main>
      <Footer />
    </div>
  );
};

export default RacingTeam;
