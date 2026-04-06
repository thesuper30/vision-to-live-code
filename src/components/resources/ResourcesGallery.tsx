import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, ChevronLeft, ChevronRight, Camera, Film, Calendar, Users } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "@/assets/hero-racing.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import trackImage from "@/assets/track-mmrt.jpg";
import victoryImage from "@/assets/victory-celebration.jpg";
import coachTraining from "@/assets/coach-training.jpg";
import classroomImage from "@/assets/classroom-training.jpg";
import programLevel1 from "@/assets/program-level1.jpg";
import programLevel2 from "@/assets/program-level2.jpg";
import programLevel3 from "@/assets/program-level3.jpg";
import programSuperbike from "@/assets/program-superbike.jpg";
import programPersonal from "@/assets/program-personal.jpg";
import coaching1 from "@/assets/racing-team/coaching-1.jpg";
import coaching2 from "@/assets/racing-team/coaching-2.jpg";
import bts1 from "@/assets/racing-team/bts-1.jpg";
import bts2 from "@/assets/racing-team/bts-2.jpg";
import bts3 from "@/assets/racing-team/bts-3.jpg";
import spotlight1 from "@/assets/racing-team/spotlight-1.jpg";
import spotlight2 from "@/assets/racing-team/spotlight-2.jpg";
import action1 from "@/assets/racing-team/action-1.jpg";
import action2 from "@/assets/racing-team/action-2.jpg";
import action3 from "@/assets/racing-team/action-3.jpg";
import winner1 from "@/assets/winners/winner-1.jpg";
import winner2 from "@/assets/winners/winner-2.jpg";
import winner3 from "@/assets/winners/winner-3.jpg";

const photos = [
  // Training Sessions
  { id: 1, src: programLevel1, category: "training", caption: "Level 1 & 2 Foundation training" },
  { id: 2, src: programLevel2, category: "training", caption: "Foundation advanced techniques" },
  { id: 3, src: programLevel3, category: "training", caption: "Level 3 & 4 Advanced session" },
  { id: 4, src: programSuperbike, category: "training", caption: "Superbike School high-performance training" },
  { id: 5, src: programPersonal, category: "training", caption: "One-on-One personalized coaching" },
  { id: 6, src: coaching1, category: "training", caption: "Coaching and instruction moment" },
  { id: 7, src: coaching2, category: "training", caption: "Riders learning techniques" },
  // Track Action
  { id: 8, src: heroImage, category: "action", caption: "High-speed racing action" },
  { id: 9, src: gallery1, category: "action", caption: "Perfect cornering technique" },
  { id: 10, src: action1, category: "action", caption: "Riders cornering at speed" },
  { id: 11, src: action2, category: "action", caption: "Overtaking maneuver" },
  { id: 12, src: action3, category: "action", caption: "Full lean angle shot" },
  { id: 13, src: gallery4, category: "action", caption: "Visor reflection at speed" },
  // Podium & Celebrations
  { id: 14, src: victoryImage, category: "podium", caption: "Championship celebration" },
  { id: 15, src: winner1, category: "podium", caption: "Podium finisher" },
  { id: 16, src: winner2, category: "podium", caption: "Certificate ceremony" },
  { id: 17, src: winner3, category: "podium", caption: "Trophy presentation" },
  // Behind the Scenes
  { id: 18, src: classroomImage, category: "bts", caption: "Classroom theory session" },
  { id: 19, src: coachTraining, category: "bts", caption: "Coach strategy discussion" },
  { id: 20, src: bts1, category: "bts", caption: "Pre-ride briefing" },
  { id: 21, src: bts2, category: "bts", caption: "Paddock preparation" },
  { id: 22, src: bts3, category: "bts", caption: "Technical inspection" },
  { id: 23, src: trackImage, category: "bts", caption: "Track facility view" },
  // Events & Special
  { id: 24, src: gallery2, category: "events", caption: "Open track day session" },
  { id: 25, src: gallery3, category: "events", caption: "Group training event" },
  { id: 26, src: spotlight1, category: "events", caption: "Student spotlight event" },
  { id: 27, src: spotlight2, category: "events", caption: "Community gathering" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "training", label: "Training Sessions" },
  { id: "action", label: "Track Action" },
  { id: "podium", label: "Podium & Celebrations" },
  { id: "bts", label: "Behind the Scenes" },
  { id: "events", label: "Events & Special" },
];

const stats = [
  { icon: Camera, value: "500+", label: "Photos" },
  { icon: Film, value: "50+", label: "Videos" },
  { icon: Calendar, value: "15+", label: "Years of Memories" },
  { icon: Users, value: "2,500+", label: "Students Featured" },
];

const ResourcesGallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = activeFilter === "all" ? photos : photos.filter(p => p.category === activeFilter);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-racing-black scroll-mt-24">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">Photos & Videos</p>
          <h2 className="text-white mb-4">
            Track Racing <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="font-body text-steel-gray max-w-2xl mx-auto">
            From intense track sessions to podium celebrations — witness the transformation of riders at India's premier certified racing school
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map(s => (
            <div key={s.label} className="glass-card text-center py-4">
              <s.icon className="w-6 h-6 text-electric-cyan mx-auto mb-2" />
              <div className="font-stat text-2xl text-white">{s.value}</div>
              <div className="text-xs text-steel-gray">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          <Filter className="w-5 h-5 text-medium-gray flex-shrink-0" />
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveFilter(cat.id); setVisibleCount(12); }}
              className={`px-4 py-2 rounded-full font-heading font-semibold text-xs sm:text-sm uppercase whitespace-nowrap transition-all ${
                activeFilter === cat.id
                  ? "bg-electric-cyan text-racing-black"
                  : "bg-light-gray text-steel-gray hover:text-white border border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filtered.slice(0, visibleCount).map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => openLightbox(index)}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              />
              <div className="absolute inset-0 border-2 border-racing-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-body text-xs text-white line-clamp-2">{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {visibleCount < filtered.length && (
          <div className="text-center mt-8">
            <button onClick={() => setVisibleCount(prev => prev + 12)} className="btn-secondary text-sm">
              Load More Photos
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12 p-8 rounded-2xl bg-light-gray border border-white/[0.08]">
          <p className="font-heading font-semibold text-lg text-white mb-3">
            Want to be featured in our gallery?
          </p>
          <p className="text-steel-gray text-sm mb-6">Book your track session today and create your own racing memories</p>
          <Link to="/programs" className="btn-primary text-sm">View Programs</Link>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-racing-black/95 backdrop-blur-sm z-[80] flex items-center justify-center"
          >
            <button onClick={closeLightbox} className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-error transition-all z-10">
              <X className="w-6 h-6 text-white" />
            </button>
            <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-white/10 text-white font-body text-sm">
              {currentIndex + 1} / {filtered.length}
            </div>
            <button onClick={() => setCurrentIndex(prev => (prev - 1 + filtered.length) % filtered.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-electric-cyan transition-all">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button onClick={() => setCurrentIndex(prev => (prev + 1) % filtered.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-electric-cyan transition-all">
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <div className="max-w-[90vw] max-h-[80vh]">
              <img src={filtered[currentIndex]?.src} alt={filtered[currentIndex]?.caption} className="max-w-full max-h-[80vh] object-contain rounded-2xl" />
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-white/10 text-white font-body text-sm text-center">
              {filtered[currentIndex]?.caption}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ResourcesGallery;
