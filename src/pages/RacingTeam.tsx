import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RacingTeamHero from "@/components/racing-team/RacingTeamHero";
import ProgramCards from "@/components/racing-team/ProgramCards";
import ChampionshipsTable from "@/components/racing-team/ChampionshipsTable";
import WinnersMarquee from "@/components/racing-team/WinnersMarquee";
import LocationSection from "@/components/racing-team/LocationSection";
import CertificateBadges from "@/components/racing-team/CertificateBadges";
import RaceGalleryPreview from "@/components/racing-team/RaceGalleryPreview";
import RacingTeamGallery from "@/components/racing-team/RacingTeamGallery";
import RacingTeamCTA from "@/components/racing-team/RacingTeamCTA";

const RacingTeam = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <RacingTeamHero />
        <ProgramCards />
        <ChampionshipsTable />
        <WinnersMarquee />
        <LocationSection />
        <CertificateBadges />
        <RaceGalleryPreview />
        <RacingTeamGallery />
        <RacingTeamCTA />
      </main>
      <Footer />
    </div>
  );
};

export default RacingTeam;
