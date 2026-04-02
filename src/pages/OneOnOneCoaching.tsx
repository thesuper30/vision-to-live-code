import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Target, Eye, Settings, Zap, Shield, Gauge, Users } from "lucide-react";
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
import programPersonal from "@/assets/program-personal-new.jpg";

const curriculum = [
  { icon: Target, title: "PRE-SESSION GOAL SETTING", description: "Define clear objectives tailored to your current level." },
  { icon: Eye, title: "SHADOW LAPS BY COACH", description: "Your coach rides with you, observing every lap for real-time assessment." },
  { icon: Gauge, title: "VIDEO DEBRIEF", description: "Review your rides with your coach after every session." },
  { icon: Settings, title: "CUSTOMIZED DRILLS", description: "Drills designed to target your weak points." },
  { icon: Zap, title: "REAL-TIME ADJUSTMENTS", description: "Mid-session corrections to refine your technique." },
  { icon: Shield, title: "WRITTEN IMPROVEMENT PLAN", description: "Take home a detailed post-day plan." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Personal coaching session" },
  { src: courseGallery2, caption: "Shadow laps with coach" },
  { src: courseGallery3, caption: "Video debrief session" },
  { src: courseGallery4, caption: "Customized drill work" },
  { src: courseGallery5, caption: "On-track feedback" },
  { src: courseGallery6, caption: "Improvement plan review" },
];

const faqData = [
  { title: "About the Program", icon: "🏍️", items: [
    { question: "What makes One-on-One different?", answer: "Dedicated personal coach who rides with you, offering constant real-time feedback." },
    { question: "How many days does a session run?", answer: "Sessions typically run for 2-3 days of intensive training." },
  ]},
  { title: "What's Included", icon: "📦", items: [
    { question: "Is video analysis included?", answer: "Yes! Video analysis is a core part of the coaching." },
    { question: "Can I choose the circuit?", answer: "Yes, we offer coaching at multiple technical circuits." },
  ]},
  { title: "Booking", icon: "📝", items: [
    { question: "How do I book?", answer: "Enquire through the form on this page or contact us directly." },
    { question: "Are continuous packages available?", answer: "Yes! We offer monthly and quarterly training packages." },
  ]},
];

const OneOnOneCoaching = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={programPersonal}
          badge="EXCLUSIVE"
          headline="Your Learning Curve Takes Off Here."
          subtitle="Intensive. Personalized. Transformational. Train one-on-one with our expert coaches at technical circuits."
        />

        <ExpertTrainers />
        <ProgramHeroBanner headline="India's Premier One-on-One Coaching Program" />

        <section className="py-12 sm:py-16 bg-dark-gray">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                <img src={programPersonal} alt="One-on-One Coaching" className="w-full h-56 object-cover" />
                <div className="p-6">
                  <span className="inline-block bg-electric-cyan text-racing-black font-heading font-bold text-xs uppercase px-3 py-1 rounded-full mb-3">Exclusive</span>
                  <h3 className="font-heading font-bold text-xl text-white mb-3">One-on-One — Personalized Sessions</h3>
                  <p className="text-steel-gray text-sm leading-relaxed">
                    With limited entries and multiple coaches, we work intensively over two to three days, delivering constant feedback and video reviews.
                  </p>
                </div>
              </div>
              <ProgramLeadForm defaultProgram="One-on-One Coaching" />
            </div>
          </div>
        </section>

        <MadRabbitRiders />
        <DynamicSubNav />
        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>

        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="section-light scroll-mt-24">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What's Included</h2>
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
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="One-on-One Coaching Graduates" images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <WhatToWatch />
        <Documentaries />

        <div id="faqs" data-submenu-label="FAQs"><ProgramFAQSection faqData={faqData} programName="One-on-One Coaching" /></div>

        <div className="text-center py-10">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline"><ArrowLeft className="w-4 h-4" /> View All Programs</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OneOnOneCoaching;
