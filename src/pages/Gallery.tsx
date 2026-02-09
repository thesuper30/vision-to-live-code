import { useState } from "react";
import Navbar from "@/components/Navbar";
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

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-dark">
          <div className="racing-container text-center">
            <span className="text-pre-heading mb-4 block">PHOTOS & VIDEOS</span>
            <h1 className="text-white mb-6">
              OUR <span className="text-electric-cyan">GALLERY</span>
            </h1>
            <p className="font-body text-xl text-steel-gray max-w-2xl mx-auto">
              Witness the speed, passion, and precision of Mad Rabbit Racing through our collection of track action and training moments.
            </p>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="py-8 border-b border-light-gray">
          <div className="racing-container">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <Filter className="w-5 h-5 text-medium-gray flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-4 py-2 font-heading font-semibold text-sm uppercase whitespace-nowrap border-2 transition-all ${
                    activeFilter === cat.id
                      ? "bg-electric-cyan text-white border-electric-cyan"
                      : "bg-white text-racing-black border-racing-black hover:border-electric-cyan"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Photo Grid */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-square overflow-hidden border-[3px] border-racing-black cursor-pointer"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-electric-cyan/0 group-hover:bg-electric-cyan/30 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-racing-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Image className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredPhotos.length === 0 && (
              <div className="text-center py-16">
                <Image className="w-16 h-16 text-medium-gray mx-auto mb-4" />
                <p className="font-body text-dark-gray">
                  No photos in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Video Section */}
        <section className="section-accent">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">FEATURED</span>
              <h2 className="text-racing-black">
                VIDEO <span className="text-racing-gold">HIGHLIGHTS</span>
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
                  className="group bg-white border-[3px] border-racing-black overflow-hidden"
                >
                  <div className="relative aspect-video bg-racing-black flex items-center justify-center">
                    <div className="w-16 h-16 bg-electric-cyan border-[3px] border-white flex items-center justify-center group-hover:bg-racing-gold transition-colors cursor-pointer">
                      <Film className="w-8 h-8 text-white" />
                    </div>
                    <span className="absolute top-4 right-4 bg-racing-black text-white font-body text-xs px-2 py-1">
                      {video.duration}
                    </span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-heading font-bold text-lg text-racing-black">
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
          <div className="fixed inset-0 bg-racing-black/95 z-50 flex items-center justify-center">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 bg-white flex items-center justify-center hover:bg-error hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 bg-racing-black text-white font-body text-sm px-3 py-2">
              {currentImageIndex + 1} / {filteredPhotos.length}
            </div>

            {/* Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white flex items-center justify-center hover:bg-electric-cyan hover:text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white flex items-center justify-center hover:bg-electric-cyan hover:text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <div className="max-w-[90vw] max-h-[80vh]">
              <img
                src={filteredPhotos[currentImageIndex].src}
                alt={filteredPhotos[currentImageIndex].caption}
                className="max-w-full max-h-[80vh] object-contain border-4 border-white"
              />
            </div>

            {/* Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-racing-black/80 text-white font-body text-center px-6 py-3 max-w-lg">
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
