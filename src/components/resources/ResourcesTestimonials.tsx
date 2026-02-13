import { useState } from "react";
import { Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const filterOptions = [
  "All Testimonials", "Level 1 Foundation", "Level 2 Foundation", "Level 3 Advanced",
  "Superbike School", "One-on-One Coaching", "Corporate Training", "Open Track Days",
];

const testimonials = [
  {
    quote: "I was nervous about my first track day but the Mad Rabbit coaches made me feel completely comfortable. Within two days I understood body positioning, proper braking, and racing lines. The FMSCI-certified training gave me confidence to push my limits safely. Best decision I made for my riding journey!",
    name: "Arjun Mehta",
    location: "Bangalore",
    program: "Level 1 Foundation",
    rating: 5,
    date: "January 2026",
    image: testimonial1,
  },
  {
    quote: "After completing Level 1, I knew I wanted more. Level 2 took my skills to another level. The advanced techniques in threshold braking and cornering precision were game-changing. The coaches' attention to detail and personalized feedback helped me shave seconds off my lap times.",
    name: "Priya Sharma",
    location: "Chennai",
    program: "Level 2 Foundation",
    rating: 5,
    date: "December 2025",
    image: testimonial2,
  },
  {
    quote: "Mad Rabbit's Level 3 program prepared me for competitive racing. Learning race craft, overtaking strategies, and competitive starts gave me the edge I needed. Three months after completing the course, I finished on the podium in my first national race!",
    name: "Rohan Singh",
    location: "Mumbai",
    program: "Level 3 Advanced",
    rating: 5,
    date: "November 2025",
    achievement: "Now competing in National Championships",
    image: testimonial3,
  },
  {
    quote: "As a superbike owner, I wanted to unlock my machine's full potential. The Superbike School with full telemetry and one-on-one coaching on 1000cc bikes was incredible. I learned techniques I never knew existed. My riding confidence has skyrocketed!",
    name: "Vikram Patel",
    location: "Pune",
    program: "Superbike School",
    rating: 5,
    date: "October 2025",
    image: coach1,
  },
  {
    quote: "Personalized coaching with a national champion was a dream come true. Every session was tailored to my specific needs. The detailed video analysis helped me identify and correct my mistakes. In just one month, I improved my lap time by 8 seconds!",
    name: "Karthik Reddy",
    location: "Hyderabad",
    program: "One-on-One Coaching",
    rating: 5,
    date: "August 2025",
    achievement: "Improved lap time by 8 seconds",
    image: coach2,
  },
  {
    quote: "We brought our team of 25 for corporate training and it exceeded expectations. The team bonding through racing was phenomenal. Everyone from beginners to experienced riders had a blast. Will definitely book again!",
    name: "Anita Desai",
    location: "HR Manager, Tech Company",
    program: "Corporate Training",
    rating: 5,
    date: "September 2025",
    image: coach3,
  },
];

const trustStats = [
  { value: "4.9/5", label: "Average Rating" },
  { value: "500+", label: "Reviews" },
  { value: "94%", label: "Would Recommend" },
  { value: "2,500+", label: "Satisfied Students" },
];

const ResourcesTestimonials = () => {
  const [activeFilter, setActiveFilter] = useState("All Testimonials");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = activeFilter === "All Testimonials"
    ? testimonials
    : testimonials.filter(t => t.program === activeFilter);

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-racing-black scroll-mt-24">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">Success Stories</p>
          <h2 className="text-white mb-4">
            Rider <span className="text-gradient-gold">Testimonials</span>
          </h2>
          <p className="font-body text-steel-gray max-w-2xl mx-auto">
            Join 2,500+ riders who've transformed their skills and achieved their racing dreams
          </p>
        </div>

        {/* Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {trustStats.map(s => (
            <div key={s.label} className="glass-card text-center py-4">
              <div className="font-stat text-2xl text-racing-gold">{s.value}</div>
              <div className="text-xs text-steel-gray">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filterOptions.map(opt => (
            <button
              key={opt}
              onClick={() => setActiveFilter(opt)}
              className={`px-4 py-2 rounded-full font-heading font-semibold text-xs uppercase whitespace-nowrap transition-all ${
                activeFilter === opt
                  ? "bg-racing-gold text-racing-black"
                  : "bg-light-gray text-steel-gray hover:text-white border border-white/10"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(0, visibleCount).map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-light-gray rounded-xl p-6 border border-white/[0.08] hover:border-racing-gold/30 transition-all"
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-racing-gold/20 mb-3" />
              <p className="font-body text-steel-gray text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3 mb-3">
                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-heading font-semibold text-white text-sm">{t.name}</h4>
                  <p className="text-xs text-medium-gray">{t.location}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
                <span className="premium-tag text-[10px]">{t.program}</span>
                {t.achievement && (
                  <span className="text-[10px] text-racing-gold font-semibold">{t.achievement}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-steel-gray">No testimonials found for this program yet.</p>
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="text-center mt-10">
            <button onClick={() => setVisibleCount(prev => prev + 6)} className="btn-secondary text-sm">Load More</button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-steel-gray mb-4">Ready to write your own success story?</p>
          <Link to="/programs" className="btn-primary text-sm">Book Your Training Today</Link>
        </div>
      </div>
    </section>
  );
};

export default ResourcesTestimonials;
