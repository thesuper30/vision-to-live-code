import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Play, X } from "lucide-react";
import video1 from "@/assets/testimonial-videos/testimonial-1.mp4.asset.json";
import video2 from "@/assets/testimonial-videos/testimonial-2.mp4.asset.json";
import video3 from "@/assets/testimonial-videos/testimonial-3.mp4.asset.json";
import video4 from "@/assets/testimonial-videos/testimonial-4.mp4.asset.json";
import video5 from "@/assets/testimonial-videos/testimonial-5.mp4.asset.json";
import video6 from "@/assets/testimonial-videos/testimonial-6.mp4.asset.json";
import video7 from "@/assets/testimonial-videos/testimonial-7.mp4.asset.json";
import video8 from "@/assets/testimonial-videos/testimonial-8.mp4.asset.json";
import poster1 from "@/assets/testimonial-videos/poster-1.jpg.asset.json";
import poster2 from "@/assets/testimonial-videos/poster-2.jpg.asset.json";
import poster3 from "@/assets/testimonial-videos/poster-3.jpg.asset.json";
import poster4 from "@/assets/testimonial-videos/poster-4.jpg.asset.json";
import poster5 from "@/assets/testimonial-videos/poster-5.jpg.asset.json";
import poster6 from "@/assets/testimonial-videos/poster-6.jpg.asset.json";
import poster7 from "@/assets/testimonial-videos/poster-7.jpg.asset.json";
import poster8 from "@/assets/testimonial-videos/poster-8.jpg.asset.json";

const videoStories = [
  { src: video1.url, poster: poster1.url },
  { src: video2.url, poster: poster2.url },
  { src: video3.url, poster: poster3.url },
  { src: video4.url, poster: poster4.url },
  { src: video5.url, poster: poster5.url },
  { src: video6.url, poster: poster6.url },
  { src: video7.url, poster: poster7.url },
  { src: video8.url, poster: poster8.url },
];

const TestimonialsSection = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black overflow-hidden">
      {/* Video Testimonials */}
      <div className="racing-container mt-16">
        <div className="text-center mb-8">
          <h3 className="text-white text-2xl sm:text-3xl font-heading font-bold mb-2">
            Watch Their <span className="text-racing-gold">Stories</span>
          </h3>
          <p className="font-body text-steel-gray">Straight from the paddock — riders in their own words.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {videoStories.map((v, i) => (
            <button
              key={i}
              onClick={() => setActiveVideo(v.src)}
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/50 transition-all"
            >
              <img src={v.poster} alt={`Rider video testimonial ${i + 1}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-racing-gold flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 text-racing-black ml-0.5" fill="currentColor" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Trust Badge */}
      <div className="racing-container mt-12">
        <div className="flex flex-wrap justify-center items-center gap-8 text-steel-gray">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-racing-gold text-racing-gold" />
              ))}
            </div>
            <span className="font-heading font-bold text-white">4.9/5</span>
            <span className="text-sm">from 247 Google reviews</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-racing-black/95 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.video
              ref={videoRef}
              key={activeVideo}
              src={activeVideo}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-h-[85vh] max-w-full rounded-xl bg-black"
              autoPlay
              controls
              playsInline
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};


export default TestimonialsSection;
