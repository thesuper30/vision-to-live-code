import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FounderSection from "@/components/FounderSection";
import { Trophy, MapPin, Stethoscope, Shield, Award, ArrowRight, Handshake, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import galleryImage from "@/assets/gallery-1.jpg";
import partnerCarousel1 from "@/assets/partner-carousel-1.jpg";
import partnerCarousel2 from "@/assets/partner-carousel-2.jpg";
import partnerCarousel3 from "@/assets/partner-carousel-3.jpg";
import partnerCarousel4 from "@/assets/partner-carousel-4.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import trackImage from "@/assets/track-mmrt.jpg";
import ourStoryImage from "@/assets/our-story.jpg";
import ourPassionImage from "@/assets/our-passion.jpg";
import missionImage from "@/assets/mission.jpg";
import visionImage from "@/assets/vision.jpg";

const coaches = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & Founder",
    image: coach1,
    championships: 5,
    podiums: 47,
    experience: 15,
  },
  {
    name: "Arjun Sharma",
    title: "Senior Racing Instructor",
    image: coach2,
    championships: 3,
    podiums: 28,
    experience: 8,
  },
  {
    name: "Priya Nair",
    title: "Advanced Techniques Coach",
    image: coach3,
    championships: 2,
    podiums: 19,
    experience: 6,
  },
];

const milestones = [
  { year: "2014", title: "Foundation", description: "Mad Rabbit Racing established with a vision to transform Indian motorsport" },
  { year: "2016", title: "First 1000 Students", description: "Reached milestone of training 1000+ riders across India" },
  { year: "2018", title: "FMSCI Accreditation", description: "Became officially recognized by Federation of Motor Sports Clubs of India" },
  { year: "2020", title: "Multi-Track Expansion", description: "Expanded operations to MMRT, Kari Motor Speedway, and BIC" },
  { year: "2022", title: "50th National Champion", description: "Celebrated 50 students who became national champions" },
  { year: "2024", title: "7000+ Alumni", description: "Growing community of over 7000 trained riders nationwide" },
];

const facilities = [
  { name: "Madras Motor Race Track (MMRT)", location: "Chennai, Tamil Nadu" },
  { name: "Kari Motor Speedway", location: "Coimbatore, Tamil Nadu" },
  { name: "Buddh International Circuit (BIC)", location: "Greater Noida, UP" },
  { name: "CoASTT Motorsport", location: "Hyderabad, Telangana" },
];

const aboutNavItems = [
  { label: "Our Story", href: "#story" },
  { label: "Our Passion", href: "#passion" },
  { label: "Founder", href: "#founder" },
  { label: "Milestones", href: "#milestones" },
  { label: "Mission & Vision", href: "#mission" },
  { label: "Coaches", href: "#coaches" },
  { label: "Facilities", href: "#facilities" },
  { label: "Achievements", href: "#achievements" },
];

const partnerImages = [partnerCarousel1, partnerCarousel2, partnerCarousel3, partnerCarousel4];

