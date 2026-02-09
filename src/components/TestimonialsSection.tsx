import { motion } from "framer-motion";
import { Star } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    quote: "Went from complete beginner to finishing on the podium at the National Championship in under a year. The structured approach and data-driven coaching made all the difference.",
    name: "Amit Sharma",
    title: "2024 Rookie Champion",
    improvement: "Lap time: -12 seconds",
    image: testimonial1,
  },
  {
    quote: "As a woman in motorsport, I was nervous. The Mad Rabbit team treated me like any other rider and pushed me to my limits. Now I'm the first female podium finisher in my category.",
    name: "Sneha Patel",
    title: "First Female Podium",
    improvement: "Lap time: -15 seconds",
    image: testimonial2,
  },
  {
    quote: "I brought my corporate team for team-building. The lessons on focus, precision, and split-second decision making have genuinely improved how we work together at the office.",
    name: "Karthik Reddy",
    title: "CEO, TechStart India",
    improvement: "8/10 team satisfaction",
    image: testimonial3,
  },
  {
    quote: "The Level 3 program is world-class. The video analysis and data logging showed me exactly where I was losing time. Fixed it, and won my first race next month.",
    name: "Rohan Gupta",
    title: "Regional Champion 2024",
    improvement: "Lap time: -8 seconds",
    image: testimonial1,
  },
  {
    quote: "I've done track schools abroad. Mad Rabbit's quality matches international standards but at a fraction of the cost. The coach-to-student ratio is unbeatable.",
    name: "Deepak Iyer",
    title: "Superbike Owner",
    improvement: "Confidence: 10x",
    image: testimonial2,
  },
  {
    quote: "From barely able to corner properly to racing competitively in 6 months. The progression system they've built actually works. Worth every rupee.",
    name: "Meera Krishnan",
    title: "Level 3 Graduate",
    improvement: "Lap time: -18 seconds",
    image: testimonial3,
  },
];

const TestimonialsSection = () => {
  // Double the array for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-light-gray overflow-hidden">
      <div className="racing-container mb-12">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            Success Stories
          </p>
          <h2 className="text-racing-black mb-4">
            Hear From Our Champions
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto">
            Real results from real riders. 94% of our students achieve podium finishes.
          </p>
        </div>
      </div>

      {/* Infinite Scroll Testimonials */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-light-gray to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-light-gray to-transparent z-10" />
        
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`testimonial-${index}`}
              className="flex-shrink-0 w-[400px] bg-white rounded-2xl p-8 border border-steel-gray/10"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="font-body text-racing-black leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-steel-gray/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="font-heading font-bold text-racing-black">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-medium-gray">
                    {testimonial.title}
                  </div>
                </div>
                <div className="px-3 py-1 bg-light-gray rounded-full text-xs font-medium text-electric-cyan">
                  {testimonial.improvement}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Trust Badge */}
      <div className="racing-container mt-12">
        <div className="flex flex-wrap justify-center items-center gap-8 text-medium-gray">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-racing-gold text-racing-gold" />
              ))}
            </div>
            <span className="font-heading font-bold text-racing-black">4.9/5</span>
            <span className="text-sm">from 247 Google reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
