import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";

const thumbnails = [
  courseGallery1,
  courseGallery2,
  courseGallery3,
  courseGallery4,
  courseGallery5,
];

const bulletPoints = [
  { highlight: "Logo placement", text: "in all content" },
  { highlight: "Sponsored posts", text: "and announcements" },
  { highlight: "Reels & storytelling", text: "", suffix: " integrations" },
  { highlight: "YouTube feature", text: "", suffix: " integrations" },
  { highlight: "Rider journey", text: "", suffix: " storytelling" },
];

const PartnerMediaShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % thumbnails.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % thumbnails.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + thumbnails.length) % thumbnails.length);
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left – Text */}
          <div>
            <p className="text-pre-heading mb-3">CONTENT & MEDIA</p>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground uppercase mb-3">
              Your Brand, <span className="text-racing-gold">Our Stage</span>
            </h2>
            <p className="font-body text-muted-foreground text-base leading-relaxed mb-8">
              Active on Instagram (reels, training content, race highlights) and YouTube (race coverage, academy insights).
              Content types include training sessions, rider onboard videos, race highlights, and behind-the-scenes paddock content.
            </p>

            <ul className="space-y-4">
              {bulletPoints.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-racing-gold shrink-0" />
                  <span className="font-body text-base text-muted-foreground">
                    {item.text}{item.text ? " " : ""}
                    <span className="font-heading font-bold text-foreground">
                      {item.highlight}
                    </span>
                    {item.suffix || ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right – 3D Auto Carousel with nav buttons */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex items-center justify-center h-[480px] md:h-[540px] w-full">
              {thumbnails.map((thumb, i) => {
                const offset = (i - activeIndex + thumbnails.length) % thumbnails.length;
                const positions: Record<number, { x: number; z: number; rotateY: number; opacity: number; scale: number }> = {
                  0: { x: 0, z: 0, rotateY: 0, opacity: 1, scale: 1 },
                  1: { x: 120, z: -80, rotateY: -15, opacity: 0.6, scale: 0.85 },
                  2: { x: 200, z: -160, rotateY: -25, opacity: 0.3, scale: 0.7 },
                  3: { x: -200, z: -160, rotateY: 25, opacity: 0.3, scale: 0.7 },
                  4: { x: -120, z: -80, rotateY: 15, opacity: 0.6, scale: 0.85 },
                };

                const pos = positions[offset] || { x: 0, z: -200, rotateY: 0, opacity: 0, scale: 0.6 };

                return (
                  <motion.div
                    key={i}
                    className="absolute rounded-xl overflow-hidden shadow-2xl shadow-black/40 cursor-pointer"
                    style={{
                      width: "16rem",
                      aspectRatio: "9/16",
                      perspective: "1000px",
                    }}
                    animate={{
                      x: pos.x,
                      scale: pos.scale,
                      rotateY: pos.rotateY,
                      opacity: pos.opacity,
                      zIndex: offset === 0 ? 10 : 5 - Math.abs(offset),
                    }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    onClick={() => setActiveIndex(i)}
                  >
                    <img
                      src={thumb}
                      alt={`Media showcase ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {offset === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="w-12 h-12 rounded-full bg-racing-gold/90 flex items-center justify-center">
                          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </motion.div>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-racing-gold transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {thumbnails.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${i === activeIndex ? "bg-racing-gold" : "bg-muted-foreground/30"}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-racing-gold transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerMediaShowcase;
