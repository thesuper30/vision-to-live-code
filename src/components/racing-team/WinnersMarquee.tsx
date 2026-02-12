import { motion } from "framer-motion";
import { Flag } from "lucide-react";
import winner1 from "@/assets/winners/winner-1.jpg";
import winner2 from "@/assets/winners/winner-2.jpg";
import winner3 from "@/assets/winners/winner-3.jpg";
import winner4 from "@/assets/winners/winner-4.jpg";
import winner5 from "@/assets/winners/winner-5.jpg";
import winner6 from "@/assets/winners/winner-6.jpg";
import winner7 from "@/assets/winners/winner-7.jpg";
import winner8 from "@/assets/winners/winner-8.jpg";
import winner9 from "@/assets/winners/winner-9.jpg";

const images = [winner1, winner2, winner3, winner4, winner5, winner6, winner7, winner8, winner9];

const WinnersMarquee = () => {
  return (
    <section className="section-light overflow-hidden">
      <div className="racing-container mb-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Flag className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Champions</span>
          </div>
          <h2 className="text-foreground mb-4">Winners Gallery</h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Celebrating the achievements of our riders who completed their
            training with flying colors.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark-gray to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark-gray to-transparent z-10" />

        <motion.div
          className="flex gap-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          {[...images, ...images].map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-60 aspect-[4/3] rounded-xl overflow-hidden"
            >
              <img
                src={img}
                alt={`Winner ${(i % 9) + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WinnersMarquee;
