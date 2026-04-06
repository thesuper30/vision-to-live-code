import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Flag } from "lucide-react";

// Winner images
import winner1 from "@/assets/winners/winner-1.jpg";
import winner2 from "@/assets/winners/winner-2.jpg";
import winner3 from "@/assets/winners/winner-3.jpg";
import winner4 from "@/assets/winners/winner-4.jpg";
import winner5 from "@/assets/winners/winner-5.jpg";
import winner6 from "@/assets/winners/winner-6.jpg";
import winner7 from "@/assets/winners/winner-7.jpg";
import winner8 from "@/assets/winners/winner-8.jpg";
import winner9 from "@/assets/winners/winner-9.jpg";

// New category images
import teamBriefing from "@/assets/racing-team/team-briefing.jpg";
import certificate from "@/assets/racing-team/certificate.jpg";
import coaching from "@/assets/racing-team/coaching.jpg";
import actionTraining from "@/assets/racing-team/action-training.jpg";
import behindScenes from "@/assets/racing-team/behind-scenes.jpg";
import pitLane from "@/assets/racing-team/pit-lane.jpg";

// New Uploaded Images
import coachingMentorship1 from "@/assets/racing-team/coaching-mentorship-1.jpg";
import behindScenes1 from "@/assets/racing-team/behind-scenes-1.jpg";
import behindScenes2 from "@/assets/racing-team/behind-scenes-2.jpg";
import behindScenes3 from "@/assets/racing-team/behind-scenes-3.jpg";
import studentSpotlight1 from "@/assets/racing-team/student-spotlight-1.jpg";
import studentSpotlight2 from "@/assets/racing-team/student-spotlight-2.jpg";
import studentSpotlight3 from "@/assets/racing-team/student-spotlight-3.jpg";
import actionShot1 from "@/assets/racing-team/action-shot-1.jpg";
import actionShot2 from "@/assets/racing-team/action-shot-2.jpg";
import actionShot3 from "@/assets/racing-team/action-shot-3.jpg";

// Existing gallery images
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import galleryAction1 from "@/assets/gallery/action-1.jpg";
import galleryAction2 from "@/assets/gallery/action-2.jpg";
import galleryGroup1 from "@/assets/gallery/group-1.jpg";
import galleryGroup2 from "@/assets/gallery/group-2.jpg";

const categories = [
  "All",
  "Winners Gallery",
  "Action Shots",
  "Coaching & Mentorship",
  "Behind the Scenes",
  "Student Spotlights",
  "Fitness & Gym Work",
] as const;

type Category = (typeof categories)[number];

interface GalleryImage {
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
}

const galleryImages: GalleryImage[] = [
  // Winners
  { src: winner1, alt: "Winner celebration 1", category: "Winners Gallery" },
  { src: winner2, alt: "Winner celebration 2", category: "Winners Gallery" },
  { src: winner3, alt: "Podium finish", category: "Winners Gallery" },
  { src: winner4, alt: "Championship trophy", category: "Winners Gallery" },
  { src: winner5, alt: "Victory lap", category: "Winners Gallery" },
  { src: winner6, alt: "Champion rider", category: "Winners Gallery" },
  { src: winner7, alt: "Medal ceremony", category: "Winners Gallery" },
  { src: winner8, alt: "Race winner", category: "Winners Gallery" },
  { src: winner9, alt: "Team celebration", category: "Winners Gallery" },
  { src: certificate, alt: "Certificate ceremony", category: "Winners Gallery" },

  // Action Shots
  { src: actionShot1, alt: "Lean angle mastery", category: "Action Shots" },
  { src: actionShot2, alt: "Track focus", category: "Action Shots" },
  { src: actionShot3, alt: "High speed cornering", category: "Action Shots" },
  { src: actionTraining, alt: "Track training session", category: "Action Shots" },
  { src: gallery1, alt: "Full throttle racing", category: "Action Shots" },
  { src: galleryAction1, alt: "Cornering at speed", category: "Action Shots" },

  // Coaching & Mentorship
  { src: coachingMentorship1, alt: "Expert guidance", category: "Coaching & Mentorship" },
  { src: coaching, alt: "Coach mentoring rider", category: "Coaching & Mentorship" },
  { src: gallery3, alt: "Classroom training session", category: "Coaching & Mentorship" },
  { src: galleryGroup1, alt: "Group coaching", category: "Coaching & Mentorship" },

  // Behind the Scenes
  { src: behindScenes1, alt: "Pit strategy", category: "Behind the Scenes" },
  { src: behindScenes2, alt: "Bike maintenance", category: "Behind the Scenes" },
  { src: behindScenes3, alt: "Race prep", category: "Behind the Scenes" },
  { src: behindScenes, alt: "Bike preparation in pit", category: "Behind the Scenes" },
  { src: gallery4, alt: "Pit lane setup", category: "Behind the Scenes" },
  { src: teamBriefing, alt: "Team briefing before race", category: "Behind the Scenes" },

  // Student Spotlights
  { src: studentSpotlight1, alt: "Student preparation", category: "Student Spotlights" },
  { src: studentSpotlight2, alt: "Race focus", category: "Student Spotlights" },
  { src: studentSpotlight3, alt: "Ready to race", category: "Student Spotlights" },
  { src: gallery2, alt: "Student achievement", category: "Student Spotlights" },
  { src: galleryGroup2, alt: "Student group photo", category: "Student Spotlights" },

  // Fitness (Keeping existing placeholder for 6th category)
  { src: galleryAction1, alt: "Physical training", category: "Fitness & Gym Work" },
  { src: galleryAction2, alt: "Endurance session", category: "Fitness & Gym Work" },
];

const RacingTeamGallery = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const next = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
  const prev = () =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + filtered.length) % filtered.length : null
    );

  return (
    <section className="section-dark">
      <div className="racing-container">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Flag className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Gallery</span>
          </div>
          <h2 className="text-foreground mb-4">Life On & Off The Track</h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Action shots, victories, coaching moments, and behind-the-scenes
            from Mad Rabbit Racing.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-racing-gold text-racing-black"
                  : "bg-light-gray text-steel-gray border border-white/[0.08] hover:border-racing-gold hover:text-racing-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, index) => (
              <motion.div
                key={`${img.alt}-${img.category}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="break-inside-avoid group cursor-pointer rounded-xl overflow-hidden relative"
                onClick={() => openLightbox(index)}
                style={{ perspective: "800px" }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute inset-0 border-2 border-racing-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-electric-cyan/90 backdrop-blur-sm text-racing-black text-xs font-heading font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.category}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-heading font-bold text-sm line-clamp-2 break-words">
                    {img.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-racing-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
              onClick={closeLightbox}
            >
              <X className="w-5 h-5" />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
              <div className="mt-4 text-center">
                <span className="premium-tag-gold mb-2">
                  {filtered[lightboxIndex].category}
                </span>
                <p className="text-white font-heading font-bold mt-2">
                  {filtered[lightboxIndex].alt}
                </p>
                <p className="text-white/40 text-xs mt-2">
                  {lightboxIndex + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RacingTeamGallery;
