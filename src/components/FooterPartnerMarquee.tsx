import { motion } from "framer-motion";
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

const logos = [
  { name: "TVS Racing", src: tvsRacingLogo },
  { name: "MRF Tyres", src: mrfTyresLogo },
  { name: "Motul", src: motulLogo },
  { name: "Akrapovic", src: akrapovicLogo },
  { name: "Dainese", src: daineseLogo },
  { name: "GoPro", src: goproLogo },
  { name: "Race Dynamics", src: raceDynamicsLogo },
  { name: "Kari Speedway", src: kariSpeedwayLogo },
  { name: "Pirelli", src: pirelliLogo },
  { name: "Alpinestars", src: alpinestarsLogo },
];

const FooterPartnerMarquee = () => {
  const allLogos = [...logos, ...logos];

  return (
    <div className="py-6 border-t border-white/[0.08] overflow-hidden">
      <div className="racing-container">
        <div className="flex items-center gap-6">
          {/* Our Partners label + divider */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <span className="font-heading font-bold text-xs uppercase tracking-widest text-steel-gray whitespace-nowrap [writing-mode:vertical-lr] rotate-180">
              Our Partners
            </span>
            <div className="w-px h-12 bg-white/20" />
          </div>

          {/* Scrolling carousel */}
          <div className="overflow-hidden flex-1">
            <motion.div
              className="flex gap-12 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {allLogos.map((logo, i) => (
                <img
                  key={`${logo.name}-${i}`}
                  src={logo.src}
                  alt={logo.name}
                  width={100}
                  height={32}
                  loading="lazy"
                  className="h-8 w-auto max-w-[100px] object-contain flex-shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterPartnerMarquee;
