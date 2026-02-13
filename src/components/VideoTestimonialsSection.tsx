import { useState, useRef } from "react";
import { Star, Play, X, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const videoTestimonials = [
  {
    id: "local-1",
    videoSrc: "/videos/video-102.mp4",
    thumbnail: testimonial1,
    name: "Amit Sharma",
    title: "2024 Rookie Champion",
    rating: 5,
    quote: "This academy completely transformed my riding. From street rider to podium finisher in under a year.",
    date: "January 2024",
  },
  {
    id: "local-2",
    videoSrc: "/videos/video-291.mp4",
    thumbnail: testimonial2,
    name: "Sneha Patel",
    title: "First Female Podium Finisher",
    rating: 5,
    quote: "The coaches pushed me to my limits safely. I'm now the first woman on the podium in my category.",
    date: "March 2024",
  },
  {
    id: "local-3",
    videoSrc: "/videos/video-802.mp4",
    thumbnail: testimonial3,
    name: "Karthik Reddy",
    title: "CEO, TechStart India",
    rating: 5,
    quote: "Brought my team for corporate training. The precision and focus lessons changed how we work together.",
    date: "February 2024",
  },
  {
    id: "yt-1",
    thumbnail: testimonial1,
    name: "Rohan Gupta",
    title: "Regional Champion 2024",
    rating: 5,
    quote: "The data-driven coaching showed me exactly where I was losing time. Won my first race the next month.",
    date: "April 2024",
  },
  {
    id: "yt-2",
    thumbnail: testimonial2,
    name: "Deepak Iyer",
    title: "Superbike Owner",
    rating: 5,
    quote: "Mad Rabbit matches international track schools at a fraction of the cost. Unbeatable quality.",
    date: "May 2024",
  },
  {
    id: "yt-3",
    thumbnail: testimonial3,
    name: "Meera Krishnan",
    title: "Level 3 Graduate",
    rating: 5,
    quote: "From barely cornering to racing competitively in 6 months. The progression system works.",
    date: "June 2024",
  },
];

const VideoTestimonialsSection = () => {
  const [activeVideo, setActiveVideo] = useState<{ id: string; videoSrc?: string } | null>(null);
  const [startIndex, setStartIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const visibleCount = 3;
  const maxStart = videoTestimonials.length - visibleCount;

  const next = () => setStartIndex((i) => Math.min(i + 1, maxStart));
  const prev = () => setStartIndex((i) => Math.max(i - 1, 0));

  const openVideo = (testimonial: typeof videoTestimonials[0]) => {
    setActiveVideo({ id: testimonial.id, videoSrc: testimonial.videoSrc });
    setIsMuted(false);
  };

  return (
    <section className="py-20 bg-dark-gray overflow-hidden">
      <div className="racing-container">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Video Testimonials
          </p>
          <h2 className="text-white mb-4">
            Riders. Results. <span className="text-racing-gold">Real Stories.</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Real stories from real champions. Watch how Mad Rabbit Racing transformed their riding careers.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <button
            onClick={prev}
            disabled={startIndex === 0}
            className="absolute -left-1 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-light-gray text-electric-cyan flex items-center justify-center disabled:opacity-30 hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={next}
            disabled={startIndex >= maxStart}
            className="absolute -right-1 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-light-gray text-electric-cyan flex items-center justify-center disabled:opacity-30 hover:bg-electric-cyan hover:text-racing-black transition-colors border border-white/[0.08]"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${startIndex * (100 / visibleCount)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {videoTestimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="bg-light-gray rounded-xl border border-white/[0.08] overflow-hidden hover:border-electric-cyan/30 hover:shadow-lg transition-all duration-300">
                    <div
                      className="relative aspect-video cursor-pointer group"
                      onClick={() => openVideo(testimonial)}
                    >
                      {testimonial.videoSrc ? (
                        <video
                          src={testimonial.videoSrc}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          muted
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <img
                          src={testimonial.thumbnail}
                          alt={testimonial.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-racing-black/30 group-hover:bg-racing-black/50 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-racing-gold flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 text-racing-black ml-1" fill="currentColor" />
                        </div>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex gap-0.5 mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
                        ))}
                      </div>
                      <p className="font-body text-sm text-steel-gray leading-relaxed mb-4 line-clamp-2">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-3">
                        <img
                          src={testimonial.thumbnail}
                          alt={testimonial.name}
                          className="w-9 h-9 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-heading font-bold text-sm text-white">
                            {testimonial.name}
                          </div>
                          <div className="text-xs text-medium-gray">
                            {testimonial.title}
                          </div>
                        </div>
                        <span className="ml-auto text-xs text-medium-gray">
                          {testimonial.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxStart + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === startIndex ? "bg-racing-gold w-6" : "bg-medium-gray"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Video Lightbox */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-racing-black/90 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div className="absolute top-6 right-6 flex gap-3">
              {activeVideo.videoSrc && (
                <button
                  className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted(!isMuted);
                    if (videoRef.current) videoRef.current.muted = !isMuted;
                  }}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              )}
              <button
                className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                onClick={() => setActiveVideo(null)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              {activeVideo.videoSrc ? (
                <video
                  ref={videoRef}
                  src={activeVideo.videoSrc}
                  className="w-full h-full rounded-xl bg-black"
                  autoPlay
                  controls
                  muted={isMuted}
                  playsInline
                />
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                  className="w-full h-full rounded-xl"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title="Video testimonial"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoTestimonialsSection;
