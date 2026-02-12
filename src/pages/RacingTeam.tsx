import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RacingTeamHero from "@/components/racing-team/RacingTeamHero";
import StudentShowcase from "@/components/racing-team/StudentShowcase";
import ChampionshipsTable from "@/components/racing-team/ChampionshipsTable";
import WinnersMarquee from "@/components/racing-team/WinnersMarquee";
import RacingTeamGallery from "@/components/racing-team/RacingTeamGallery";
import RacingTeamCTA from "@/components/racing-team/RacingTeamCTA";

const RacingTeam = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <RacingTeamHero />
        <StudentShowcase />
        <ChampionshipsTable />
        <WinnersMarquee />
        <RacingTeamGallery />
        <RacingTeamCTA />
      </main>
      <Footer />
    </div>
  );
};

export default RacingTeam;
