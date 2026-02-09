import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "./TestimonialCard";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    quote:
      "Mad Rabbit Racing transformed my riding completely. In just 2 days, I learned techniques that would have taken years on my own. The coaches are incredible and the safety standards are top-notch.",
    name: "Vikram Reddy",
    program: "Level 1 & 2 Graduate",
    rating: 5,
    image: testimonial1,
  },
  {
    quote:
      "As a woman entering a male-dominated sport, I was nervous. But the team at Mad Rabbit made me feel welcome and pushed me to achieve things I never thought possible. Now I'm racing competitively!",
    name: "Ananya Krishnan",
    program: "Level 3 Advanced",
    rating: 5,
    image: testimonial2,
  },
  {
    quote:
      "I brought my entire corporate team for a team-building event. Not only did we have an incredible time, but the lessons on focus, precision, and teamwork translated directly to our work. Highly recommend!",
    name: "Suresh Menon",
    program: "Corporate Training",
    rating: 5,
    image: testimonial3,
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
    <section className="py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-pre-heading mb-4 block">WHAT OUR STUDENTS SAY</span>
          <h2 className="text-racing-black mb-6">
            SUCCESS <span className="text-gradient-gold">STORIES</span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 z-10 w-14 h-14 bg-white rounded-xl shadow-premium flex items-center justify-center transition-all duration-300 hover:bg-electric-cyan hover:text-white hover:shadow-premium-lg hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 z-10 w-14 h-14 bg-white rounded-xl shadow-premium flex items-center justify-center transition-all duration-300 hover:bg-electric-cyan hover:text-white hover:shadow-premium-lg hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial Cards */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="w-full flex-shrink-0 px-4">
                  <TestimonialCard {...testimonial} />
                </div>
              ))}
            </div>
          </div>

          {/* Dots Pagination */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-electric-cyan w-8" 
                    : "bg-steel-gray/30 hover:bg-steel-gray/50"
                }`}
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