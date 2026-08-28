import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Route, RotateCw, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import micTrack from "@/assets/circuits/mic-track.jpg.asset.json";
import micLayout from "@/assets/circuits/mic-layout.png.asset.json";
import bicTrack from "@/assets/circuits/bic-track.jpg.asset.json";
import bicLayout from "@/assets/circuits/bic-layout.png.asset.json";
import coasttTrack from "@/assets/circuits/coastt-track.webp.asset.json";
import coasttLayout from "@/assets/circuits/coastt-layout.png.asset.json";
import aruaniTrack from "@/assets/circuits/aruani-track.webp.asset.json";
import aruaniLayout from "@/assets/circuits/aruani-layout.png.asset.json";

const slides = [
  {
    id: 1,
    eventName: "MRF Indian National Racing Challenge 2W 2026",
    venue: "Madras International Circuit (MIC), Chennai",
    date: "Aug 14, 15 & 16 · Round 1",
    image: micTrack.url,
    imageAlt: "Madras International Circuit race track",
    layout: micLayout.url,
    layoutAlt: "Madras International Circuit 2D track map",
    trackLength: "3.717 km",
    turns: "17",
  },
  {
    id: 2,
    eventName: "MADRIDES – Circuit Training / Academy & Track Day",
    venue: "CoASTT High Performance Centre, Coimbatore",
    date: "Aug 22 & 23",
    image: coasttTrack.url,
    imageAlt: "CoASTT High Performance Centre track",
    layout: coasttLayout.url,
    layoutAlt: "CoASTT High Performance Centre 2D track map",
  },
  {
    id: 3,
    eventName: "MADRIDES – Circuit Training / Academy & Track Day",
    venue: "Buddh International Circuit (BIC), Greater Noida",
    date: "Sep 18 & 19 · Buddh International Circuit",
    image: bicTrack.url,
    imageAlt: "Buddh International Circuit aerial view",
    layout: bicLayout.url,
    layoutAlt: "Buddh International Circuit 2D track layout with numbered turns",
    trackLength: "5.125 km",
    turns: "16",
  },
  {
    id: 4,
    eventName: "ONE ON ONE TRAINING",
    venue: "Aruani Grid",
    date: "Aug 27 & 28",
    image: aruaniTrack.url,
    imageAlt: "Aruani Grid go-kart track",
    layout: aruaniLayout.url,
    layoutAlt: "Aruani Grid 2D track map",
    trackLength: "1.0 km",
    turns: "14",
  },
  {
    id: 5,
    eventName: "MRF Indian National Racing Challenge 2W 2026",
    venue: "Madras International Circuit (MIC), Chennai",
    date: "Jan 8, 9 & 10 · Round 4",
    image: micTrack.url,
    imageAlt: "Madras International Circuit race track",
    layout: micLayout.url,
    layoutAlt: "Madras International Circuit 2D track map",
    trackLength: "3.717 km",
    turns: "17",
  },
];
const levelTiers = [
  {
    label: "Level 1 & 2",
    subtitle: "Foundation · Intermediate",
    price: "₹50,000",
  },
  {
    label: "Level 3 & 4",
    subtitle: "Advanced · Race Craft",
    price: "₹60,000",
  },
];

const ProgramsSection = () => {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const current = slides[index];

  return (
    <section id="programs" className="py-20 bg-racing-black">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">
            Professional Motorcycle <span className="text-racing-gold">Training</span>
          </h2>
          <p className="text-sm uppercase tracking-[0.3em] text-electric-cyan font-semibold">
            Select an Event
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="bg-light-gray border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Track image */}
              <div className="relative bg-racing-black p-6 flex flex-col justify-between min-h-[380px]">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-lg bg-racing-gold/15 border border-racing-gold/30">
                    <Calendar className="w-5 h-5 text-racing-gold" />
                    <span className="text-racing-gold text-sm md:text-base lg:text-lg uppercase tracking-widest font-heading font-extrabold">
                      {current.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-steel-gray normal-case tracking-normal text-sm md:text-base">
                    <MapPin className="w-5 h-5 text-racing-gold" />
                    <span>{current.venue}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 my-4">
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="w-full h-full object-cover bg-racing-black rounded-xl border border-white/[0.08] aspect-[4/3]"
                  />
                  <img
                    src={current.layout}
                    alt={current.layoutAlt}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full h-full object-contain bg-racing-black rounded-xl border border-racing-gold/20 aspect-[4/3]"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-xl md:text-2xl uppercase leading-tight mb-4">
                    {current.eventName}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {current.trackLength && (
                      <div className="flex items-center gap-2 text-steel-gray text-sm">
                        <Route className="w-4 h-4 text-racing-gold" />
                        <span>Track Length: <span className="text-white font-semibold">{current.trackLength}</span></span>
                      </div>
                    )}
                    {current.turns && (
                      <div className="flex items-center gap-2 text-steel-gray text-sm">
                        <RotateCw className="w-4 h-4 text-racing-gold" />
                        <span>Turns: <span className="text-white font-semibold">{current.turns}</span></span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Levels + CTA */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-pre-heading mb-4">Training Levels</p>
                  <div className="space-y-3 mb-6">
                    {levelTiers.map((tier) => (
                      <div
                        key={tier.label}
                        className="flex items-center justify-between p-4 rounded-xl bg-racing-black border border-white/[0.08] hover:border-racing-gold/40 transition-colors"
                      >
                        <div>
                          <div className="font-heading font-bold text-white text-lg">{tier.label}</div>
                          <div className="text-steel-gray text-xs uppercase tracking-wide">{tier.subtitle}</div>
                        </div>
                        <div className="font-stat text-2xl text-racing-gold">{tier.price}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-6 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
                  >
                    Book Event
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/programs"
                    className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-heading font-bold text-sm uppercase px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    Know More
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <button
            onClick={prev}
            aria-label="Previous event"
            className="absolute -left-3 md:-left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-racing-gold text-racing-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next event"
            className="absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-racing-gold text-racing-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "bg-racing-gold w-8" : "bg-white/20 w-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
