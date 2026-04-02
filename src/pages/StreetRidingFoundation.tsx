import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Clock, Users, Settings, Bike, Gauge, Target, Eye, CornerDownRight, Shield, Zap } from "lucide-react";
import ExpertTrainers from "@/components/ExpertTrainers";
import ProgramHeroBanner from "@/components/ProgramHeroBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import ProgramLeadForm from "@/components/ProgramLeadForm";
import MadRabbitRiders from "@/components/MadRabbitRiders";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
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
  { icon: Settings, title: "TRACK WALK", description: "A guided walk to help riders familiarize themselves with key sections of the track." },
  { icon: Bike, title: "BASIC MOTORCYCLE GEOMETRY", description: "Exploring how the bike's design affects handling and performance." },
  { icon: Gauge, title: "CONTROLS & SEQUENCE", description: "Learning the functions of each control and how to use them in a coordinated sequence." },
  { icon: Gauge, title: "THROTTLE MANAGEMENT", description: "Developing smoother acceleration and balance by improving throttle control." },
  { icon: Target, title: "BODY POSITIONING", description: "Techniques for correct upper and lower body posture to enhance control." },
  { icon: Eye, title: "VISION MANAGEMENT", description: "Training riders to use their eyes effectively to plan and maintain smooth riding lines." },
  { icon: CornerDownRight, title: "CORNERING TECHNIQUE", description: "Learning how to approach and take corners safely and efficiently." },
  { icon: Shield, title: "BRAKING TECHNIQUE", description: "Understanding braking points and techniques for maximum control." },
  { icon: Settings, title: "COUNTERSTEERING", description: "Practicing countersteering to initiate turns with precision." },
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
  { title: "Getting Started", icon: "🏁", items: [
    { question: "Who is Level 1 & 2 designed for?", answer: "Level 1 & 2 is designed for complete beginners with basic street riding experience, as well as returning riders who want to reset and refine their fundamentals." },
    { question: "Do I need prior track experience to join?", answer: "No prior track experience is required. This program is specifically designed to introduce riders to the track environment safely." },
    { question: "What motorcycle do I need?", answer: "You don't need your own motorcycle. We provide track-ready bikes as part of the program." },
  ]},
  { title: "The Program", icon: "📋", items: [
    { question: "What skills will I learn?", answer: "Basic body positioning, racing lines & cornering arcs, vision and target focus, counter steering mechanics, and throttle and brake control fundamentals." },
    { question: "How long is the program?", answer: "The complete Level 1 & 2 program runs over 4 days — 2 days for Level 1 and 2 days for Level 2." },
    { question: "How many riders are in each batch?", answer: "Batches are limited to 8-10 riders for personalized attention." },
  ]},
  { title: "Enrollment", icon: "📝", items: [
    { question: "How do I enroll?", answer: "You can enroll directly through our website by selecting Level 1 & 2 Foundation and choosing an available date." },
    { question: "What is the fee structure?", answer: "Level 1 starts at ₹12,000 and Level 2 at ₹14,000. The fee includes track bike rental, safety gear, expert coaching, full track access, lunch, and certificate." },
    { question: "Can I get a refund if I cancel?", answer: "Cancellations 15+ days before: full refund minus processing fees. 7-14 days: 50% refund. Within 7 days: non-refundable." },
  ]},
];

const StreetRidingFoundation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={programLevel1}
          badge="FOUNDATION"
          headline="Reset Your Fundamentals. Ride with Clarity."
          subtitle="This is where serious improvement begins. 4 Days · All Skill Levels · Track-Based Learning"
        />

        <ExpertTrainers />
        <ProgramHeroBanner headline="India's Premier Motorcycle Riding Foundations Program" />

        {/* Program Card + Lead Form */}
        <section className="py-12 sm:py-16 bg-dark-gray">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                <img src={programLevel1} alt="Level 1 & 2 Foundation" className="w-full h-56 object-cover" />
                <div className="p-6">
                  <span className="inline-block bg-electric-cyan text-racing-black font-heading font-bold text-xs uppercase px-3 py-1 rounded-full mb-3">Foundation</span>
                  <h3 className="font-heading font-bold text-xl text-white mb-3">Level 1 & Level 2 — Riding Foundations</h3>
                  <p className="text-steel-gray text-sm leading-relaxed">
                    This is where we reset your riding fundamentals. We drill into core skills — body position, racing lines, vision, counter steering, throttle and brake control — so you learn them right the first time.
                  </p>
                </div>
              </div>
              <ProgramLeadForm defaultProgram="Level 1 & 2 — Riding Foundations" />
            </div>
          </div>
        </section>

        <MadRabbitRiders />
        <DynamicSubNav />
        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>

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

        <WhatToWatch />
        <Documentaries />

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
