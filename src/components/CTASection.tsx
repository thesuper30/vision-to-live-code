import { ArrowRight, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  "Certified professional training",
  "National champion coaches",
  "Bike and gear included",
  "Money-back guarantee",
];

const CTASection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Start Today
            </p>
            <h2 className="mb-6">
              <span className="text-white">Join India's </span>
              <span className="text-racing-gold">Next Generation </span>
              <span className="text-electric-cyan">of Racing Champions</span>
            </h2>
            <p className="font-body text-lg text-steel-gray mb-8 leading-relaxed">
              Join 2,500+ riders who've accelerated their motorsport journey with India's 
              most trusted racing academy. Book your spot today.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-racing-gold flex-shrink-0" />
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl hover:bg-racing-gold/90 transition-colors"
              >
                Book Your Session
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl border border-electric-cyan/30 hover:bg-electric-cyan/20 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Us Now
              </a>
            </div>
          </div>

          {/* Right - Contact Info */}
          <div className="bg-light-gray rounded-2xl p-6 sm:p-10 border border-white/[0.08]">
            <h3 className="font-heading font-bold text-2xl text-white mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">
              <a 
                href="tel:+919876543210" 
                className="flex items-center gap-4 text-white hover:text-racing-gold transition-colors group"
              >
                <div className="w-12 h-12 bg-dark-gray rounded-xl flex items-center justify-center group-hover:bg-racing-gold/20 transition-colors border border-white/[0.08]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-steel-gray">Call us</div>
                  <div className="font-heading font-bold text-lg">+91 98765 43210</div>
                </div>
              </a>

              <a 
                href="mailto:info@madrabbitracing.com" 
                className="flex items-center gap-4 text-white hover:text-racing-gold transition-colors group"
              >
                <div className="w-12 h-12 bg-dark-gray rounded-xl flex items-center justify-center group-hover:bg-racing-gold/20 transition-colors border border-white/[0.08]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-steel-gray">Email us</div>
                  <div className="font-heading font-bold text-lg">info@madrabbitracing.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 bg-dark-gray rounded-xl flex items-center justify-center border border-white/[0.08]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-steel-gray">Visit us</div>
                  <div className="font-heading font-bold text-lg">MMRT, Chennai</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/[0.08]">
              <p className="text-sm text-steel-gray">
                Office hours: Mon-Sat, 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
