import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Camera } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import racing5 from "@/assets/gallery/racing-5.jpg";
import racing6 from "@/assets/gallery/racing-6.jpg";

const images = [
  { src: gallery1, alt: "Track day action" },
  { src: racing5, alt: "Blue bike cornering" },
  { src: gallery2, alt: "Podium celebration" },
  { src: gallery3, alt: "Training session" },
  { src: racing6, alt: "Close-up lean angle" },
  { src: gallery4, alt: "Pit facilities" },
];

const RaceGalleryPreview = () => {
  return (
    <section className="section-accent">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Camera className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Photo Gallery</span>
          </div>
          <h2 className="text-foreground mb-4">
            Moments From The <span className="text-gradient-gold">Track</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Action shots, victories, and behind-the-scenes moments from our races and events
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="relative group rounded-xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-racing-black/0 group-hover:bg-racing-black/40 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold text-sm uppercase hover:underline"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RaceGalleryPreview;
