import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Target, Eye, Settings, Zap, Shield, Gauge, Users } from "lucide-react";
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
import programPersonal from "@/assets/program-personal-new.jpg";

const curriculum = [
  { icon: Target, title: "PRE-SESSION GOAL SETTING", description: "Define clear objectives before hitting the track — tailored entirely to your current level and ambitions." },
  { icon: Eye, title: "SHADOW LAPS BY COACH", description: "Your coach rides with you, observing your technique up close on every lap for real-time assessment." },
  { icon: Gauge, title: "VIDEO DEBRIEF", description: "After every session, review your rides with your coach — pinpointing exactly what to improve." },
  { icon: Settings, title: "CUSTOMIZED DRILLS", description: "Drills designed specifically to target your weak points and accelerate improvement." },
  { icon: Zap, title: "REAL-TIME ADJUSTMENTS", description: "Mid-session corrections and coaching to immediately refine your technique on track." },
  { icon: Shield, title: "WRITTEN IMPROVEMENT PLAN", description: "Take home a detailed post-day plan outlining your progress and next steps." },
];

const programHighlights = [
  { icon: Users, label: "2–3 day intensive sessions" },
  { icon: Target, label: "Multiple coaches per rider" },
  { icon: Eye, label: "Video analysis included" },
  { icon: Gauge, label: "For racing or expert road riding" },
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
  {
    title: "About the Program",
    icon: "🏍️",
    items: [
      { question: "What makes One-on-One coaching different from group programs?", answer: "One-on-One coaching provides a dedicated personal coach who rides with you, offering constant real-time feedback, video analysis, and a customized training plan built entirely around your goals and riding style." },
      { question: "How many days does a session run?", answer: "Sessions typically run for 2-3 days of intensive training. We also offer half-day starter sessions and ongoing monthly training packages for continuous improvement." },
    ],
  },
  {
    title: "What's Included",
    icon: "📦",
    items: [
      { question: "Is video analysis part of the package?", answer: "Yes! Video analysis is a core part of One-on-One coaching. Your coach records your rides and reviews them with you after each session, pinpointing exactly what to improve." },
      { question: "How many coaches will I have?", answer: "You'll have a dedicated lead coach, with additional support coaches available for multi-perspective feedback during your sessions." },
      { question: "Can I choose the circuit?", answer: "Yes, we offer One-on-One coaching at multiple technical circuits. Contact us to discuss your preferred location and we'll arrange accordingly." },
    ],
  },
  {
    title: "Booking",
    icon: "📝",
    items: [
      { question: "How do I book a One-on-One session?", answer: "You can enquire through our lead form on this page or contact us directly. We'll discuss your goals, schedule, and preferred circuit to create the perfect training plan." },
      { question: "Are continuous training packages available?", answer: "Yes! We offer monthly and quarterly training packages for riders who want ongoing coaching and continuous improvement tracking." },
    ],
  },
];

const OneOnOneCoaching = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHero
          badge="EXCLUSIVE"
          badgeColor="bg-electric-cyan text-racing-black"
          headline="Your Learning Curve Takes Off Here."
          subtext="Intensive. Personalized. Transformational. Train one-on-one with our expert coaches at technical circuits."
          intro="Here, your learning curve takes off. With limited entries and multiple coaches, we work intensively over two to three days. At technical circuits, we ride closely with you, offering constant feedback."
          highlights={["Constant real-time coaching feedback on track", "Video reviews and analysis sessions", "Rigorous technical drills for muscle memory", "Real-time adjustments and rapid improvement", "Packages for continuous training available"]}
          backgroundImage={programPersonal}
          defaultProgram="One-on-One Coaching"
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
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What's Included</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">Every session is built around your goals</p>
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
              "Whether you aim to be a better road rider or pursue racing, we offer packages for continuous training."
            </p>
          </div>
        </section>

        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="blogs-articles" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="One-on-One Coaching Graduates" images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <div id="faqs" data-submenu-label="FAQs">
          <ProgramFAQSection faqData={faqData} programName="One-on-One Coaching" />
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

export default OneOnOneCoaching;
