import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const testimonials = [
  {
    quote: "The Level 3 program transformed my riding. Within 6 months, I secured my first podium at the National Championship. The coaches' attention to detail is unmatched.",
    name: "Amit Sharma",
    program: "Level 3 Graduate",
    achievement: "2024 Rookie Champion",
    image: testimonial1,
    lapImprovement: "8 seconds faster",
  },
  {
    quote: "As a woman entering a male-dominated sport, I was nervous. But the team made me feel welcome and pushed me to achieve things I never thought possible.",
    name: "Sneha Patel",
    program: "Level 1 & 2 Graduate",
    achievement: "First Female Podium Finisher",
    image: testimonial2,
    lapImprovement: "12 seconds faster",
  },
  {
    quote: "I brought my entire corporate team for a team-building event. The lessons on focus, precision, and teamwork translated directly to our work.",
    name: "Karthik Reddy",
    program: "Corporate Training",
    achievement: "Regional Champion",
    image: testimonial3,
    lapImprovement: "15 seconds faster",
  },
  {
    quote: "The Superbike School gave me the confidence to push my limits safely. The data analysis after each session was incredibly insightful.",
    name: "Rohan Gupta",
    program: "Superbike School Graduate",
    achievement: "Track Day Regular",
    image: coach1,
    lapImprovement: "6 seconds faster",
  },
  {
    quote: "One-on-One coaching was exactly what I needed. My coach identified my weaknesses and created a custom plan that accelerated my progress.",
    name: "Meera Iyer",
    program: "One-on-One Coaching",
    achievement: "Racing License Holder",
    image: coach2,
    lapImprovement: "10 seconds faster",
  },
  {
    quote: "From zero track experience to confidently racing in championships. Mad Rabbit Racing gave me the foundation to pursue my racing dreams.",
    name: "Vikram Singh",
    program: "Level 1-3 Graduate",
    achievement: "Amateur Racer",
    image: coach3,
    lapImprovement: "18 seconds faster",
  },
];

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
          <div className="racing-container relative z-10 text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Success Stories
            </p>
            <h1 className="text-racing-black mb-4">What Our Graduates Say</h1>
            <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto mb-6">
              Real stories from riders who transformed their skills at Mad Rabbit Racing
            </p>
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-white rounded-full border border-steel-gray/10">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
                ))}
              </div>
              <span className="font-heading font-bold text-racing-black">4.9</span>
              <span className="text-medium-gray text-sm">from 247 Google reviews</span>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20 bg-white">
          <div className="racing-container">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="bg-white rounded-xl p-6 border border-steel-gray/20 hover:border-electric-cyan/30 transition-colors"
                >
                  <Quote className="w-8 h-8 text-electric-cyan/20 mb-4" />
                  <p className="font-body text-racing-black mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-heading font-bold text-racing-black">{testimonial.name}</h4>
                      <p className="text-sm text-electric-cyan">{testimonial.program}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-steel-gray/10 flex items-center justify-between">
                    <span className="text-xs text-medium-gray">{testimonial.achievement}</span>
                    <span className="px-2 py-1 bg-electric-cyan/10 text-electric-cyan text-xs font-semibold rounded">
                      {testimonial.lapImprovement}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-light-gray">
          <div className="racing-container text-center">
            <h2 className="text-racing-black mb-4">Ready to Write Your Success Story?</h2>
            <p className="font-body text-medium-gray mb-8 max-w-xl mx-auto">
              Join the 2,500+ riders who've transformed their skills with us
            </p>
            <Link to="/programs" className="btn-primary">
              Start Your Journey
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;
