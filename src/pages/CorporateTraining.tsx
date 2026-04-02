import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Users, Settings, Shield, Trophy, Zap, Target, Utensils, Camera } from "lucide-react";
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

const highlights = [
  { icon: Settings, title: "FULLY MANAGED EXPERIENCE", description: "End-to-end track day hosting — we handle every detail." },
  { icon: Users, title: "GUIDED SESSIONS FOR ALL", description: "Professionally guided sessions for all experience levels." },
  { icon: Shield, title: "SAFETY FIRST", description: "Comprehensive safety briefings and gear checks." },
  { icon: Trophy, title: "TEAM CHALLENGES", description: "Timed activities and team challenges." },
  { icon: Utensils, title: "PREMIUM HOSPITALITY", description: "Catering packages available." },
  { icon: Target, title: "FULLY CUSTOMISABLE", description: "Every detail customisable to your group." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Corporate team briefing" },
  { src: courseGallery2, caption: "Team building on track" },
  { src: courseGallery3, caption: "Guided track session" },
  { src: courseGallery4, caption: "Paddock hospitality" },
  { src: courseGallery5, caption: "Team challenge event" },
  { src: courseGallery6, caption: "Awards ceremony" },
];

const faqData = [
  { title: "About the Program", icon: "🏢", items: [
    { question: "What is the Corporate Training program?", answer: "A fully managed private track day experience — your team just arrives and rides." },
    { question: "How many participants can join?", answer: "We accommodate groups from 10 to 50+ participants." },
  ]},
  { title: "Customization", icon: "⚙️", items: [
    { question: "Can the session be tailored?", answer: "Absolutely! Every detail is customizable." },
    { question: "What safety measures are in place?", answer: "Comprehensive safety briefings, professional track marshals, on-site medical support." },
  ]},
  { title: "Pricing & Booking", icon: "💰", items: [
    { question: "How do we get a quote?", answer: "Fill out the enquiry form on this page or contact us directly." },
    { question: "How far in advance should we book?", answer: "We recommend 4-6 weeks in advance." },
  ]},
];

const CorporateTraining = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={programSuperbike}
          badge="PRIVATE"
          headline="Your Private Track Day. Effortless. Elevated."
          subtitle="We host and execute your entire private track experience. Just arrive and ride — we handle everything."
        />

        <ExpertTrainers />
        <ProgramHeroBanner headline="India's Premier Corporate Track Day Experience" />

        <section className="py-12 sm:py-16 bg-dark-gray">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                <img src={programSuperbike} alt="Corporate Training" className="w-full h-56 object-cover" />
                <div className="p-6">
                  <span className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-3 py-1 rounded-full mb-3">Private</span>
                  <h3 className="font-heading font-bold text-xl text-white mb-3">Private Track Days — Mad Rabbit Style</h3>
                  <p className="text-steel-gray text-sm leading-relaxed">
                    This is your track day, made effortless. We host and execute your entire private track experience from start to finish.
                  </p>
                </div>
              </div>
              <ProgramLeadForm defaultProgram="Corporate Training" />
            </div>
          </div>
        </section>

        <MadRabbitRiders />
        <DynamicSubNav />
        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>

        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="section-dark scroll-mt-24">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What We Handle</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 max-w-[1200px] mx-auto">
              {highlights.map((mod, i) => (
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
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Corporate Training Events" images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <WhatToWatch />
        <Documentaries />

        <div id="faqs" data-submenu-label="FAQs"><ProgramFAQSection faqData={faqData} programName="Corporate Training" /></div>

        <div className="text-center py-10">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline"><ArrowLeft className="w-4 h-4" /> View All Programs</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CorporateTraining;
