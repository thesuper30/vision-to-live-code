import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import heroImage from "@/assets/victory-celebration.jpg";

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
];

const SuccessStories = () => {
  const [activeTab, setActiveTab] = useState<"trainee" | "trainer">("trainee");
  const testimonials = activeTab === "trainee" ? traineeTestimonials : trainerTestimonials;
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={heroImage}
          headline="Success Stories"
          subtitle="Real riders. Real results. Hear from the Mad Rabbit community — stories of transformation, triumph, and track mastery."
          badge="REAL STORIES"
        />

        {/* Testimonials — matches Home page "Hear From Our Champions" */}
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

          {/* Infinite Scroll Testimonials — same as Home page */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-racing-black to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-racing-black to-transparent z-10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                className="flex gap-6"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                initial={{ opacity: 0 }}
                exit={{ opacity: 0 }}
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
            </AnimatePresence>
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
        </section>

        {/* CTA Buttons Section */}
        <section className="py-12 bg-racing-black">
          <div className="racing-container">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-8 py-4 rounded-xl hover:bg-racing-gold/90 transition-colors"
              >
                Explore Upcoming Events
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-heading font-bold text-sm uppercase px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
              >
                View Our Programs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <VideoTestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default SuccessStories;
