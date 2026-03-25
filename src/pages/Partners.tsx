import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import trackHero from "@/assets/track-mmrt.jpg";

import tvsRacingLogo from "@/assets/logos/tvs-racing.png";
import mrfTyresLogo from "@/assets/logos/mrf-tyres.jpg";
import motulLogo from "@/assets/logos/motul.png";
import akrapovicLogo from "@/assets/logos/akrapovic.png";
import daineseLogo from "@/assets/logos/dainese.png";
import goproLogo from "@/assets/logos/gopro.png";
import raceDynamicsLogo from "@/assets/logos/race-dynamics.png";
import kariSpeedwayLogo from "@/assets/logos/kari-speedway.png";
import pirelliLogo from "@/assets/logos/pirelli.png";
import alpinestarsLogo from "@/assets/logos/alpinestars.jpg";

const partners = [
  { name: "TVS Racing", logo: tvsRacingLogo, type: "Title Sponsor" },
  { name: "MRF Tyres", logo: mrfTyresLogo, type: "Technical Partner" },
  { name: "Motul", logo: motulLogo, type: "Technical Partner" },
  { name: "Alpinestars", logo: alpinestarsLogo, type: "Gear Partner" },
  { name: "Pirelli", logo: pirelliLogo, type: "Technical Partner" },
  { name: "Akrapovic", logo: akrapovicLogo, type: "Technical Partner" },
  { name: "Dainese", logo: daineseLogo, type: "Gear Partner" },
  { name: "GoPro", logo: goproLogo, type: "Media Partner" },
  { name: "Race Dynamics", logo: raceDynamicsLogo, type: "Technical Partner" },
  { name: "Kari Speedway", logo: kariSpeedwayLogo, type: "Track Partner" },
];

const Partners = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center">
          <img src={trackHero} alt="Racing track" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-racing-black/60" />
          <div className="racing-container relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-white mb-4">Our Partners</h1>
              <p className="font-body text-xl text-steel-gray leading-relaxed">
                We ride alongside the best. Our partners share our passion for precision, performance, and the track.
              </p>
            </div>
          </div>
        </section>

        {/* Partners Grid */}
        <section className="py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">OUR NETWORK</p>
              <h2 className="text-white">Trusted <span className="text-racing-gold">Partners</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {partners.map((p) => (
                <div key={p.name} className="bg-light-gray rounded-xl border border-white/[0.08] p-6 flex flex-col items-center text-center hover:border-racing-gold/30 transition-all">
                  <div className="h-20 flex items-center justify-center mb-4">
                    <img src={p.logo} alt={p.name} className="h-16 w-auto max-w-[140px] object-contain rounded" />
                  </div>
                  <h4 className="font-heading font-bold text-white text-lg mb-1">{p.name}</h4>
                  <span className="text-xs font-medium text-racing-gold uppercase">{p.type}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-racing-black">
          <div className="racing-container text-center">
            <h2 className="text-white mb-4">Want to Partner <span className="text-racing-gold">With Us?</span></h2>
            <p className="font-body text-steel-gray max-w-xl mx-auto mb-8">
              Join India's premier racing academy as a partner and reach a passionate motorsport community.
            </p>
            <Link to="/become-a-partner" className="btn-primary">
              Become a Partner <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partners;
