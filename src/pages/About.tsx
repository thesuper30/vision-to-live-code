import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FounderSection from "@/components/FounderSection";
import { Target, Eye, Heart, Zap, Shield, Users, Award, Trophy, MapPin, Stethoscope, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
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
  { name: "Madras Motor Race Track (MMRT)", location: "Chennai, Tamil Nadu" },
  { name: "Kari Motor Speedway", location: "Coimbatore, Tamil Nadu" },
  { name: "Buddh International Circuit (BIC)", location: "Greater Noida, UP" },
  { name: "CoASTT Motorsport", location: "Hyderabad, Telangana" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section id="story" className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={victoryImage} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-4 h-4" />
              About Us
            </div>
            <h1 className="text-white mb-6">
              OUR <span className="text-gradient-cyan">STORY</span>
            </h1>
            <p className="font-body text-xl text-steel-gray/80 max-w-3xl mx-auto leading-relaxed">
              From a passion project to India's premier racing academy. We've trained over 7,000 riders and produced 50+ national champions.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-pre-heading mb-4 block">THE BEGINNING</span>
                <h2 className="text-racing-black mb-6">
                  BORN FROM <span className="text-gradient-gold">PASSION</span>
                </h2>
                <div className="space-y-4 font-body text-medium-gray leading-relaxed">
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
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-electric-cyan/20 to-racing-gold/20 rounded-3xl blur-2xl" />
                <img src={classroomImage} alt="Racing classroom session" className="relative w-full h-auto rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <FounderSection />

        {/* Timeline Section */}
        <section className="py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
          <div className="absolute top-20 right-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">OUR JOURNEY</span>
              <h2 className="text-racing-black">
                MILESTONES <span className="text-gradient-gold">ACHIEVED</span>
              </h2>
            </div>
            <div className="relative">
              {/* Timeline Line */}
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
        <section id="mission" className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="bg-gradient-to-br from-racing-black to-dark-gray p-10 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-electric-cyan to-blue-500" />
                <div className="w-14 h-14 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white mb-4">OUR MISSION</h3>
                <p className="font-body text-steel-gray/80 leading-relaxed text-lg">
                  To democratize motorsport education in India by providing world-class track training that is accessible, safe, and transformative. We believe every passionate rider deserves the opportunity to master their craft.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-gradient-to-br from-racing-black to-dark-gray p-10 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-racing-gold to-orange-500" />
                <div className="w-14 h-14 bg-gradient-to-br from-racing-gold to-orange-500 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white mb-4">OUR VISION</h3>
                <p className="font-body text-steel-gray/80 leading-relaxed text-lg">
                  To be Asia's leading motorsport academy, producing world-class racers and creating a thriving community of skilled, safety-conscious riders who push the boundaries of two-wheeled performance.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-20">
              <div className="text-center mb-12">
                <span className="text-pre-heading mb-4 block">WHAT DRIVES US</span>
                <h2 className="text-racing-black">
                  CORE <span className="text-gradient-cyan">VALUES</span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Shield, title: "Safety First", desc: "Uncompromising commitment to rider safety", color: "from-blue-500 to-cyan-500" },
                  { icon: Zap, title: "Excellence", desc: "Pursuing the highest standards in everything", color: "from-yellow-500 to-orange-500" },
                  { icon: Heart, title: "Passion", desc: "Genuine love for motorsport and teaching", color: "from-red-500 to-rose-500" },
                  { icon: Users, title: "Community", desc: "Building a supportive rider family", color: "from-purple-500 to-pink-500" },
                ].map((value) => (
                  <div
                    key={value.title}
                    className="text-center p-8 rounded-2xl bg-white shadow-premium hover:shadow-premium-lg transition-all duration-300 border border-steel-gray/10 hover:-translate-y-1"
                  >
                    <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center shadow-lg`}>
                      <value.icon className="w-7 h-7 text-white" />
                    </div>
                    <h5 className="font-heading font-bold text-lg text-racing-black mb-2">
                      {value.title}
                    </h5>
                    <p className="font-body text-sm text-medium-gray">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Coaches */}
        <section id="coaches" className="py-24 bg-gradient-to-b from-light-gray/30 to-background relative overflow-hidden">
          <div className="absolute top-20 left-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10">
            <div className="text-center mb-16">
              <span className="text-pre-heading mb-4 block">EXPERT INSTRUCTION</span>
              <h2 className="text-racing-black mb-6">
                MEET OUR <span className="text-gradient-cyan">COACHES</span>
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
            </div>
          </div>
        </section>

        {/* Facilities & Tracks */}
        <section className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <span className="text-pre-heading mb-4 block">WORLD-CLASS VENUES</span>
                <h2 className="text-racing-black mb-6">
                  OUR <span className="text-gradient-gold">FACILITIES</span>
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
        <section id="achievements" className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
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