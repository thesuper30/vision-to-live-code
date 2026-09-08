import { Link } from "react-router-dom";
import { ArrowLeft, Gauge, Target, Shield, Zap, Eye, Settings } from "lucide-react";
import ExpertTrainers from "@/components/ExpertTrainers";
import StackingModules from "@/components/StackingModules";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHeroBanner from "@/components/ProgramHeroBanner";
import ProgramLeadForm from "@/components/ProgramLeadForm";

import ProgramFAQSection from "@/components/ProgramFAQSection";
import DynamicSubNav from "@/components/DynamicSubNav";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import ProgramStudentGallery from "@/components/ProgramStudentGallery";
import ProgramGalleryPreview from "@/components/program/ProgramGalleryPreview";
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
    { question: "Do I need my own motorcycle?", answer: "Yes, Superbike School requires you to bring your own superbike (600cc and above). We also have track-ready motorcycles on rent in case you can't get your own." },
    { question: "Do I need my own riding gear?", answer: "Always a good idea to get your own, but we also provide a limited number of safety riding gear on rent except helmets." },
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
        <ProgramHeroBanner
          headline="Premier Superbike School & High-Performance Training in India"
          nextBatchDate="Next batch: May 5"
        />

        <div id="enquiry" data-submenu-label="Enquiry">
          <section className="py-12 sm:py-16 bg-dark-gray">
            <div className="racing-container">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                  <img src={programSuperbike} alt="Superbike School" width={600} height={224} loading="eager" className="w-full h-56 object-cover object-center" />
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
        </div>

        <DynamicSubNav />
        <div id="what-youll-learn" data-submenu-label="What You'll Learn">
          <StackingModules modules={curriculum} heading="What We Cover" />
        </div>

        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>
        <div id="expert-trainers" data-submenu-label="Expert Trainers"><ExpertTrainers /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Superbike School Graduates" images={galleryImages} /></div>
        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>


        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>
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
