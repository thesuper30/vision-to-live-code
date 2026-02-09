import { motion } from "framer-motion";

const motorsportLogos = [
  { name: "FMSCI", type: "Federation of Motor Sports Clubs of India" },
  { name: "MMRT", type: "Madras Motor Race Track" },
  { name: "TVS Racing", type: "Official Partner" },
  { name: "MRF Tyres", type: "Tyre Partner" },
  { name: "Motul", type: "Lubricant Partner" },
  { name: "Alpinestars", type: "Gear Partner" },
  { name: "Pirelli", type: "Performance Partner" },
  { name: "Akrapovic", type: "Exhaust Partner" },
  { name: "Dainese", type: "Safety Partner" },
  { name: "GoPro", type: "Technology Partner" },
  { name: "Race Dynamics", type: "Technical Partner" },
  { name: "Kari Speedway", type: "Track Partner" },
];

const LogoMarquee = () => {
  const firstRow = motorsportLogos.slice(0, 6);
  const secondRow = motorsportLogos.slice(6);

  return (
    <section className="py-16 bg-light-gray border-y border-steel-gray/10 overflow-hidden">
      <div className="racing-container mb-8">
        <p className="text-center text-sm uppercase tracking-widest text-medium-gray font-medium">
          Backed by the best in Indian motorsport
        </p>
      </div>

      {/* First Row - Left to Right */}
      <div className="relative mb-6">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-light-gray to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-light-gray to-transparent z-10" />
        
        <motion.div
          className="flex gap-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...firstRow, ...firstRow].map((logo, index) => (
            <div
              key={`row1-${index}`}
              className="flex-shrink-0 flex items-center gap-3 px-8 py-4 bg-white rounded-xl border border-steel-gray/10"
            >
              <div className="w-10 h-10 bg-racing-black/5 rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-racing-black text-sm">
                  {logo.name.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="font-heading font-bold text-racing-black text-sm whitespace-nowrap">
                  {logo.name}
                </div>
                <div className="text-xs text-medium-gray whitespace-nowrap">
                  {logo.type}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Second Row - Right to Left */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-light-gray to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-light-gray to-transparent z-10" />
        
        <motion.div
          className="flex gap-12"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[...secondRow, ...secondRow].map((logo, index) => (
            <div
              key={`row2-${index}`}
              className="flex-shrink-0 flex items-center gap-3 px-8 py-4 bg-white rounded-xl border border-steel-gray/10"
            >
              <div className="w-10 h-10 bg-racing-black/5 rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-racing-black text-sm">
                  {logo.name.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="font-heading font-bold text-racing-black text-sm whitespace-nowrap">
                  {logo.name}
                </div>
                <div className="text-xs text-medium-gray whitespace-nowrap">
                  {logo.type}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LogoMarquee;
