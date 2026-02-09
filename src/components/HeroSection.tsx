import { Play, ChevronRight } from "lucide-react";
import heroImage from "@/assets/hero-racing.jpg";
import StatCard from "./StatCard";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-white pt-20 lg:pt-0 overflow-hidden">
      {/* Speed Lines Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              5deg,
              transparent,
              transparent 60px,
              hsl(195 100% 45%) 60px,
              hsl(195 100% 45%) 62px
            )`,
          }}
        />
      </div>

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-16 lg:py-0">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="opacity-0 animate-slide-left">
              <span className="text-pre-heading mb-4 block">
                INDIA'S PREMIER TRACK SCHOOL
              </span>
            </div>

            <h1 className="opacity-0 animate-slide-left delay-200 text-racing-black leading-[1.1] mb-6">
              UNLEASH YOUR
              <br />
              <span className="text-electric-cyan">RACING</span> POTENTIAL
            </h1>

            <p className="opacity-0 animate-fade-in delay-400 font-body text-lg md:text-xl text-dark-gray mb-8 max-w-xl mx-auto lg:mx-0">
              From first lap to championship podium. Transform your passion into precision with India's most trusted racing academy.
            </p>

            <div className="opacity-0 animate-fade-in delay-600 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#book" className="btn-primary">
                Book Your Session
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#story" className="btn-secondary">
                <Play className="w-5 h-5 fill-current" />
                Watch Our Story
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2 relative opacity-0 animate-fade-in delay-300">
            <div
              className="relative border-4 border-racing-black shadow-[8px_8px_0px_hsl(0,0%,0%)] transform lg:rotate-[-2deg] overflow-hidden"
            >
              {/* Gold accent stripe - top left */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-racing-gold transform -translate-x-12 -translate-y-12 rotate-45" />
              
              <img
                src={heroImage}
                alt="Professional motorcycle racing action"
                className="w-full h-auto aspect-[16/10] object-cover"
              />

              {/* Cyan accent stripe - bottom right */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-electric-cyan transform translate-x-12 translate-y-12 rotate-45" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-racing-black shadow-[0_-4px_16px_rgba(0,0,0,0.1)] z-20">
        <div className="racing-container py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            <div className="md:border-r md:border-dark-gray">
              <StatCard number={10} suffix="+" label="Years Experience" delay={1000} />
            </div>
            <div className="md:border-r md:border-dark-gray">
              <StatCard number={7000} suffix="+" label="Students Trained" delay={1100} />
            </div>
            <div className="md:border-r md:border-dark-gray">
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
