import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote, Play } from "lucide-react";
import { RevealOnScroll, MagneticButton } from "./animations";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    quote:
      "The Level 3 program transformed my riding. Within 6 months, I secured my first podium at the National Championship. The coaches' attention to detail and data-driven approach is unmatched.",
    name: "Amit Sharma",
    program: "Level 3 Graduate | 2024 Rookie Champion",
    rating: 5,
    image: testimonial1,
    lapImprovement: "8 seconds faster",
  },
  {
    quote:
      "As a woman entering a male-dominated sport, I was nervous. But the team at Mad Rabbit made me feel welcome and pushed me to achieve things I never thought possible. Now I'm racing competitively!",
    name: "Sneha Patel",
    program: "First Female Podium Finisher",
    rating: 5,
    image: testimonial2,
    lapImprovement: "12 seconds faster",
  },
  {
    quote:
      "I brought my entire corporate team for a team-building event. Not only did we have an incredible time, but the lessons on focus, precision, and teamwork translated directly to our work.",
    name: "Karthik Reddy",
    program: "From Beginner to Regional Champion",
    rating: 5,
    image: testimonial3,
    lapImprovement: "15 seconds faster",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-28 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-racing-gold/10 text-racing-gold text-sm font-semibold uppercase tracking-wider mb-6">
            Success Stories
          </span>
          <h2 className="text-racing-black mb-6">
            WHAT OUR <span className="text-gradient-gold">CHAMPIONS</span> SAY
          </h2>
          
          {/* Google Reviews Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white shadow-premium">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
              ))}
            </div>
            <span className="font-heading font-bold text-racing-black">4.9</span>
            <span className="text-medium-gray font-body text-sm">from 247 reviews</span>
          </div>
        </RevealOnScroll>

        {/* Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Arrows */}
          <MagneticButton strength={0.3} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-20 z-10">
            <motion.button
              onClick={prevSlide}
              className="w-14 h-14 bg-white rounded-xl shadow-premium flex items-center justify-center hover:bg-electric-cyan hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </MagneticButton>

          <MagneticButton strength={0.3} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-20 z-10">
            <motion.button
              onClick={nextSlide}
              className="w-14 h-14 bg-white rounded-xl shadow-premium flex items-center justify-center hover:bg-electric-cyan hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </MagneticButton>

          {/* Testimonial Cards */}
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-premium-lg relative overflow-hidden">
                  {/* Decorative gradient */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-electric-cyan via-racing-gold to-electric-cyan" />
                  
                  {/* Large Quote Mark */}
                  <div className="absolute top-8 right-8 opacity-10">
                    <Quote className="w-24 h-24 text-electric-cyan" />
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-8 items-center">
                    {/* Image */}
                    <div className="relative">
                      <motion.div
                        className="aspect-square rounded-2xl overflow-hidden shadow-xl"
                        whileHover={{ scale: 1.02 }}
                      >
                        <img
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      
                      {/* Lap Improvement Badge */}
                      <motion.div
                        className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-gradient-to-r from-electric-cyan to-blue-500 text-white font-heading font-bold text-sm shadow-lg"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        {testimonials[currentIndex].lapImprovement}
                      </motion.div>
                    </div>
                    
                    {/* Content */}
                    <div className="md:col-span-2">
                      {/* Stars */}
                      <motion.div 
                        className="flex gap-1 mb-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                          >
                            <Star
                              className={`w-6 h-6 ${
                                i < testimonials[currentIndex].rating 
                                  ? "fill-racing-gold text-racing-gold" 
                                  : "fill-steel-gray/20 text-steel-gray/20"
                              }`}
                            />
                          </motion.div>
                        ))}
                      </motion.div>
                      
                      {/* Quote */}
                      <p className="font-body text-xl text-dark-gray leading-relaxed mb-8">
                        "{testimonials[currentIndex].quote}"
                      </p>
                      
                      {/* Author */}
                      <div>
                        <div className="font-heading font-bold text-xl text-racing-black">
                          {testimonials[currentIndex].name}
                        </div>
                        <div className="font-body text-electric-cyan font-medium">
                          {testimonials[currentIndex].program}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Pagination */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-electric-cyan w-8" 
                    : "bg-steel-gray/30 hover:bg-steel-gray/50 w-3"
                }`}
                whileHover={{ scale: 1.2 }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
