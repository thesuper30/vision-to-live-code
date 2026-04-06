import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import racing5 from "@/assets/gallery/racing-5.jpg";
import racing6 from "@/assets/gallery/racing-6.jpg";
import racing7 from "@/assets/gallery/racing-7.jpg";
import racing8 from "@/assets/gallery/racing-8.jpg";
import racing9 from "@/assets/gallery/racing-9.jpg";
import racing10 from "@/assets/gallery/racing-10.jpg";

const categories = ["All", "Track Days", "Student Wins", "Training Sessions", "Facilities"] as const;

type Category = (typeof categories)[number];

interface GalleryItem {
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
  caption: string;
  location: string;
  date: string;
  span: "normal" | "tall" | "wide";
}

const galleryItems: GalleryItem[] = [
  { src: gallery1, alt: "Track day action", category: "Track Days", caption: "Full throttle into turn 3", location: "MMRT, Chennai", date: "Jan 2024", span: "tall" },
  { src: racing5, alt: "Blue bike cornering", category: "Track Days", caption: "Yamaha attacking the apex", location: "MMRT, Chennai", date: "Feb 2024", span: "normal" },
  { src: gallery3, alt: "Training session", category: "Training Sessions", caption: "Cornering masterclass in session", location: "Kari Speedway, Coimbatore", date: "Feb 2024", span: "wide" },
  { src: racing6, alt: "Close-up lean", category: "Track Days", caption: "Perfect body positioning through the bend", location: "MMRT, Chennai", date: "Mar 2024", span: "normal" },
  { src: gallery2, alt: "Student celebration", category: "Student Wins", caption: "Podium finish – National Championship", location: "BIC, Greater Noida", date: "Mar 2024", span: "normal" },
  { src: racing7, alt: "Green suit rider", category: "Training Sessions", caption: "Full commitment on the straight", location: "Kari Speedway, Coimbatore", date: "Apr 2024", span: "tall" },
  { src: racing10, alt: "Aprilia superbike", category: "Track Days", caption: "Aprilia RSV4 at full speed", location: "MMRT, Chennai", date: "May 2024", span: "wide" },
  { src: gallery4, alt: "Pit facilities", category: "Facilities", caption: "State-of-the-art pit lane setup", location: "MMRT, Chennai", date: "Dec 2023", span: "normal" },
  { src: racing8, alt: "KTM Super Duke", category: "Track Days", caption: "KTM powering through the crest", location: "MMRT, Chennai", date: "Jun 2024", span: "normal" },
  { src: racing9, alt: "Mad Rabbit livery", category: "Track Days", caption: "Official Mad Rabbit racing livery", location: "MMRT, Chennai", date: "Jul 2024", span: "normal" },
  { src: gallery1, alt: "Race start", category: "Track Days", caption: "Grid start at dawn", location: "BIC, Greater Noida", date: "Apr 2024", span: "normal" },
  { src: gallery3, alt: "Classroom training", category: "Training Sessions", caption: "Video analysis & data review", location: "Kari Speedway, Coimbatore", date: "May 2024", span: "wide" },
];

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));

  // Escape key closes lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxIndex !== null) closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox]);

  return (
    <section className="py-20 bg-dark-gray">
      <div className="racing-container">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Gallery
          </p>
          <h2 className="text-white mb-4">
            Life On The Track
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Action shots, victories, and behind-the-scenes moments from Mad Rabbit Racing.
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

        {/* Desktop Masonry Grid */}
        <div className="hidden md:grid grid-cols-3 gap-4 auto-rows-[200px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={`${item.alt}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`relative group cursor-pointer rounded-xl overflow-hidden ${
                  item.span === "tall" ? "row-span-2" : item.span === "wide" ? "col-span-2" : ""
                }`}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                />
                <div className="absolute inset-0 border-2 border-racing-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-electric-cyan/90 backdrop-blur-sm text-racing-black text-xs font-heading font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.category}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-heading font-bold text-white text-sm leading-tight line-clamp-2 break-words">{item.caption}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-white/70" />
                    <span className="text-white/70 text-xs">{item.location} • {item.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <MobileGalleryCarousel items={filtered} onOpen={openLightbox} />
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
            <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20" onClick={closeLightbox}>
              <X className="w-5 h-5" />
            </button>
            <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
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
                <p className="text-white font-heading font-bold">{filtered[lightboxIndex].caption}</p>
                <p className="text-white/60 text-sm mt-1">{filtered[lightboxIndex].location} • {filtered[lightboxIndex].date}</p>
                <p className="text-white/40 text-xs mt-2">{lightboxIndex + 1} / {filtered.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* Mobile swipe carousel sub-component */
const MobileGalleryCarousel = ({
  items,
  onOpen,
}: {
  items: GalleryItem[];
  onOpen: (i: number) => void;
}) => {
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl">
        <motion.div
          className="flex"
          animate={{ x: `-${current * 100}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50 && current < items.length - 1) setCurrent(current + 1);
            if (info.offset.x > 50 && current > 0) setCurrent(current - 1);
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-full aspect-[4/3] relative cursor-pointer"
              onClick={() => onOpen(i)}
            >
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-racing-black/80 to-transparent">
                <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-electric-cyan text-racing-black rounded mb-1">
                  {item.category}
                </span>
                <p className="text-white font-heading font-bold text-sm">{item.caption}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm text-steel-gray font-heading">{current + 1}/{items.length}</span>
        <div className="flex-1 mx-4 h-1 bg-white/[0.08] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-racing-gold rounded-full"
            animate={{ width: `${((current + 1) / items.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default GallerySection;
