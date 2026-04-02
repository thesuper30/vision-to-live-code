import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Gauge, Target, Shield, Zap, Eye, Settings, Users } from "lucide-react";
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
import programSuperbike from "@/assets/program-superbike-new.jpg";

const curriculum = [
  { icon: Gauge, title: "PRECISION THROTTLE CONTROL", description: "Master throttle control at high RPM for seamless power delivery." },
  { icon: Shield, title: "ADVANCED BRAKING STABILITY", description: "Develop braking techniques that maintain stability at extreme speeds." },
  { icon: Target, title: "HIGH-SPEED LINE SELECTION", description: "Learn optimal line selection and corner exits." },
  { icon: Zap, title: "SUPERBIKE BODY POSITIONING", description: "Body positioning tailored for superbike aerodynamics." },
  { icon: Eye, title: "EXTREME LEAN ANGLE MANAGEMENT", description: "Managing bike stability at extreme lean angles." },
  { icon: Settings, title: "POWER-TO-WEIGHT DYNAMICS", description: "Understanding how superbike power-to-weight ratios affect riding." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Superbike cornering at speed" },
  { src: courseGallery2, caption: "High-performance braking drill" },
  { src: courseGallery3, caption: "Body positioning for superbikes" },
  { src: courseGallery4, caption: "Lean angle management" },
  { src: courseGallery5, caption: "Throttle control exercise" },
  { src: courseGallery6, caption: "Track session debrief" },
];

const faqData = [
  { title: "Eligibility", icon: "🎯", items: [
    { question: "What qualifies as a superbike?", answer: "Any motorcycle 600cc and above qualifies." },
    { question: "Do I need Level 1–4 before joining?", answer: "Prior track experience is recommended but not mandatory." },
  ]},
  { title: "The Program", icon: "📋", items: [
    { question: "What advanced techniques are covered?", answer: "Precision throttle control, advanced braking, high-speed line selection, superbike body positioning, and extreme lean angles." },
    { question: "What is the batch size?", answer: "Batches are limited to 4-6 riders." },
  ]},
  { title: "Logistics", icon: "📍", items: [
    { question: "Where are sessions held?", answer: "Premier racing circuits including MMRT Chennai and Kari Motor Speedway." },
    { question: "What gear is required?", answer: "Full safety gear is mandatory — full-face helmet, full racing suit, gloves, and boots." },
  ]},
];

const SuperbikeSchool = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={programSuperbike}
          badge="PREMIUM"
          headline="Raw Speed Meets Elite Control."
          subtitle="Built exclusively for high-performance machine riders. Where power becomes precision."
        />

        <ExpertTrainers />
        <ProgramHeroBanner headline="India's Premier Superbike Training Program" />

        <section className="py-12 sm:py-16 bg-dark-gray">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                <img src={programSuperbike} alt="Superbike School" className="w-full h-56 object-cover" />
                <div className="p-6">
                  <span className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-3 py-1 rounded-full mb-3">Premium</span>
                  <h3 className="font-heading font-bold text-xl text-white mb-3">Superbike School — High-Performance Riders</h3>
                  <p className="text-steel-gray text-sm leading-relaxed">
                    Our superbike program dives deep into the unique demands of superbike handling — from harnessing immense power to mastering stability at extreme speeds.
                  </p>
                </div>
              </div>
              <ProgramLeadForm defaultProgram="Superbike School" />
            </div>
          </div>
        </section>

        <MadRabbitRiders />
        <DynamicSubNav />
        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>

        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="section-light scroll-mt-24">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What We Cover</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 max-w-[1200px] mx-auto">
              {curriculum.map((mod, i) => (
                <motion.div key={mod.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.4 }} className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 transition-colors duration-200">
                  <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-racing-gold">
                    <mod.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <h4 className="text-foreground font-heading font-bold text-sm uppercase tracking-wider mb-3">{mod.title}</h4>
                  <p className="text-muted-foreground text-[13px] leading-relaxed">{mod.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="blogs-articles" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Superbike School Graduates" images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <WhatToWatch />
        <Documentaries />

        <div id="faqs" data-submenu-label="FAQs"><ProgramFAQSection faqData={faqData} programName="Superbike School" /></div>

        <div className="text-center py-10">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline"><ArrowLeft className="w-4 h-4" /> View All Programs</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SuperbikeSchool;
