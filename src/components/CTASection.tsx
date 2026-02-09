import { ChevronRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-light relative overflow-hidden">
      {/* Checkered Pattern Top */}
      <div className="checkered-divider absolute top-0 left-0 right-0" />

      <div className="racing-container py-16 text-center">
        <span className="text-pre-heading mb-4 block">READY TO START?</span>
        <h2 className="text-racing-black mb-6">
          BEGIN YOUR <span className="text-electric-cyan">RACING JOURNEY</span> TODAY
        </h2>
        <p className="font-body text-lg text-dark-gray max-w-2xl mx-auto mb-10">
          Join thousands of riders who've transformed their passion into precision. 
          Book your session now and take the first step toward the podium.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#book" className="btn-primary">
            Book Your Session
            <ChevronRight className="w-5 h-5" />
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Us
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-12 border-t border-light-gray">
          <p className="font-body text-sm uppercase tracking-widest text-medium-gray mb-6">
            Trusted By & Affiliated With
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
            <div className="font-heading font-bold text-2xl text-racing-black">FMSCI</div>
            <div className="font-heading font-bold text-2xl text-racing-black">MMRT</div>
            <div className="font-heading font-bold text-2xl text-racing-black">KARI</div>
            <div className="font-heading font-bold text-2xl text-racing-black">BIC</div>
            <div className="font-heading font-bold text-2xl text-racing-black">CoASTT</div>
          </div>
        </div>
      </div>

      {/* Checkered Pattern Bottom */}
      <div className="checkered-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
};

export default CTASection;
