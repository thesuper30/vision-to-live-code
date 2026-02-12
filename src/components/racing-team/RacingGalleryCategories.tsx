import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Flag, Users, Eye, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";

// Winners
import winner1 from "@/assets/winners/winner-1.jpg";
import winner2 from "@/assets/winners/winner-2.jpg";
import winner3 from "@/assets/winners/winner-3.jpg";
import winner4 from "@/assets/winners/winner-4.jpg";
import winner5 from "@/assets/winners/winner-5.jpg";
import winner6 from "@/assets/winners/winner-6.jpg";
import winner7 from "@/assets/winners/winner-7.jpg";
import winner8 from "@/assets/winners/winner-8.jpg";
import winner9 from "@/assets/winners/winner-9.jpg";

// Coaching & Mentorship
import coaching1 from "@/assets/racing-team/coaching-1.jpg";
import coaching2 from "@/assets/racing-team/coaching-2.jpg";

// Behind the Scenes
import bts1 from "@/assets/racing-team/bts-1.jpg";
import bts2 from "@/assets/racing-team/bts-2.jpg";
import bts3 from "@/assets/racing-team/bts-3.jpg";

// Student Spotlights
import spotlight1 from "@/assets/racing-team/spotlight-1.jpg";
import spotlight2 from "@/assets/racing-team/spotlight-2.jpg";

// Action Shots
import action1 from "@/assets/racing-team/action-1.jpg";
import action2 from "@/assets/racing-team/action-2.jpg";
import action3 from "@/assets/racing-team/action-3.jpg";

interface GalleryImage {
  src: string;
  alt: string;
}

interface GalleryCategory {
  title: string;
  icon: React.ReactNode;
  images: GalleryImage[];
}

const categories: GalleryCategory[] = [
  {
    title: "Winners Gallery",
    icon: <Flag className="w-5 h-5 text-racing-gold" />,
    images: [
      { src: winner1, alt: "Winner celebration" },
      { src: winner2, alt: "Podium finish" },
      { src: winner3, alt: "Championship trophy" },
      { src: winner4, alt: "Victory lap" },
      { src: winner5, alt: "Champion rider" },
      { src: winner6, alt: "Medal ceremony" },
      { src: winner7, alt: "Race winner" },
      { src: winner8, alt: "Team celebration" },
      { src: winner9, alt: "Season champion" },
    ],
  },
  {
    title: "Coaching & Mentorship",
    icon: <Users className="w-5 h-5 text-racing-gold" />,
    images: [
      { src: coaching1, alt: "Team briefing at the track" },
      { src: coaching2, alt: "One-on-one rider mentoring" },
    ],
  },
  {
    title: "Behind the Scenes",
    icon: <Eye className="w-5 h-5 text-racing-gold" />,
    images: [
      { src: bts1, alt: "Bike preparation in pit lane" },
      { src: bts2, alt: "Rider gearing up" },
      { src: bts3, alt: "Race suit preparation" },
    ],
  },
  {
    title: "Student Spotlights",
    icon: <Star className="w-5 h-5 text-racing-gold" />,
    images: [
      { src: spotlight1, alt: "Student focus before race" },
      { src: spotlight2, alt: "Student at Ducati experience" },
    ],
  },
  {
    title: "Action Shots",
    icon: <Zap className="w-5 h-5 text-racing-gold" />,
    images: [
      { src: action1, alt: "Full speed on the straight" },
      { src: action2, alt: "Pack racing on track" },
      { src: action3, alt: "Cornering at speed" },
    ],
  },
];

const RacingGalleryCategories = () => {
  const [lightbox, setLightbox] = useState<{ catIdx: number; imgIdx: number } | null>(null);

  const currentImages = lightbox ? categories[lightbox.catIdx].images : [];

  const prev = () =>
    setLightbox((lb) =>
      lb ? { ...lb, imgIdx: (lb.imgIdx - 1 + currentImages.length) % currentImages.length } : null
    );
  const next = () =>
    setLightbox((lb) =>
      lb ? { ...lb, imgIdx: (lb.imgIdx + 1) % currentImages.length } : null
    );

  return (
    <section className="section-dark">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Flag className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Gallery</span>
          </div>
          <h2 className="text-foreground mb-4">
            Life On & Off The <span className="text-gradient-gold">Track</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Action shots, victories, coaching moments, and behind-the-scenes from Mad Rabbit Racing.
          </p>
        </div>

        <div className="space-y-16">
          {categories.map((cat, catIdx) => (
            <div key={cat.title}>
              <div className="flex items-center gap-3 mb-6">
                {cat.icon}
                <h3 className="font-heading font-bold text-xl text-foreground">{cat.title}</h3>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Winners use marquee, others use grid */}
              {catIdx === 0 ? (
                <div className="relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-racing-black to-transparent z-10" />
                  <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-racing-black to-transparent z-10" />
                  <motion.div
                    className="flex gap-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  >
                    {[...cat.images, ...cat.images].map((img, i) => (
                      <div
                        key={i}
                        className="flex-shrink-0 w-56 aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => setLightbox({ catIdx, imgIdx: i % cat.images.length })}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </motion.div>
                </div>
              ) : (
                <div className={`grid gap-4 ${cat.images.length <= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}>
                  {cat.images.map((img, imgIdx) => (
                    <motion.div
                      key={imgIdx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: imgIdx * 0.1, duration: 0.5 }}
                      className="relative group rounded-xl overflow-hidden aspect-[4/3] cursor-pointer"
                      onClick={() => setLightbox({ catIdx, imgIdx })}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-racing-black/0 group-hover:bg-racing-black/40 transition-colors duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-foreground font-heading font-semibold text-sm">{img.alt}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase rounded-lg hover:bg-racing-gold/90 transition-colors"
          >
            View Full Gallery
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-racing-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-foreground flex items-center justify-center hover:bg-white/20"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 text-foreground flex items-center justify-center hover:bg-white/20"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 text-foreground flex items-center justify-center hover:bg-white/20"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <motion.div
              key={`${lightbox.catIdx}-${lightbox.imgIdx}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={categories[lightbox.catIdx].images[lightbox.imgIdx].src}
                alt={categories[lightbox.catIdx].images[lightbox.imgIdx].alt}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
              <div className="mt-4 text-center">
                <span className="inline-block px-3 py-1 text-xs font-bold bg-racing-gold text-racing-black rounded-full mb-2">
                  {categories[lightbox.catIdx].title}
                </span>
                <p className="text-foreground font-heading font-bold mt-1">
                  {categories[lightbox.catIdx].images[lightbox.imgIdx].alt}
                </p>
                <p className="text-muted-foreground text-xs mt-2">
                  {lightbox.imgIdx + 1} / {categories[lightbox.catIdx].images.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RacingGalleryCategories;
