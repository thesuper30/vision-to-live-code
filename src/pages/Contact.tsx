import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  phone: z.string().trim().min(10, "Phone must be at least 10 digits").max(15, "Phone is too long"),
  program: z.string().optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const venues = [
  {
    name: "Madras Motor Race Track (MMRT)",
    address: "Irungattukottai, Sriperumbudur Taluk, Chennai - 602117",
    contact: "+91 98765 43210",
    mapUrl: "https://maps.google.com/?q=MMRT+Chennai",
  },
  {
    name: "Kari Motor Speedway",
    address: "Chettipalayam, Coimbatore, Tamil Nadu - 641201",
    contact: "+91 98765 43211",
    mapUrl: "https://maps.google.com/?q=Kari+Motor+Speedway",
  },
  {
    name: "Buddh International Circuit",
    address: "Sector 25A, Yamuna Expressway, Greater Noida - 201306",
    contact: "+91 98765 43212",
    mapUrl: "https://maps.google.com/?q=Buddh+International+Circuit",
  },
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });

    reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-4 h-4" />
              Get In Touch
            </div>
            <h1 className="text-white mb-6">
              CONTACT <span className="text-gradient-cyan">US</span>
            </h1>
            <p className="font-body text-xl text-steel-gray/80 max-w-2xl mx-auto leading-relaxed">
              Have questions? Ready to book? Our team is here to help you start your racing journey.
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl p-8 shadow-premium border border-steel-gray/10">
                <h3 className="font-heading font-bold text-2xl text-racing-black mb-6">
                  Send Us a Message
                </h3>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-green-500/10 flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h4 className="font-heading font-bold text-xl text-racing-black mb-2">
                      Message Sent!
                    </h4>
                    <p className="font-body text-medium-gray">
                      We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                      <label className="font-body font-semibold text-sm uppercase tracking-wide text-racing-black block mb-2">
                        Name <span className="text-racing-gold">*</span>
                      </label>
                      <input
                        {...register("name")}
                        type="text"
                        placeholder="Your full name"
                        className={`premium-input ${errors.name ? "border-error bg-error/5" : ""}`}
                      />
                      {errors.name && (
                        <p className="mt-2 font-body text-sm text-error">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="font-body font-semibold text-sm uppercase tracking-wide text-racing-black block mb-2">
                          Email <span className="text-racing-gold">*</span>
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="you@example.com"
                          className={`premium-input ${errors.email ? "border-error bg-error/5" : ""}`}
                        />
                        {errors.email && (
                          <p className="mt-2 font-body text-sm text-error">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="font-body font-semibold text-sm uppercase tracking-wide text-racing-black block mb-2">
                          Phone <span className="text-racing-gold">*</span>
                        </label>
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="+91 98765 43210"
                          className={`premium-input ${errors.phone ? "border-error bg-error/5" : ""}`}
                        />
                        {errors.phone && (
                          <p className="mt-2 font-body text-sm text-error">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="font-body font-semibold text-sm uppercase tracking-wide text-racing-black block mb-2">
                        Program Interested In
                      </label>
                      <select
                        {...register("program")}
                        className="premium-input"
                      >
                        <option value="">Select a program</option>
                        <option value="level-1-2">Level 1 & 2 - Foundation</option>
                        <option value="level-3">Level 3 - Advanced</option>
                        <option value="superbike">Superbike School</option>
                        <option value="one-on-one">One-on-One Coaching</option>
                        <option value="track-day">Open Track Days</option>
                        <option value="corporate">Corporate Training</option>
                        <option value="other">Other / Not Sure</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-body font-semibold text-sm uppercase tracking-wide text-racing-black block mb-2">
                        Message <span className="text-racing-gold">*</span>
                      </label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        placeholder="Tell us about your goals, experience level, or any questions..."
                        className={`premium-input resize-none ${errors.message ? "border-error bg-error/5" : ""}`}
                      />
                      {errors.message && (
                        <p className="mt-2 font-body text-sm text-error">{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="animate-spin">⏳</span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-racing-black mb-6">
                    Quick Contact
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="tel:+919876543210"
                      className="flex items-center gap-4 p-5 rounded-xl bg-white border border-steel-gray/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center">
                        <Phone className="w-6 h-6 text-electric-cyan" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-racing-black">Call Us</div>
                        <div className="font-body text-medium-gray">+91 98765 43210</div>
                      </div>
                    </a>

                    <a
                      href="mailto:info@madrabbitracing.com"
                      className="flex items-center gap-4 p-5 rounded-xl bg-white border border-steel-gray/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-racing-gold/10 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-racing-gold" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-racing-black">Email Us</div>
                        <div className="font-body text-medium-gray">info@madrabbitracing.com</div>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 rounded-xl bg-white border border-steel-gray/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-green-500" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-racing-black">WhatsApp</div>
                        <div className="font-body text-medium-gray">Quick responses!</div>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 p-5 rounded-xl bg-white border border-steel-gray/10 shadow-sm">
                      <div className="w-12 h-12 rounded-xl bg-steel-gray/10 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-medium-gray" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-racing-black">Business Hours</div>
                        <div className="font-body text-medium-gray">Mon - Sat: 9:00 AM - 6:00 PM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Venue Locations */}
        <section className="py-24 bg-gradient-to-b from-light-gray/30 to-background">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">OUR VENUES</span>
              <h2 className="text-racing-black">
                TRACK <span className="text-gradient-gold">LOCATIONS</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {venues.map((venue) => (
                <div
                  key={venue.name}
                  className="bg-white rounded-2xl p-6 shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-1 border border-steel-gray/10"
                >
                  <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-electric-cyan" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-racing-black mb-2">
                    {venue.name}
                  </h4>
                  <p className="font-body text-sm text-medium-gray mb-4">{venue.address}</p>
                  <p className="font-body text-sm text-medium-gray mb-4">{venue.contact}</p>
                  <a
                    href={venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-heading font-semibold text-sm uppercase text-electric-cyan hover:text-racing-gold transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;