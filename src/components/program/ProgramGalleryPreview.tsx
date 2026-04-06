import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ProgramGalleryPreviewProps {
  images: { src: string; caption: string }[];
}

const defaultImages = [
  { src: "", caption: "Training session" },
];

const ProgramGalleryPreview = ({ images }: ProgramGalleryPreviewProps) => {
  return (
    <section className="py-16 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">Photos & Videos</p>
          <h2 className="text-white mb-4">
            Track <span className="text-gradient-gold">Gallery</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-[1200px] mx-auto">
          {images.slice(0, 6).map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute inset-0 border-2 border-racing-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-body text-xs text-white line-clamp-2">{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/resources#gallery" className="btn-secondary text-sm">View Full Gallery</Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramGalleryPreview;
