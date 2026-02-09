import { Play, ChevronRight } from "lucide-react";
import heroImage from "@/assets/hero-racing.jpg";
import StatCard from "./StatCard";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-light-gray/30 to-background pt-20 lg:pt-0 overflow-hidden">
      {/* Subtle gradient orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-16 lg:py-0">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="opacity-0 animate-slide-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse" />
                India's Premier Track School
              </span>
            </div>

            <h1 className="opacity-0 animate-slide-left delay-200 text-racing-black leading-[1.1] mb-6">
              UNLEASH YOUR
              <br />
              <span className="text-gradient-cyan">RACING</span> POTENTIAL
            </h1>

            <p className="opacity-0 animate-fade-in delay-400 font-body text-lg md:text-xl text-medium-gray mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              From first lap to championship podium. Transform your passion into precision with India's most trusted racing academy.
            </p>

            <div className="opacity-0 animate-fade-in delay-600 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#book" className="btn-primary">
                Book Your Session
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#story" className="btn-secondary group">
                <Play className="w-5 h-5 fill-current transition-transform group-hover:scale-110" />
                Watch Our Story
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2 relative opacity-0 animate-fade-in delay-300">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 bg-gradient-to-br from-electric-cyan/20 to-racing-gold/20 rounded-3xl blur-2xl" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="Professional motorcycle racing action"
                  className="w-full h-auto aspect-[16/10] object-cover"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/40 via-transparent to-transparent" />
                
                {/* Badge */}
                <div className="absolute bottom-6 left-6 glass-card flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-racing-gold to-racing-gold/80 flex items-center justify-center">
                    <span className="font-stat text-xl text-racing-black">15+</span>
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-racing-black">Years of Excellence</div>
                    <div className="text-sm text-medium-gray">FMSCI Certified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-racing-black via-dark-gray to-racing-black backdrop-blur-sm z-20">
        <div className="racing-container py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            <div className="md:border-r md:border-white/10">
              <StatCard number={10} suffix="+" label="Years Experience" delay={1000} />
            </div>
            <div className="md:border-r md:border-white/10">
              <StatCard number={7000} suffix="+" label="Students Trained" delay={1100} />
            </div>
            <div className="md:border-r md:border-white/10">
              <StatCard number={50} suffix="+" label="Champions Produced" delay={1200} />
            </div>
            <div>
              <StatCard number={98} suffix="%" label="Success Rate" delay={1300} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;