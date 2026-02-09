import { ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
      
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-electric-cyan to-transparent" />

      <div className="racing-container relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-8">
          <Sparkles className="w-4 h-4" />
          Ready to Start?
        </div>
        
        <h2 className="text-white mb-6">
          BEGIN YOUR <span className="text-gradient-cyan">RACING JOURNEY</span> TODAY
        </h2>
        <p className="font-body text-lg text-steel-gray/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Join thousands of riders who've transformed their passion into precision. 
          Book your session now and take the first step toward the podium.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-primary">
            Book Your Session
            <ChevronRight className="w-5 h-5" />
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <p className="font-body text-sm uppercase tracking-widest text-steel-gray/50 mb-8">
            Trusted By & Affiliated With
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {["FMSCI", "MMRT", "KARI", "BIC", "CoASTT"].map((partner) => (
              <div 
                key={partner} 
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-heading font-bold text-xl text-white/60 hover:text-electric-cyan hover:border-electric-cyan/30 transition-all duration-300"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-racing-gold to-transparent" />
    </section>
  );
};

export default CTASection;