import { Link } from "react-router-dom";
import { ArrowLeft, Users, Settings, Shield, Trophy, Zap, Target, Utensils } from "lucide-react";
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
    { question: "Do participants need their own motorcycle?", answer: "No! For most programs, we provide track-ready motorcycles as part of the package. We also have track-ready motorcycles on rent in case participants can't get their own." },
    { question: "Do participants need their own riding gear?", answer: "Always a good idea to get your own, but we also provide a limited number of safety riding gear on rent except helmets." },
  ]},
];

const CorporateTraining = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ProgramHeroBanner
          headline="Premium Corporate Track Day & Team Training in India"
          nextBatchDate="Custom dates available"
        />

        <div id="enquiry" data-submenu-label="Enquiry">
          <section className="py-12 sm:py-16 bg-dark-gray">
            <div className="racing-container">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                <div className="bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08]">
                  <img src={programSuperbike} alt="Corporate Training" width={600} height={224} loading="eager" className="w-full h-56 object-cover object-center" />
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
        </div>

        <DynamicSubNav />
        <div id="what-youll-learn" data-submenu-label="What You'll Learn">
          <StackingModules modules={highlights} heading="What We Handle" />
        </div>

        <div id="video-testimonials" data-submenu-label="Video Testimonials"><VideoTestimonialsSection /></div>
        <div id="expert-trainers" data-submenu-label="Expert Trainers"><ExpertTrainers /></div>
        <div id="success-stories" data-submenu-label="Success Stories"><ResourcesTestimonials /></div>
        <div id="student-achievements" data-submenu-label="Student Achievements"><ProgramStudentGallery title="Corporate Training Events" images={galleryImages} /></div>
        <div id="track-gallery" data-submenu-label="Track Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>


        <div id="safety" data-submenu-label="Safety"><ResourcesSafety /></div>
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
