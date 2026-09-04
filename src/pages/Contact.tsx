import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import trackHero from "@/assets/track-hero.jpg";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={trackHero}
          headline="Get In Touch — Join Our Racing Team"
          subtitle="Have questions? Ready to book? Our team is here to help you start your racing journey."
          badge="CONTACT"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
