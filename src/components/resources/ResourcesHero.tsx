import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-racing.jpg";

const ResourcesHero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Track racing resource hub" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-racing-black/90 via-racing-black/70 to-racing-black/50" />
      </div>
      
      <div className="racing-container relative z-10 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-pre-heading mb-4">Resources</p>
          <h1 className="text-white mb-6">
            Your Complete Motorcycle Track Racing{" "}
            <span className="text-gradient-gold">Resource Hub</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-steel-gray max-w-2xl leading-relaxed mb-8">
            Explore our gallery of track action, read inspiring rider stories, learn from expert blogs, 
            find answers to your questions, and understand essential safety protocols.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#gallery" className="btn-primary">Explore Gallery</a>
            <a href="#testimonials" className="btn-secondary">Read Success Stories</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResourcesHero;