const PartnerCarouselSection = () => {
  const [current, setCurrent] = useState(0);
  const nextSlide = useCallback(() => setCurrent((c) => (c + 1) % partnerImages.length), []);
  const prevSlide = useCallback(() => setCurrent((c) => (c - 1 + partnerImages.length) % partnerImages.length), []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-racing-gold/20 to-electric-cyan/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              {partnerImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Partnership event ${i + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              <button onClick={prevSlide} className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-racing-black/60 text-white flex items-center justify-center hover:bg-racing-black/80 transition-colors z-10">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={nextSlide} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-racing-black/60 text-white flex items-center justify-center hover:bg-racing-black/80 transition-colors z-10">
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {partnerImages.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-racing-gold w-5" : "bg-white/50"}`} />
                ))}
              </div>
            </div>
          </div>
          <div>
            <span className="text-pre-heading mb-4 block">COLLABORATE WITH US</span>
            <h2 className="text-white mb-6">
              BECOME OUR <span className="text-racing-gold">PARTNERS</span>
            </h2>
            <p className="font-body text-medium-gray leading-relaxed mb-4">
              Partner with Mad Rabbit Racing and gain brand visibility at India's top racing events. Reach a passionate community of 7,000+ motorsport enthusiasts through on-ground activations, digital exposure, and association with an FMSCI-certified academy.
            </p>
            <p className="font-body text-medium-gray leading-relaxed mb-8">
              Whether you're a gear brand, tyre company, technology provider, or media house — there's a partnership opportunity tailored for you.
            </p>
            <Link to="/partnership" className="btn-primary">
              Become a Partner
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero / Our Story Section */}
        <section id="story" className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
          
          <div className="racing-container relative z-10 text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              About Us
            </p>
            <h1 className="text-racing-black mb-6">
              ABOUT <span className="text-racing-gold">MAD RABBIT RACING</span>
            </h1>
            <p className="font-body text-xl text-medium-gray max-w-3xl mx-auto leading-relaxed">
              Learn about Mad Rabbit Racing's journey in transforming motorcycle enthusiasts into professional racers. Discover our mission to nurture racing talent in India with experienced instructors and championship-winning training programs.
            </p>
          </div>

          {/* Sub-navigation for About sections */}
          <div className="racing-container mt-12">
            <div className="flex flex-wrap justify-center gap-3">
              {aboutNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 rounded-full text-sm font-medium font-body border border-steel-gray/20 text-medium-gray hover:text-electric-cyan hover:border-electric-cyan/40 transition-all duration-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Full-width Story Image */}
        <section className="w-full">
          <img src={ourStoryImage} alt="Racing riders on track" className="w-full h-64 md:h-80 object-cover" />
        </section>

        {/* Our Passion Section */}
        <section id="passion" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <span className="text-pre-heading mb-4 block">THE BEGINNING</span>
                <h2 className="text-white mb-6">
                  BORN FROM <span className="text-racing-gold">PASSION</span>
                </h2>
                <div className="space-y-4 font-body text-medium-gray leading-relaxed">
                  <p>
                    Mad Rabbit Racing was born to bridge the gap between street riding and professional racing. Founded by Abhishek Vasudev — a multiple-time national champion — the academy provides structured, FMSCI-certified training on India's finest circuits.
                  </p>
                  <p>
                    Our name embodies agility, quick reflexes, and the fearless pursuit of the perfect racing line — qualities we instill in every rider who trains with us.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-electric-cyan/20 to-racing-gold/20 rounded-3xl blur-2xl" />
                <img src={ourPassionImage} alt="Mad Rabbit Racing community group photo" className="relative w-full h-auto rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <FounderSection />

        {/* Timeline Section */}
        <section id="milestones" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
          <div className="absolute top-20 right-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">OUR JOURNEY</span>
              <h2 className="text-white">
                MILESTONES <span className="text-racing-gold">ACHIEVED</span>
              </h2>
            </div>
            <div className="relative">
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric-cyan via-racing-gold to-electric-cyan rounded-full" />
              
              <div className="space-y-8 lg:space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`lg:flex items-center gap-8 ${
                      index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className={`lg:w-5/12 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                      <div className="bg-white rounded-2xl p-6 shadow-premium hover:shadow-premium-lg transition-all duration-300 border border-steel-gray/10">
                        <div className="font-stat text-3xl text-gradient-cyan mb-2">{milestone.year}</div>
                        <h4 className="font-heading font-bold text-xl text-racing-black mb-2">
                          {milestone.title}
                        </h4>
                        <p className="font-body text-medium-gray">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex w-2/12 justify-center">
                      <div className="w-5 h-5 bg-gradient-to-br from-racing-gold to-orange-500 rounded-full shadow-lg ring-4 ring-white" />
                    </div>
                    <div className="lg:w-5/12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section id="mission" className="py-12 sm:py-16 lg:py-24 bg-white">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block text-electric-cyan">WHAT DRIVES US</span>
              <h2 className="text-racing-black">
                MISSION & <span className="text-racing-gold">VISION</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="bg-white rounded-2xl border border-electric-cyan/20 shadow-sm overflow-hidden">
                <img src={missionImage} alt="Coach mentoring a rider" className="w-full h-56 object-cover" />
                <div className="p-8">
                  <h3 className="text-racing-black mb-4">OUR <span className="text-racing-gold">MISSION</span></h3>
                  <p className="font-body text-medium-gray leading-relaxed text-lg">
                    To make professional motorsport training accessible to every passionate rider in India. Through FMSCI-certified programs, world-class safety standards, and championship-proven coaching, we turn raw talent into podium-ready racers.
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="bg-white rounded-2xl border border-electric-cyan/20 shadow-sm overflow-hidden">
                <img src={visionImage} alt="Ducati racer at Mad Rabbit Racing event" className="w-full h-56 object-cover" />
                <div className="p-8">
                  <h3 className="text-racing-black mb-4">OUR <span className="text-racing-gold">VISION</span></h3>
                  <p className="font-body text-medium-gray leading-relaxed text-lg">
                    To build Asia's leading motorsport academy and develop India's next generation of world-class racing champions — a thriving community of skilled, safety-conscious riders who compete on the global stage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Coaches */}
        <section id="coaches" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
          <div className="absolute top-20 left-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">EXPERT INSTRUCTION</span>
              <h2 className="text-white mb-6">
                MEET OUR <span className="text-racing-gold">COACHES</span>
              </h2>
              <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto leading-relaxed">
                Learn from national champions who've competed at the highest levels and now dedicate themselves to developing the next generation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {coaches.map((coach) => (
                <div key={coach.name} className="group bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-xl transition-all duration-400 hover:-translate-y-2">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={coach.image} alt={coach.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent" />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-racing-gold to-racing-gold/80 rounded-xl flex items-center justify-center shadow-lg">
                      <Trophy className="w-6 h-6 text-racing-black" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h4 className="font-heading font-bold text-2xl text-white mb-1">{coach.name}</h4>
                      <p className="font-body text-electric-cyan font-medium">{coach.title}</p>
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-r from-racing-black to-dark-gray">
                    <div className="flex justify-between text-center">
                      <div><div className="font-stat text-2xl text-racing-gold">{coach.championships}</div><div className="font-body text-xs uppercase tracking-wider text-steel-gray">Championships</div></div>
                      <div className="w-px bg-white/10" />
                      <div><div className="font-stat text-2xl text-racing-gold">{coach.podiums}+</div><div className="font-body text-xs uppercase tracking-wider text-steel-gray">Podiums</div></div>
                      <div className="w-px bg-white/10" />
                      <div><div className="font-stat text-2xl text-racing-gold">{coach.experience}+</div><div className="font-body text-xs uppercase tracking-wider text-steel-gray">Yrs Exp</div></div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Become a Partner Card */}
              <Link to="/partnership" className="group bg-gradient-to-br from-racing-black to-dark-gray rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-xl transition-all duration-400 hover:-translate-y-2 border border-white/[0.08] hover:border-racing-gold/30 flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-racing-gold/10 to-electric-cyan/5 p-8">
                  <div className="w-20 h-20 rounded-full bg-racing-gold/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Handshake className="w-10 h-10 text-racing-gold" />
                  </div>
                  <h4 className="font-heading font-bold text-2xl text-white mb-2 text-center">Become a Partner</h4>
                  <p className="font-body text-steel-gray text-sm text-center leading-relaxed">
                    Partner with India's premier FMSCI-certified racing academy and reach 7,000+ passionate motorsport enthusiasts.
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-r from-racing-black to-dark-gray mt-auto">
                  <div className="flex items-center justify-center gap-2 text-racing-gold font-heading font-semibold text-sm uppercase">
                    Explore Partnership
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Become Our Partners */}
        <PartnerCarouselSection />


        {/* Facilities & Tracks */}
        <section id="facilities" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <span className="text-pre-heading mb-4 block">WORLD-CLASS VENUES</span>
                <h2 className="text-white mb-6">
                  OUR <span className="text-racing-gold">FACILITIES</span>
                </h2>
                <p className="font-body text-medium-gray mb-8 leading-relaxed">
                  We partner with India's premier racing circuits to provide the ultimate training environment. Our facilities include professional medical support, state-of-the-art equipment, and dedicated classroom spaces.
                </p>

                <div className="space-y-4">
                  {facilities.map((facility) => (
                    <div
                      key={facility.name}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm border border-steel-gray/10 hover:shadow-md transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-electric-cyan" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-racing-black">{facility.name}</div>
                        <div className="font-body text-sm text-medium-gray">{facility.location}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-6">
                  {[
                    { icon: Stethoscope, label: "On-track Ambulance" },
                    { icon: Shield, label: "Professional Marshals" },
                    { icon: Award, label: "FMSCI Certified" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <item.icon className="w-5 h-5 text-racing-gold" />
                      <span className="font-body text-sm text-medium-gray">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2 relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-racing-gold/20 to-electric-cyan/20 rounded-3xl blur-2xl" />
                <img src={trackImage} alt="Racing track aerial view" className="relative w-full h-auto rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Track Record / Achievements */}
        <section id="achievements" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">OUR TRACK RECORD</span>
              <h2 className="text-white mb-6">
                ACHIEVEMENTS <span className="text-gradient-gold">UNLOCKED</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { number: "7,000+", label: "Students Trained" },
                { number: "50+", label: "National Champions" },
                { number: "200+", label: "Podium Finishes" },
                { number: "98%", label: "Success Rate" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="font-stat text-5xl text-gradient-cyan mb-2">{stat.number}</div>
                  <div className="font-body text-sm uppercase tracking-widest text-steel-gray/70">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <Link to="/programs" className="btn-primary">
                Join Our Legacy
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
