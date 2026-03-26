import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Settings, Target, Gauge, Eye, Shield, Flag, Users, Timer, CornerDownRight } from "lucide-react";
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
import trackHero from "@/assets/track-hero.jpg";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import { useEffect } from "react";

const modules = [
  { icon: Settings, title: "TRACK RIDING RULES", description: "Understanding and following the unique rules of track riding, distinct from public road regulations, with a focus on safety and racecraft." },
  { icon: CornerDownRight, title: "RACING LINES", description: "Learning to identify and follow racing lines to optimize speed and efficiency through each corner." },
  { icon: Gauge, title: "ACCELERATION & BRAKING POINTS", description: "Developing precise timing and techniques for accelerating and braking within track limits." },
  { icon: Target, title: "CORNERING AT SPEED", description: "Techniques for safe, controlled cornering at higher speeds, improving track control and performance." },
  { icon: Users, title: "PASSING RULES & ETIQUETTE", description: "Understanding safe passing strategies and track etiquette to enhance rider safety and respect for fellow riders." },
  { icon: Eye, title: "UNDERSTANDING YOUR TIRES", description: "Analyzing tire wear patterns and understanding the limits of tire life, helping riders identify when to adjust their riding style or replace tires for optimum safety and performance." },
  { icon: Flag, title: "FLAGS & VISUAL COMMUNICATION", description: "Learning the meanings of various race flags and how they're used for communication during track sessions." },
  { icon: Timer, title: "RACE START PROCEDURE", description: "Covering the standard procedures for starting a race, including grid positions, signaling, and timing." },
  { icon: Shield, title: "RACE OFFICIALS & ROLES", description: "An introduction to the roles of race officials, including marshals, race directors, and technical inspectors, to ensure a safe racing environment." },
];

const programHighlights = [
  { icon: Target, label: "Personalized coaching approach" },
  { icon: Eye, label: "Video analysis sessions" },
  { icon: Gauge, label: "Trail braking & racecraft" },
  { icon: Users, label: "For riders who completed Level 1 & 2" },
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
  {
    title: "Eligibility",
    icon: "🎯",
    items: [
      { question: "Can I join Level 3 & 4 without completing Level 1 & 2?", answer: "Level 3 & 4 requires completion of Level 1 & 2 as a prerequisite. This ensures all riders have the foundational skills needed for advanced training." },
      { question: "What skill level is expected?", answer: "Riders should have completed Level 1 & 2 and be comfortable with basic body positioning, braking, and cornering on a track. We assess each rider's readiness before enrollment." },
    ],
  },
  {
    title: "The Program",
    icon: "📋",
    items: [
      { question: "What advanced techniques are covered?", answer: "Level 3 & 4 covers advanced body positioning, trail braking mastery, multiple line options for different corners, racecraft fundamentals, and video analysis for rapid improvement." },
      { question: "Is video analysis included?", answer: "Yes! Our coaches follow and record your rides on track, then break down exactly what you're doing in detailed video review sessions for rapid improvement." },
      { question: "How is it personalized to each rider?", answer: "We personalize this stage for every rider, knowing you come from different schools, backgrounds, and experiences. We step into your riding shoes to guide you toward becoming the best track rider you can be." },
    ],
  },
  {
    title: "Logistics",
    icon: "📍",
    items: [
      { question: "How many days does the program run?", answer: "Level 3 & 4 is a 2-day intensive program. Each day runs from approximately 8 AM to 5 PM with multiple on-track sessions." },
      { question: "What circuits are used?", answer: "We conduct Level 3 & 4 training at multiple circuits including MMRT Chennai, Kari Motor Speedway, and other premier racing circuits across India." },
    ],
  },
];

const TrackRidingTraining = () => {
  useEffect(() => {
    document.title = "Track Riding Training | Level 3 & 4";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHero
          badge="ADVANCED"
          headline="Master the Next Level of Your Riding."
          subtext="Personalized coaching. Advanced technique. Total control. For riders ready to push further."
          intro="Level 3 & 4 is all about refining your control — and it's never one-size-fits-all. We personalize this stage for every rider, knowing you come from different schools, backgrounds, and experiences. We step into your riding shoes to guide you toward becoming the best track rider you can be."
          highlights={["Personalized advanced body position work", "Trail braking mastery", "Multiple line options for different corners", "Racecraft fundamentals adapted to your style", "Video analysis for rapid improvement"]}
          backgroundImage={trackHero}
          defaultProgram="Level 3 & 4 — Advanced Riding"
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

        <section id="what-youll-learn" data-submenu-label="What You'll Learn" className="max-w-[1200px] mx-auto px-6 py-20 scroll-mt-24">
          <div className="text-center mb-14">
            <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-3">What You Will Learn</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">9 modules covering advanced track riding and racing techniques</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
            {modules.map((mod, i) => (
              <motion.div key={mod.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }} className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200 group">
                <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-racing-gold group-hover:shadow-[0_0_16px_hsl(var(--racing-gold)/0.4)] transition-shadow duration-200">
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
            <p className="text-electric-cyan text-base md:text-lg font-medium italic leading-relaxed">
              "No matter where you start, we help you master the next level of your riding."
            </p>
          </div>
        </section>

        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="blogs-articles" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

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
