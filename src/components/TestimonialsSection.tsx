import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Play, X } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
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


const traineeTestimonials = [
  { quote: "Went from complete beginner to finishing on the podium at the National Championship in under a year. The structured approach and data-driven coaching made all the difference.", name: "Amit Sharma", title: "2024 Rookie Champion", improvement: "Lap time: -12 seconds", image: testimonial1 },
  { quote: "As a woman in motorsport, I was nervous. The Mad Rabbit team treated me like any other rider and pushed me to my limits. Now I'm the first female podium finisher in my category.", name: "Sneha Patel", title: "First Female Podium", improvement: "Lap time: -15 seconds", image: testimonial2 },
  { quote: "I brought my corporate team for team-building. The lessons on focus, precision, and split-second decision making have genuinely improved how we work together at the office.", name: "Karthik Reddy", title: "CEO, TechStart India", improvement: "8/10 team satisfaction", image: testimonial3 },
  { quote: "The Level 3 program is world-class. The video analysis and data logging showed me exactly where I was losing time. Fixed it, and won my first race next month.", name: "Rohan Gupta", title: "Regional Champion 2024", improvement: "Lap time: -8 seconds", image: testimonial1 },
  { quote: "I've done track schools abroad. Mad Rabbit's quality matches international standards but at a fraction of the cost. The coach-to-student ratio is unbeatable.", name: "Deepak Iyer", title: "Superbike Owner", improvement: "Confidence: 10x", image: testimonial2 },
  { quote: "From barely able to corner properly to racing competitively in 6 months. The progression system they've built actually works. Worth every rupee.", name: "Meera Krishnan", title: "Level 3 Graduate", improvement: "Lap time: -18 seconds", image: testimonial3 },
];

const trainerTestimonials = [
  { quote: "Coaching at Mad Rabbit gives me the chance to shape the next generation of Indian racers. The structured curriculum and professional environment make it possible to deliver real, measurable results.", name: "Coach Rajesh", title: "Head Coach, 15+ Years", improvement: "200+ students coached", image: testimonial1 },
  { quote: "What sets Mad Rabbit apart is the data-driven approach. We use telemetry and video analysis to give riders objective feedback — it accelerates learning dramatically.", name: "Coach Vikram", title: "National Champion Coach", improvement: "47 champions trained", image: testimonial2 },
  { quote: "Seeing a nervous beginner transform into a confident, skilled track rider in just a few days — that's why I coach. Mad Rabbit's system makes this transformation repeatable.", name: "Coach Anish", title: "Certified Racing Instructor", improvement: "94% student satisfaction", image: testimonial3 },
  { quote: "The one-on-one coaching format allows me to truly customize training for each rider. Every session is different, and every rider leaves measurably better than when they arrived.", name: "Coach Deepak R.", title: "Senior Track Instructor", improvement: "Avg -10s per student", image: testimonial1 },
  { quote: "Mad Rabbit's safety-first culture means I can push riders to their limits knowing every precaution is in place. That confidence translates directly into better coaching outcomes.", name: "Coach Priya", title: "Safety & Training Lead", improvement: "Zero incidents record", image: testimonial2 },
  { quote: "From Level 1 beginners to Superbike School veterans — the variety keeps coaching exciting. Every rider brings a unique challenge, and our system helps me solve it.", name: "Coach Ravi", title: "Multi-Program Instructor", improvement: "500+ track sessions", image: testimonial3 },
];

const TestimonialsSection = () => {
  const [activeTab, setActiveTab] = useState<"trainee" | "trainer">("trainee");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const testimonials = activeTab === "trainee" ? traineeTestimonials : trainerTestimonials;
  const duplicatedTestimonials = [...testimonials, ...testimonials];


  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black overflow-hidden">
      <div className="racing-container mb-12">
        <div className="text-center">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            Success Stories
          </p>
          <h2 className="text-white mb-4">
            Hear From Our Champions
          </h2>
          <p className="font-body text-lg text-steel-gray max-w-2xl mx-auto mb-8">
            Real results from real riders. 94% of our students achieve podium finishes.
          </p>

          {/* Tabs */}
          <div className="flex justify-center gap-3">
            {(["trainee", "trainer"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg font-heading font-semibold text-sm uppercase tracking-wide transition-all ${
                  activeTab === tab
                    ? "bg-racing-gold text-racing-black"
                    : "bg-light-gray text-steel-gray border border-white/10 hover:text-white"
                }`}
              >
                {tab === "trainee" ? "Trainee Testimonials" : "Trainer Testimonials"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Infinite Scroll Testimonials */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-racing-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-racing-black to-transparent z-10" />
        
        <motion.div
          key={activeTab}
          className="flex gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`testimonial-${activeTab}-${index}`}
              className="flex-shrink-0 w-[320px] sm:w-[400px] bg-light-gray rounded-2xl p-6 sm:p-8 border border-white/[0.08]"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
                ))}
              </div>
              
              <p className="font-body text-steel-gray leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.08]">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="font-heading font-bold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-medium-gray">
                    {testimonial.title}
                  </div>
                </div>
                <div className="px-3 py-1 bg-racing-gold/15 rounded-full text-xs font-medium text-racing-gold">
                  {testimonial.improvement}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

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
