import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Users, Shield, Zap, Target, Trophy, Wrench, Eye, CheckCircle } from "lucide-react";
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
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const expectations = [
  { icon: Users, title: "SPLIT BY EXPERIENCE", description: "Sessions split by experience level — Novice, Intermediate, and Advanced groups for optimal learning." },
  { icon: Trophy, title: "CHAMPION MENTORS", description: "National champion mentors ride with you on track and are accessible in the paddock all day." },
  { icon: Shield, title: "MARSHALS & MEDICAL", description: "On-site marshals and medical support throughout the day for complete safety." },
  { icon: Zap, title: "PADDOCK ACCESS", description: "Paddock space with power available — set up your pit area for the day." },
  { icon: Target, title: "COACHING ADD-ON", description: "Optional personal coaching add-on available for focused 1:1 improvement sessions." },
  { icon: Wrench, title: "SAFETY INSPECTION", description: "Bike and gear safety inspection before riding — ensuring every machine meets track standards." },
];

const programHighlights = [
  { icon: Trophy, label: "Champion-level mentorship" },
  { icon: Users, label: "Open to all skill levels" },
  { icon: Eye, label: "On-track and pit-lane access to coaches" },
  { icon: Zap, label: "High-energy, community-driven track days" },
];

const mentors = [
  { name: "Rajiv Sethu", title: "National Superbike Champion", bio: "Multi-time national champion with over 15 years of racing experience across domestic and international circuits.", image: coach1 },
  { name: "Deepak Ravikumar", title: "National Racing Champion", bio: "Known for precision coaching and rider development — has mentored over 200 riders to their first podium.", image: coach2 },
  { name: "Anish Shetty", title: "Certified Coach", bio: "Professional racer turned coach — specializes in helping riders break through performance plateaus.", image: coach3 },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Open track day action" },
  { src: courseGallery2, caption: "Champion mentor coaching" },
  { src: courseGallery3, caption: "Paddock preparation" },
  { src: courseGallery4, caption: "Group track session" },
  { src: courseGallery5, caption: "Safety briefing" },
  { src: courseGallery6, caption: "Community riding event" },
];

const faqData = [
  {
    title: "The Experience",
    icon: "🏁",
    items: [
      { question: "What are Open Track Days?", answer: "Open Track Days are relaxed, open-format track sessions where you bring your own bike and ride alongside our national champion mentors. They provide real-time tips, answer questions, and offer guidance throughout the day." },
      { question: "Will national champions be present on track?", answer: "Yes! Our national champion coaches are on track with you — riding alongside, observing, and providing personalized tips and guidance throughout the entire session." },
      { question: "What skill level is needed?", answer: "Open Track Days welcome all skill levels. Sessions are split by experience — Novice, Intermediate, and Advanced — so every rider gets an appropriate and safe experience." },
    ],
  },
  {
    title: "What's Included",
    icon: "📦",
    items: [
      { question: "What is included in the Open Track Day experience?", answer: "The experience includes full-day track access, champion mentorship on and off track, safety briefings and bike inspections, paddock space, and medical support. Optional coaching add-ons are also available." },
      { question: "Is coaching available during Open Track Days?", answer: "Yes! While general mentorship is included, you can also opt for dedicated 1:1 coaching add-on sessions for more focused improvement." },
    ],
  },
  {
    title: "Registration",
    icon: "📝",
    items: [
      { question: "How do I register?", answer: "You can enquire through the form on this page or visit our Events page to see upcoming Open Track Day dates and register directly." },
      { question: "What bike and gear do I need?", answer: "You must bring your own bike in good mechanical condition. Full safety gear is mandatory: full-face helmet, riding suit/jacket with back protector, gloves, and boots. All bikes undergo a safety inspection before riding." },
    ],
  },
];

const OpenTrackDays = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHero
          badge="OPEN"
          headline="An Open Track. Champion-Level Support at Every Turn."
          subtext="Our national champions are on track with you — accessible, guiding, and ready to share their expertise."
          intro="On these open track days, our esteemed national champions are at your service. They'll be right there with you — accessible on track and off — providing tips, answering questions, and offering guidance."
          highlights={["National champion coaches present on and off track", "Tips and guidance tailored to your riding level", "Open format — suitable for beginners and advanced riders", "Real-time feedback from elite-level riders", "A high-energy track environment with expert support"]}
          backgroundImage={programLevel1}
          defaultProgram="Open Track Days"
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
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What to Expect</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 max-w-[1200px] mx-auto">
              {expectations.map((mod, i) => (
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

        {/* Champion Mentors */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Champion Mentors</h2>
              <p className="text-muted-foreground text-sm">Learn from India's finest racers</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {mentors.map((mentor) => (
                <div key={mentor.name} className="bg-card rounded-2xl overflow-hidden border border-border hover:border-racing-gold/30 transition-colors">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h4 className="font-heading font-bold text-foreground text-lg">{mentor.name}</h4>
                    <p className="text-racing-gold text-xs font-heading font-semibold uppercase tracking-wide mb-2">{mentor.title}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{mentor.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-card border-t border-border">
          <div className="racing-container max-w-3xl mx-auto text-center">
            <p className="text-electric-cyan text-base md:text-lg font-medium italic leading-relaxed">
              "It's an open track, but with champion-level support at every turn."
            </p>
          </div>
        </section>

        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="blogs-articles" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Open Track Day Riders" images={galleryImages} /></div>
        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>

        <div id="faqs" data-submenu-label="FAQs">
          <ProgramFAQSection faqData={faqData} programName="Open Track Days" />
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

export default OpenTrackDays;
