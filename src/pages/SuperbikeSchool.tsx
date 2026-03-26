import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Gauge, Target, Shield, Zap, Eye, Settings, Users } from "lucide-react";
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
import programSuperbike from "@/assets/program-superbike-new.jpg";

const curriculum = [
  { icon: Gauge, title: "PRECISION THROTTLE CONTROL", description: "Master throttle control at high RPM for seamless power delivery through corners and straights." },
  { icon: Shield, title: "ADVANCED BRAKING STABILITY", description: "Develop braking techniques that maintain stability at extreme speeds and heavy deceleration zones." },
  { icon: Target, title: "HIGH-SPEED LINE SELECTION", description: "Learn optimal line selection and corner exits that maximize speed while maintaining full control." },
  { icon: Zap, title: "SUPERBIKE BODY POSITIONING", description: "Body positioning tailored for superbike aerodynamics — reducing drag and improving cornering grip." },
  { icon: Eye, title: "EXTREME LEAN ANGLE MANAGEMENT", description: "Managing bike stability at extreme lean angles unique to high-performance superbikes." },
  { icon: Settings, title: "POWER-TO-WEIGHT DYNAMICS", description: "Understanding how superbike power-to-weight ratios affect acceleration, braking, and cornering." },
];

const programHighlights = [
  { icon: Zap, label: "Superbike-specific drills" },
  { icon: Gauge, label: "Extreme speed control techniques" },
  { icon: Target, label: "Expert-level coaching" },
  { icon: Users, label: "Limited batch sizes for focused training" },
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
  {
    title: "Eligibility",
    icon: "🎯",
    items: [
      { question: "What qualifies as a superbike for this program?", answer: "Any motorcycle 600cc and above qualifies for our Superbike School. This includes sport bikes, super sport bikes, and high-performance naked bikes." },
      { question: "Do I need Level 1–4 before joining Superbike School?", answer: "While prior track experience is recommended, Level 1-4 certification is not mandatory. However, riders should be comfortable handling high-performance machines. We assess each rider's skill level before the program begins." },
    ],
  },
  {
    title: "The Program",
    icon: "📋",
    items: [
      { question: "What advanced techniques are covered?", answer: "We cover precision throttle control at high RPM, advanced braking stability at speed, high-speed line selection, superbike-specific body positioning, and managing stability at extreme lean angles." },
      { question: "What is the batch size?", answer: "Batches are limited to 4-6 riders to ensure each participant receives focused, personalized coaching throughout the program." },
      { question: "Is this for racing or road riding improvement?", answer: "Superbike School is designed for both. Whether you ride on the street or aspire to race, the skills taught translate directly to safer and faster riding in any environment." },
    ],
  },
  {
    title: "Logistics",
    icon: "📍",
    items: [
      { question: "Where are sessions held?", answer: "Sessions are held at premier racing circuits across India, including MMRT Chennai and Kari Motor Speedway. Contact us for specific session locations and dates." },
      { question: "What gear is required?", answer: "Full safety gear is mandatory — full-face helmet, full racing suit, gloves, and boots. We can provide gear if needed as part of the program package." },
    ],
  },
];

const SuperbikeSchool = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHero
          badge="PREMIUM"
          headline="Raw Speed Meets Elite Control."
          subtext="Built exclusively for high-performance machine riders. Where power becomes precision."
          intro="Our Superbike School program is built exclusively for high-performance machine riders. Here, we dive deep into the unique demands of superbike handling — from harnessing immense power to mastering stability at extreme speeds."
          highlights={["Precision throttle control at high RPM", "Advanced braking stability at speed", "High-speed line selection and corner exits", "Body positioning for superbike aerodynamics", "Managing bike stability at extreme lean angles"]}
          backgroundImage={programSuperbike}
          defaultProgram="Superbike School"
        />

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

        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="section-light scroll-mt-24">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What We Cover</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">Specialized drills designed for superbike performance</p>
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

        <section className="py-12 bg-card border-t border-border">
          <div className="racing-container max-w-3xl mx-auto text-center">
            <p className="text-electric-cyan text-base md:text-lg font-medium italic leading-relaxed">
              "This is where superbike riders refine their edge — power and precision in perfect harmony."
            </p>
          </div>
        </section>

        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="blogs-articles" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Superbike School Graduates" images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <div id="faqs" data-submenu-label="FAQs">
          <ProgramFAQSection faqData={faqData} programName="Superbike School" />
        </div>

        <div className="text-center py-10">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline">
            <ArrowLeft className="w-4 h-4" /> View All Programs
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SuperbikeSchool;
