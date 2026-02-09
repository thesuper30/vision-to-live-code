import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Eye, Heart, Zap, Shield, Users, Award, Trophy, MapPin, Stethoscope } from "lucide-react";
import CoachCard from "@/components/CoachCard";
import logo from "@/assets/logo-mrr.png";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import trackImage from "@/assets/track-mmrt.jpg";
import victoryImage from "@/assets/victory-celebration.jpg";
import classroomImage from "@/assets/classroom-training.jpg";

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
  { name: "Madras Motor Race Track (MMRT)", location: "Chennai, Tamil Nadu", icon: MapPin },
  { name: "Kari Motor Speedway", location: "Coimbatore, Tamil Nadu", icon: MapPin },
  { name: "Buddh International Circuit (BIC)", location: "Greater Noida, UP", icon: MapPin },
  { name: "CoASTT Motorsport", location: "Hyderabad, Telangana", icon: MapPin },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-dark relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={victoryImage} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="racing-container relative z-10 text-center">
            <span className="text-pre-heading mb-4 block">ABOUT US</span>
            <h1 className="text-white mb-6">
              OUR <span className="text-electric-cyan">STORY</span>
            </h1>
            <p className="font-body text-xl text-steel-gray max-w-3xl mx-auto">
              From a passion project to India's premier racing academy. We've trained over 7,000 riders and produced 50+ national champions.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-pre-heading mb-4 block">THE BEGINNING</span>
                <h2 className="text-racing-black mb-6">
                  BORN FROM <span className="text-racing-gold">PASSION</span>
                </h2>
                <div className="space-y-4 font-body text-dark-gray leading-relaxed">
                  <p>
                    Mad Rabbit Racing was founded in 2014 by Rajesh Kumar, a 5-time national champion with an unwavering belief that every rider deserves access to world-class track training.
                  </p>
                  <p>
                    What started as weekend coaching sessions with a handful of enthusiasts has grown into India's most trusted motorsport academy, with operations across four major racing circuits.
                  </p>
                  <p>
                    Our name "Mad Rabbit" embodies our philosophy: quick, agile, and fearlessly chasing the racing line. We teach our students to ride with precision and confidence, not recklessness.
                  </p>
                </div>
              </div>
              <div className="racing-image">
                <img src={classroomImage} alt="Racing classroom session" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="section-accent">
          <div className="racing-container">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">OUR JOURNEY</span>
              <h2 className="text-racing-black">
                MILESTONES <span className="text-racing-gold">ACHIEVED</span>
              </h2>
            </div>
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-racing-black" />
              
              <div className="space-y-8 lg:space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`lg:flex items-center gap-8 ${
                      index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className={`lg:w-5/12 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                      <div className="bg-white border-[3px] border-racing-black p-6 shadow-[6px_6px_0px_hsl(0,0%,0%,0.1)]">
                        <div className="font-stat text-3xl text-electric-cyan mb-2">{milestone.year}</div>
                        <h4 className="font-heading font-bold text-xl text-racing-black mb-2">
                          {milestone.title}
                        </h4>
                        <p className="font-body text-dark-gray">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex w-2/12 justify-center">
                      <div className="w-6 h-6 bg-racing-gold border-4 border-racing-black rounded-full" />
                    </div>
                    <div className="lg:w-5/12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="bg-racing-black p-10 border-l-[6px] border-electric-cyan">
                <div className="w-16 h-16 bg-electric-cyan flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white mb-4">OUR MISSION</h3>
                <p className="font-body text-steel-gray leading-relaxed text-lg">
                  To democratize motorsport education in India by providing world-class track training that is accessible, safe, and transformative. We believe every passionate rider deserves the opportunity to master their craft.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-racing-black p-10 border-l-[6px] border-racing-gold">
                <div className="w-16 h-16 bg-racing-gold flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-racing-black" />
                </div>
                <h3 className="text-white mb-4">OUR VISION</h3>
                <p className="font-body text-steel-gray leading-relaxed text-lg">
                  To be Asia's leading motorsport academy, producing world-class racers and creating a thriving community of skilled, safety-conscious riders who push the boundaries of two-wheeled performance.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-16">
              <div className="text-center mb-12">
                <span className="text-pre-heading mb-4 block">WHAT DRIVES US</span>
                <h2 className="text-racing-black">
                  CORE <span className="text-electric-cyan">VALUES</span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Shield, title: "Safety First", desc: "Uncompromising commitment to rider safety" },
                  { icon: Zap, title: "Excellence", desc: "Pursuing the highest standards in everything" },
                  { icon: Heart, title: "Passion", desc: "Genuine love for motorsport and teaching" },
                  { icon: Users, title: "Community", desc: "Building a supportive rider family" },
                ].map((value) => (
                  <div
                    key={value.title}
                    className="text-center p-6 border-[3px] border-racing-black bg-white hover:border-electric-cyan transition-colors"
                  >
                    <value.icon className="w-10 h-10 mx-auto mb-4 text-racing-gold" />
                    <h5 className="font-heading font-bold text-lg text-racing-black mb-2">
                      {value.title}
                    </h5>
                    <p className="font-body text-sm text-dark-gray">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Coaches */}
        <section id="coaches" className="section-accent">
          <div className="racing-container">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">EXPERT INSTRUCTION</span>
              <h2 className="text-racing-black mb-6">
                MEET OUR <span className="text-electric-cyan">COACHES</span>
              </h2>
              <p className="font-body text-lg text-dark-gray max-w-2xl mx-auto">
                Learn from national champions who've competed at the highest levels and now dedicate themselves to developing the next generation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coaches.map((coach) => (
                <CoachCard key={coach.name} {...coach} />
              ))}
            </div>
          </div>
        </section>

        {/* Facilities & Tracks */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <span className="text-pre-heading mb-4 block">WORLD-CLASS VENUES</span>
                <h2 className="text-racing-black mb-6">
                  OUR <span className="text-racing-gold">FACILITIES</span>
                </h2>
                <p className="font-body text-dark-gray mb-8 leading-relaxed">
                  We partner with India's premier racing circuits to provide the ultimate training environment. Our facilities include professional medical support, state-of-the-art equipment, and dedicated classroom spaces.
                </p>

                <div className="space-y-4">
                  {facilities.map((facility) => (
                    <div
                      key={facility.name}
                      className="flex items-center gap-4 p-4 bg-light-gray border-l-4 border-electric-cyan"
                    >
                      <MapPin className="w-6 h-6 text-electric-cyan flex-shrink-0" />
                      <div>
                        <div className="font-heading font-bold text-racing-black">{facility.name}</div>
                        <div className="font-body text-sm text-medium-gray">{facility.location}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-racing-gold" />
                    <span className="font-body text-sm text-dark-gray">On-track Ambulance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-racing-gold" />
                    <span className="font-body text-sm text-dark-gray">Professional Marshals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-racing-gold" />
                    <span className="font-body text-sm text-dark-gray">FMSCI Certified</span>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2 racing-image">
                <img src={trackImage} alt="Racing track aerial view" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </section>

        {/* Track Record / Achievements */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">OUR TRACK RECORD</span>
              <h2 className="text-white mb-6">
                ACHIEVEMENTS <span className="text-racing-gold">UNLOCKED</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { number: "7,000+", label: "Students Trained" },
                { number: "50+", label: "National Champions" },
                { number: "200+", label: "Podium Finishes" },
                { number: "98%", label: "Success Rate" },
              ].map((stat) => (
                <div key={stat.label} className="stat-card text-center">
                  <div className="font-stat text-5xl text-electric-cyan mb-2">{stat.number}</div>
                  <div className="font-body text-sm uppercase tracking-widest text-white">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <a href="/programs" className="btn-primary">
                Join Our Legacy
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
