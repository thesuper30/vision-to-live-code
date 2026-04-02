import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Settings, Target, Gauge, Eye, Shield, Flag, Users, Timer, CornerDownRight } from "lucide-react";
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
import trackHero from "@/assets/track-hero.jpg";
import programLevel3 from "@/assets/program-level3-new.jpg";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import { useEffect } from "react";

const modules = [
  { icon: Settings, title: "TRACK RIDING RULES", description: "Understanding and following the unique rules of track riding." },
  { icon: CornerDownRight, title: "RACING LINES", description: "Learning to identify and follow racing lines to optimize speed." },
  { icon: Gauge, title: "ACCELERATION & BRAKING POINTS", description: "Developing precise timing for accelerating and braking." },
  { icon: Target, title: "CORNERING AT SPEED", description: "Techniques for safe, controlled cornering at higher speeds." },
  { icon: Users, title: "PASSING RULES & ETIQUETTE", description: "Understanding safe passing strategies and track etiquette." },
  { icon: Eye, title: "UNDERSTANDING YOUR TIRES", description: "Analyzing tire wear patterns and understanding the limits." },
  { icon: Flag, title: "FLAGS & VISUAL COMMUNICATION", description: "Learning race flags and how they're used for communication." },
  { icon: Timer, title: "RACE START PROCEDURE", description: "Standard procedures for starting a race." },
  { icon: Shield, title: "RACE OFFICIALS & ROLES", description: "Introduction to race officials' roles for a safe racing environment." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Advanced cornering drill" },
  { src: courseGallery2, caption: "Trail braking practice" },
  { src: courseGallery3, caption: "Video analysis session" },
  { src: courseGallery4, caption: "Racecraft training" },
  { src: courseGallery5, caption: "On-track coaching" },
  { src: courseGallery6, caption: "Race start procedure" },
];

const faqData = [
  { title: "Eligibility", icon: "🎯", items: [
    { question: "Can I join Level 3 & 4 without completing Level 1 & 2?", answer: "Level 3 & 4 requires completion of Level 1 & 2 as a prerequisite." },
    { question: "What skill level is expected?", answer: "Riders should be comfortable with basic body positioning, braking, and cornering on a track." },
  ]},
  { title: "The Program", icon: "📋", items: [
    { question: "What advanced techniques are covered?", answer: "Advanced body positioning, trail braking mastery, multiple line options, racecraft fundamentals, and video analysis." },
    { question: "Is video analysis included?", answer: "Yes! Our coaches record your rides and review them with you after each session." },
  ]},
  { title: "Logistics", icon: "📍", items: [
    { question: "How many days does the program run?", answer: "Level 3 & 4 is a 2-day intensive program." },
    { question: "What circuits are used?", answer: "MMRT Chennai, Kari Motor Speedway, and other premier racing circuits." },
  ]},
];

const TrackRidingTraining = () => {
  useEffect(() => { document.title = "Track Riding Training | Level 3 & 4"; }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={trackHero}
          badge="ADVANCED"
          headline="Master the Next Level of Your Riding."
          subtitle="Personalized coaching. Advanced technique. Total control. For riders ready to push further."
        />

        <ExpertTrainers />
        <ProgramHeroBanner headline="India's Premier Advanced Riding Techniques Program" />

        <section className="py-12 sm:py-16 bg-dark-gray">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                <img src={programLevel3} alt="Level 3 & 4 Advanced" className="w-full h-56 object-cover" />
                <div className="p-6">
                  <span className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-3 py-1 rounded-full mb-3">Advanced</span>
                  <h3 className="font-heading font-bold text-xl text-white mb-3">Level 3 — Advanced Riding Techniques</h3>
                  <p className="text-steel-gray text-sm leading-relaxed">
                    Level 3 is all about refining your control — personalized for every rider. We sharpen advanced body position, teach trail braking, explore varied lines, and introduce racecraft.
                  </p>
                </div>
              </div>
              <ProgramLeadForm defaultProgram="Level 3 & 4 — Advanced Riding" />
            </div>
          </div>
        </section>

        <MadRabbitRiders />
        <DynamicSubNav />
        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>

        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="max-w-[1200px] mx-auto px-6 py-20 scroll-mt-24">
          <div className="text-center mb-14">
            <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-3">What You Will Learn</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">9 modules covering advanced track riding and racing techniques</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
            {modules.map((mod, i) => (
              <motion.div key={mod.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }} className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 transition-all duration-200">
                <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-racing-gold">
                  <mod.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-foreground font-heading font-bold text-sm uppercase tracking-wider mb-3">{mod.title}</h4>
                <p className="text-muted-foreground text-[13px] leading-relaxed">{mod.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-12 bg-card border-t border-border">
          <div className="racing-container max-w-3xl mx-auto text-center">
            <p className="text-electric-cyan text-base md:text-lg font-medium italic">"No matter where you start, we help you master the next level of your riding."</p>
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
          <ProgramFAQSection faqData={faqData} programName="Level 3 & 4 — Advanced Riding Techniques" />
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

export default TrackRidingTraining;
