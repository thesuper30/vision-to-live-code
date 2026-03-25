import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Choose Your Program",
      description: "Select from Level 1 & 2 Foundation, Level 3 & 4 Advanced, Superbike School, or 1-on-1 coaching based on your experience.",
    },
    {
      number: "02",
      title: "Book Your Dates",
      description: "Pick from upcoming sessions at MMRT Chennai, Kari Speedway, or BIC Noida. Pay a small deposit to secure your spot.",
    },
    {
      number: "03",
      title: "Show Up & Ride",
      description: "Arrive at the track. Bike, gear, and everything else is provided. Just bring yourself and your helmet (or rent one).",
    },
    {
      number: "04",
      title: "Get Certified",
      description: "Complete the program, receive your certificate, and join our alumni network for ongoing support and discounts.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            How We Work
          </p>
          <h2 className="text-white mb-4">
            Your Journey: From Track School to <span className="text-racing-gold">Racing Champion</span>
          </h2>
          <p className="font-body text-lg text-steel-gray max-w-2xl mx-auto">
            Our proven 4-step methodology has produced 47 national champions
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Connector arrow */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-[calc(100%-1rem)] w-[calc(100%-2rem)] flex items-center">
                  <div className="w-full h-px bg-racing-gold/30" />
                  <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-racing-gold/50 absolute right-0" />
                </div>
              )}
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xl mb-6">
                  {step.number}
                </div>
                <h4 className="font-heading font-bold text-lg text-white mb-3">
                  {step.title}
                </h4>
                <p className="font-body text-steel-gray text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl hover:bg-racing-gold/90 transition-colors"
          >
            Start Your Journey Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
