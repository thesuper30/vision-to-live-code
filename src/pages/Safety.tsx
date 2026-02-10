import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Heart, AlertTriangle, CheckCircle, HardHat, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

const safetyFeatures = [
  {
    icon: HardHat,
    title: "Full Safety Gear Provided",
    description: "Premium Alpinestars and Dainese racing suits, boots, gloves, and full-face helmets for every rider.",
  },
  {
    icon: Stethoscope,
    title: "On-Site Medical Team",
    description: "Qualified medical personnel and ambulance on standby during all training sessions.",
  },
  {
    icon: Shield,
    title: "Comprehensive Insurance",
    description: "All participants are covered by our comprehensive accident insurance policy.",
  },
  {
    icon: AlertTriangle,
    title: "Track Safety Briefing",
    description: "Mandatory safety briefing before every session covering flags, signals, and emergency procedures.",
  },
];

const guidelines = [
  "Arrive at least 1 hour before your session for registration and gear fitting",
  "Do not consume alcohol or any substances that may impair judgment 24 hours before",
  "Get adequate sleep the night before your training session",
  "Inform coaches of any medical conditions or injuries",
  "Stay hydrated and eat a light meal before riding",
  "Listen carefully to all coach instructions and follow track rules",
  "Respect yellow flags and slow down immediately when displayed",
  "Return to pit lane if you feel unwell or your bike has any issues",
];

const Safety = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
          <div className="racing-container relative z-10 text-center">
            <Shield className="w-12 h-12 text-electric-cyan mx-auto mb-6" />
            <h1 className="text-racing-black mb-4">Safety First, <span className="text-electric-cyan">Always</span></h1>
            <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto">
              Your safety is our top priority. We maintain the highest standards of safety 
              protocols and equipment to ensure you can focus on learning.
            </p>
          </div>
        </section>

        {/* Safety Features */}
        <section className="py-20 bg-white">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
                Our Safety Standards
              </p>
              <h2 className="text-racing-black mb-4">What We Provide</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-16">
              {safetyFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-light-gray rounded-xl p-6 border border-steel-gray/10"
                >
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-electric-cyan" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-racing-black mb-2">
                    {feature.title}
                  </h4>
                  <p className="font-body text-medium-gray text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guidelines */}
        <section className="py-20 bg-light-gray">
          <div className="racing-container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-14">
                <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
                  Participant Guidelines
                </p>
                <h2 className="text-racing-black mb-4">Before Your Session</h2>
                <p className="font-body text-medium-gray">
                  Please read and follow these guidelines to ensure a safe and enjoyable experience
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 border border-steel-gray/10">
                <ul className="space-y-4">
                  {guidelines.map((guideline, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                      <span className="font-body text-racing-black">{guideline}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="py-16 bg-white">
          <div className="racing-container">
            <div className="bg-racing-black rounded-2xl p-10 text-center">
              <Heart className="w-10 h-10 text-electric-cyan mx-auto mb-4" />
              <h3 className="font-heading font-bold text-2xl text-white mb-2">
                Emergency Contact
              </h3>
              <p className="text-steel-gray mb-4">
                In case of emergency during your session, contact our safety team immediately
              </p>
              <a 
                href="tel:+919876543210" 
                className="inline-block font-stat text-3xl text-electric-cyan hover:text-white transition-colors"
              >
                +91 98765 43210
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-light-gray">
          <div className="racing-container text-center">
            <h2 className="text-racing-black mb-4">Questions About Safety?</h2>
            <p className="font-body text-medium-gray mb-8 max-w-xl mx-auto">
              Our team is happy to address any concerns you may have
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/faq" className="btn-secondary">
                Read FAQ
              </Link>
              <Link to="/contact" className="btn-primary">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Safety;
