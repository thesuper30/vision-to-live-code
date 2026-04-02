import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import MotoGPHero from "@/components/MotoGPHero";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Image, Film, Filter } from "lucide-react";
import heroImage from "@/assets/hero-racing.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import trackImage from "@/assets/track-mmrt.jpg";
import victoryImage from "@/assets/victory-celebration.jpg";
import coachTraining from "@/assets/coach-training.jpg";
import classroomImage from "@/assets/classroom-training.jpg";

const photos = [
  { id: 1, src: heroImage, category: "action", caption: "High-speed racing action at MMRT" },
  { id: 2, src: gallery1, category: "action", caption: "Perfect cornering technique" },
  { id: 3, src: gallery2, category: "behind-scenes", caption: "Pit lane preparation" },
  { id: 4, src: gallery3, category: "training", caption: "Group training session" },
  { id: 5, src: gallery4, category: "equipment", caption: "Visor reflection of the track" },
  { id: 6, src: trackImage, category: "facilities", caption: "Aerial view of our partner track" },
  { id: 7, src: victoryImage, category: "victories", caption: "Championship celebration" },
  { id: 8, src: coachTraining, category: "training", caption: "One-on-one coaching session" },
  { id: 9, src: classroomImage, category: "training", caption: "Classroom theory session" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "action", label: "Track Action" },
  { id: "training", label: "Training" },
  { id: "victories", label: "Victories" },
  { id: "behind-scenes", label: "Behind the Scenes" },
  { id: "facilities", label: "Facilities" },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredPhotos =
    activeFilter === "all"
      ? photos
      : photos.filter((p) => p.category === activeFilter);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  // Escape key closes lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, closeLightbox]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={heroImage}
          badge="Photos & Videos"
          headline="Our Gallery"
          subtitle="Witness the speed, passion, and precision of Mad Rabbit Racing through our collection of track action and training moments."
        />

        {/* Filter Buttons */}
        <section className="py-8 bg-light-gray/30">
          <div className="racing-container">
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              <Filter className="w-5 h-5 text-medium-gray flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-5 py-2.5 rounded-full font-heading font-semibold text-sm uppercase whitespace-nowrap transition-all duration-300 ${
                    activeFilter === cat.id
                      ? "bg-electric-cyan text-white shadow-lg"
                      : "bg-white text-racing-black hover:bg-light-gray border border-steel-gray/20"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Photo Grid - with home page hover effects */}
        <section className="py-16 bg-gradient-to-b from-light-gray/30 to-background">
          <div className="racing-container">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    width={400}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Gold border on hover */}
                  <div className="absolute inset-0 border-2 border-racing-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-racing-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start justify-end p-4">
                    <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-electric-cyan text-racing-black rounded mb-1">{photo.category}</span>
                    <span className="font-heading font-bold text-sm text-white">{photo.caption}</span>
                  </div>
                </div>
              ))}
            </div>

            {filteredPhotos.length === 0 && (
              <div className="text-center py-16">
                <Image className="w-16 h-16 text-medium-gray mx-auto mb-4" />
                <p className="font-body text-medium-gray">
                  No photos in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Video Section */}
        <section className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">FEATURED</span>
              <h2 className="text-racing-black">
                VIDEO <span className="text-gradient-gold">HIGHLIGHTS</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Level 1 & 2 Training Highlights", duration: "3:42" },
                { title: "Championship Victory 2024", duration: "5:18" },
                { title: "Student Testimonials", duration: "4:25" },
              ].map((video) => (
                <div
                  key={video.title}
                  className="group bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-racing-black to-dark-gray flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer shadow-lg">
                      <Film className="w-8 h-8 text-white" />
                    </div>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-racing-black/60 backdrop-blur-sm text-white font-body text-xs">
                      {video.duration}
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="font-heading font-bold text-lg text-racing-black group-hover:text-electric-cyan transition-colors">
                      {video.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 bg-racing-black/95 backdrop-blur-sm z-50 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="fixed top-5 right-6 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-all z-[60] cursor-pointer"
            >
              <X className="w-7 h-7 text-white" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white font-body text-sm">
              {currentImageIndex + 1} / {filteredPhotos.length}
            </div>

            {/* Navigation */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-electric-cyan transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-electric-cyan transition-all"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <div className="max-w-[90vw] max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
              <img
                src={filteredPhotos[currentImageIndex].src}
                alt={filteredPhotos[currentImageIndex].caption}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />
            </div>

            {/* Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white font-body text-center max-w-lg">
              {filteredPhotos[currentImageIndex].caption}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
