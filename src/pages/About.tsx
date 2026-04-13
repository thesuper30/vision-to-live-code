import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import FounderEditorial from "@/components/FounderEditorial";
import TheCrewSection from "@/components/TheCrewSection";
import HallOfFame from "@/components/HallOfFame";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import { Trophy, MapPin, Stethoscope, Shield, Award, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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
    name: "Abhishek Vasudev",
    title: "Chief Trainer",
    image: coach1,
    bio: "With over 15 years of racing and coaching experience, Abhishek is an 8-time National Champion and the driving force behind Mad Rabbit Racing. His vision and expertise form the foundation of the academy, shaping how riders are trained, mentored, and developed for competitive success.",
  },
  {
    name: "Savion Sabu",
    title: "Trainer",
    image: coach2,
    bio: "At just 18, Savion represents the next generation of racing talent. A 3-time National Vice Champion, he has competed in prestigious platforms like MSBK and the Thailand Talent Cup. A proud product of the academy, he embodies its philosophy of growth and progression.",
  },
  {
    name: "Mohamed Mikail",
    title: "Trainer",
    image: coach3,
    bio: "A 2-time National Champion, Mikail brings elite-level experience to the team. Having competed in the Asia Talent Cup and participated in Red Bull Rookies Cup selections, he is also a track record holder at both Madras International Circuit and Kari Motor Speedway.",
  },
  {
    name: "Sachin Jothees",
    title: "Trainer",
    image: coach1,
    bio: "Young, ambitious, and incredibly quick, Sachin has taken his talent to the international stage by competing in the ADAC Junior Cup in Europe. His hunger to improve and push limits makes him an inspiring mentor for upcoming racers.",
  },
  {
    name: "AS James",
    title: "Trainer",
    image: coach2,
    bio: "Known for his aggressive and fearless riding style, James is a multiple podium finisher competing on some of the fastest race machines in the country, including the Honda NSF 250R. His intensity and racecraft bring a competitive edge to the academy.",
  },
  {
    name: "Ajay Ramanan",
    title: "Classroom Instructor",
    image: coach3,
    bio: "With over 15 years of teaching experience, Ajay plays a key role in building the theoretical foundation for riders, ensuring they understand the science and strategy behind racing.",
  },
  {
    name: "Bernard Mascarenhas",
    title: "Classroom Instructor",
    image: coach1,
    bio: "Bernard brings extensive classroom experience, helping riders connect technical knowledge with on-track performance, and reinforcing the importance of discipline, awareness, and race intelligence.",
  },
];

const milestones = [
  { year: "2014", title: "Foundation", description: "Mad Rabbit Racing established with a vision to transform Indian motorsport" },
  { year: "2016", title: "First 1000 Students", description: "Reached milestone of training 1000+ riders across India" },
  { year: "2018", title: "Official Accreditation", description: "Became officially recognized as a certified professional racing academy in India" },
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
              Partner with Mad Rabbit Racing and gain brand visibility at India's top racing events. Reach a passionate community of 7,000+ motorsport enthusiasts through on-ground activations, digital exposure, and association with a certified racing academy.
            </p>
            <p className="font-body text-medium-gray leading-relaxed mb-8">
              Whether you're a gear brand, tyre company, technology provider, or media house — there's a partnership opportunity tailored for you.
            </p>
            <Link to="/become-a-partner" className="btn-primary">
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
      <main>
        <MotoGPHero
          backgroundImage={ourStoryImage}
          headline="About Mad Rabbit Racing"
          subtitle="Mad Rabbit Racing was born from passion, experience, and a relentless drive to build something meaningful for the next generation of racers."
          badge="ABOUT US"
        />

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
                    After 15 years of coaching across various academies, the journey led to a clear realization — it was time to create a space that truly reflects everything learned on and off the track. With the experience of winning 8 national championships, Mad Rabbit Racing is built on proven knowledge, discipline, and a deep understanding of what it takes to succeed in motorsports.
                  </p>
                  <p>
                    At Mad Rabbit Racing, we don't just train athletes — we shape racers. Our focus is on creating a structured pathway where individuals can learn the fundamentals, develop advanced skills, compete with confidence, and ultimately prepare for opportunities on the international stage. This is more than an academy. It's a movement to nurture talent, build character, and redefine how racing is learned and experienced in India.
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

        {/* Founder Section - Editorial */}
        <FounderEditorial />

        {/* The Crew */}
        <TheCrewSection />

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
                    To make professional motorsport training accessible to every passionate rider in India. Through certified programs, world-class safety standards, and championship-proven coaching, we turn raw talent into podium-ready racers.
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

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                    <p className="font-body text-sm text-steel-gray leading-relaxed">{coach.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-body text-medium-gray text-center max-w-3xl mx-auto mt-12 leading-relaxed">
              Together, this team creates a complete ecosystem — combining experience, youth, technical knowledge, and real-world racing exposure — to guide every rider on their journey from learning to competing at the highest levels.
            </p>
          </div>
        </section>

        {/* Become Our Partners */}
        <PartnerCarouselSection />

        <HallOfFame />
        <WhatToWatch />
        <Documentaries />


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
                    { icon: Award, label: "Professionally Certified" },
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
