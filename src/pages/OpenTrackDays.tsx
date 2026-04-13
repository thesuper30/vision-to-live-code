import { Link } from "react-router-dom";
import { ArrowLeft, Users, Shield, Zap, Target, Trophy, Wrench } from "lucide-react";
import ExpertTrainers from "@/components/ExpertTrainers";
import StackingModules from "@/components/StackingModules";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHeroBanner from "@/components/ProgramHeroBanner";
import ProgramLeadForm from "@/components/ProgramLeadForm";
import MadRabbitRiders from "@/components/MadRabbitRiders";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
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
import programLevel1 from "@/assets/program-level1-new.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const expectations = [
  { icon: Users, title: "SPLIT BY EXPERIENCE", description: "Sessions split by experience level — Novice, Intermediate, and Advanced." },
  { icon: Trophy, title: "CHAMPION MENTORS", description: "National champion mentors ride with you on track." },
  { icon: Shield, title: "MARSHALS & MEDICAL", description: "On-site marshals and medical support throughout." },
  { icon: Zap, title: "PADDOCK ACCESS", description: "Paddock space with power available." },
  { icon: Target, title: "COACHING ADD-ON", description: "Optional personal coaching add-on available." },
  { icon: Wrench, title: "SAFETY INSPECTION", description: "Bike and gear safety inspection before riding." },
];

const mentors = [
  { name: "Rajiv Sethu", title: "National Superbike Champion", bio: "Multi-time national champion with over 15 years of racing experience.", image: coach1 },
  { name: "Deepak Ravikumar", title: "National Racing Champion", bio: "Known for precision coaching — has mentored over 200 riders.", image: coach2 },
  { name: "Anish Shetty", title: "Certified Coach", bio: "Professional racer turned coach — specializes in helping riders break through plateaus.", image: coach3 },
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
  { title: "The Experience", icon: "🏁", items: [
    { question: "What are Open Track Days?", answer: "Relaxed, open-format track sessions where you ride alongside national champion mentors." },
    { question: "What skill level is needed?", answer: "All skill levels welcome. Sessions are split by experience." },
  ]},
  { title: "What's Included", icon: "📦", items: [
    { question: "What is included?", answer: "Full-day track access, champion mentorship, safety briefings, paddock space, and medical support." },
    { question: "Is coaching available?", answer: "Yes! You can opt for dedicated 1:1 coaching add-on sessions." },
  ]},
  { title: "Registration", icon: "📝", items: [
    { question: "How do I register?", answer: "Enquire through the form on this page or visit our Events page." },
    { question: "What bike and gear do I need?", answer: "Bring your own bike. Full safety gear is mandatory." },
  ]},
];

const OpenTrackDays = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHeroBanner
          headline="Premier Open Track Days & Guided Racing in India"
          ctaPrice="₹8,000"
          nextBatchDate="Next batch: April 15"
        />

        <div id="enquiry" data-submenu-label="Enquiry">
          <section className="py-12 sm:py-16 bg-dark-gray">
            <div className="racing-container">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                  <img src={programLevel1} alt="Open Track Days" width={600} height={224} loading="eager" className="w-full h-56 object-cover object-center" />
                  <div className="p-6">
                    <span className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-3 py-1 rounded-full mb-3">Open</span>
                    <h3 className="font-heading font-bold text-xl text-white mb-3">Open Track Day Mentorship — Learn from Champions</h3>
                    <p className="text-steel-gray text-sm leading-relaxed">
                      On these open track days, our national champions are right there with you — providing tips, answering questions, and offering guidance.
                    </p>
                  </div>
                </div>
                <ProgramLeadForm defaultProgram="Open Track Days" />
              </div>
            </div>
          </section>
        </div>

        <DynamicSubNav />
        <MadRabbitRiders />

        <div id="what-youll-learn" data-submenu-label="What You'll Learn">
          <StackingModules modules={expectations} heading="What to Expect" />
        </div>

        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>
        <div id="expert-trainers" data-submenu-label="Expert Trainers"><ExpertTrainers /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="hear-your-mentors" data-submenu-label="Hear Your Mentors"><Documentaries /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Open Track Day Riders" images={galleryImages} /></div>
        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>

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
                    <img src={mentor.image} alt={mentor.name} width={400} height={500} loading="lazy" className="w-full h-full object-cover object-center" />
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

        <WhatToWatch />

        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>
        <div id="faqs" data-submenu-label="FAQs"><ProgramFAQSection faqData={faqData} programName="Open Track Days" /></div>

        <div className="text-center py-10">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline"><ArrowLeft className="w-4 h-4" /> View All Programs</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OpenTrackDays;
