import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Clock, Users, Settings, Bike, Gauge, Target, Eye, CornerDownRight, Shield, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHero from "@/components/ProgramHero";
import ProgramFAQSection from "@/components/ProgramFAQSection";
import DynamicSubNav from "@/components/DynamicSubNav";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import ProgramStudentGallery from "@/components/ProgramStudentGallery";
import ProgramGalleryPreview from "@/components/program/ProgramGalleryPreview";
import ProgramBlogPreview from "@/components/program/ProgramBlogPreview";
import ResourcesTestimonials from "@/components/resources/ResourcesTestimonials";
import ResourcesSafety from "@/components/resources/ResourcesSafety";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import programLevel1 from "@/assets/program-level1-new.jpg";

const modules = [
  { icon: Settings, title: "TRACK WALK", description: "A guided walk to help riders familiarize themselves with key sections of the track and understand basic track components." },
  { icon: Bike, title: "BASIC MOTORCYCLE GEOMETRY", description: "Exploring how the bike's design affects handling and performance." },
  { icon: Gauge, title: "CONTROLS & SEQUENCE", description: "Learning the functions of each control and how to use them in a coordinated sequence." },
  { icon: Gauge, title: "THROTTLE MANAGEMENT", description: "Developing smoother acceleration and balance by improving throttle control." },
  { icon: Target, title: "BODY POSITIONING", description: "Techniques for correct upper and lower body posture to enhance control." },
  { icon: Eye, title: "VISION MANAGEMENT", description: "Training riders to use their eyes effectively to plan and maintain smooth riding lines." },
  { icon: CornerDownRight, title: "CORNERING TECHNIQUE", description: "Learning how to approach and take corners safely and efficiently." },
  { icon: Shield, title: "BRAKING TECHNIQUE", description: "Understanding braking points and techniques for maximum control." },
  { icon: Settings, title: "COUNTERSTEERING", description: "Practicing countersteering to initiate turns with precision, especially at higher speeds." },
];

const programHighlights = [
  { icon: Zap, label: "Real-time coaching feedback" },
  { icon: Target, label: "Practical on-track drills" },
  { icon: Gauge, label: "Structured skill progression" },
  { icon: Users, label: "Suitable for beginners and returning riders" },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Foundation training session" },
  { src: courseGallery2, caption: "On-track coaching" },
  { src: courseGallery3, caption: "Body positioning drill" },
  { src: courseGallery4, caption: "Braking technique practice" },
  { src: courseGallery5, caption: "Cornering fundamentals" },
  { src: courseGallery6, caption: "Track walk briefing" },
];

const faqData = [
  {
    title: "Getting Started",
    icon: "🏁",
    items: [
      { question: "Who is Level 1 & 2 designed for?", answer: "Level 1 & 2 is designed for complete beginners with basic street riding experience, as well as returning riders who want to reset and refine their fundamentals. No prior track experience is needed." },
      { question: "Do I need prior track experience to join?", answer: "No prior track experience is required. This program is specifically designed to introduce riders to the track environment safely and progressively." },
      { question: "What motorcycle do I need?", answer: "You don't need your own motorcycle. We provide track-ready bikes as part of the program. Just bring yourself and your enthusiasm!" },
    ],
  },
  {
    title: "The Program",
    icon: "📋",
    items: [
      { question: "What skills will I learn in Level 1 & 2?", answer: "You'll learn basic body positioning, racing lines & cornering arcs, vision and target focus, counter steering mechanics, and throttle and brake control fundamentals." },
      { question: "How long is the program?", answer: "The complete Level 1 & 2 program runs over 4 days — 2 days for Level 1 and 2 days for Level 2. Each day runs from approximately 8 AM to 5 PM." },
      { question: "How many riders are in each batch?", answer: "Batches are limited to 8-10 riders to ensure each participant receives personalized attention and coaching throughout the program." },
    ],
  },
  {
    title: "Enrollment",
    icon: "📝",
    items: [
      { question: "How do I enroll?", answer: "You can enroll directly through our website by selecting Level 1 & 2 Foundation and choosing an available date. Complete the registration form, make payment, and you'll receive confirmation via email." },
      { question: "What is the fee structure?", answer: "Level 1 starts at ₹12,000 and Level 2 at ₹14,000. The fee includes track bike rental, complete safety gear, expert coaching, full track access, lunch, and your certificate." },
      { question: "Can I get a refund if I cancel?", answer: "Cancellations 15+ days before: full refund minus processing fees. 7-14 days: 50% refund. Within 7 days: non-refundable. Free rescheduling if done 7+ days in advance." },
    ],
  },
];

const StreetRidingFoundation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHero
          badge="FOUNDATION"
          headline="Reset Your Fundamentals. Ride with Clarity."
          subtext="This is where serious improvement begins. 4 Days · All Skill Levels · Track-Based Learning"
          intro="This is where we reset your riding fundamentals. We drill into core skills — body position, racing lines, vision, counter steering, throttle and brake control to ensure you learn (or relearn) them correctly. Each skill is broken down into practical drills and real-time coaching."
          highlights={["Basic body position", "Racing lines & cornering arcs", "Vision and target focus", "Counter steering mechanics", "Throttle and brake control fundamentals"]}
          backgroundImage={programLevel1}
          defaultProgram="Level 1 & 2 — Riding Foundations"
        />

        {/* Program Highlights */}
        <section className="py-12 bg-card border-b border-border">
          <div className="racing-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {programHighlights.map((h) => (
                <div key={h.label} className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-racing-gold flex items-center justify-center mb-3">
                    <h.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <span className="text-foreground font-heading font-semibold text-xs uppercase">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DynamicSubNav />

        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>

        {/* Curriculum */}
        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="py-16 bg-background scroll-mt-24">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold text-2xl md:text-3xl uppercase mb-3">What You Will Learn</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">9 modules covering everything from basics to advanced riding techniques</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
              {modules.map((mod, i) => (
                <motion.div key={mod.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.4 }} className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 transition-colors duration-200">
                  <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-racing-gold">
                    <mod.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-foreground font-heading font-bold text-sm uppercase tracking-wider mb-3">{mod.title}</h4>
                  <p className="text-muted-foreground text-[13px] leading-relaxed">{mod.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="py-12 bg-card border-t border-border">
          <div className="racing-container max-w-3xl mx-auto text-center">
            <p className="text-electric-cyan text-base md:text-lg font-medium italic leading-relaxed">
              "Learn right. Unlearn wrong. Ride with clarity and confidence. This is where your MadRabbit journey begins."
            </p>
          </div>
        </section>

        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="blogs-articles" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <div id="faqs" data-submenu-label="FAQs">
          <ProgramFAQSection faqData={faqData} programName="Level 1 & 2 — Riding Foundations" />
        </div>

        <div className="text-center py-12">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline">
            <ArrowLeft className="w-4 h-4" /> View All Courses
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StreetRidingFoundation;
