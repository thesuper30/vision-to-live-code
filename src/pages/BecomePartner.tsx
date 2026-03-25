import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Eye, Users, Globe, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const partnershipTypes = [
  "Brand Sponsorship",
  "Track Partnership",
  "Equipment / Gear Partner",
  "Media Partner",
  "Other",
];

const benefits = [
  { icon: Eye, title: "Brand Visibility", description: "Logo placement at events, on-site banners, and digital presence across all channels." },
  { icon: Users, title: "Access to Racing Community", description: "Connect with 7,000+ passionate motorsport enthusiasts and growing community." },
  { icon: Globe, title: "Co-branded Events", description: "Joint events, activations, and branded track experiences with national reach." },
  { icon: Award, title: "National Reach", description: "Presence across multiple circuits and events throughout India." },
];

const BecomePartner = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Partnership Enquiry Sent!", description: "Our team will reach out within 48 hours." });
    setForm({ fullName: "", company: "", email: "", phone: "", type: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero with Form */}
        <section className="py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left */}
              <div className="pt-4">
                <p className="text-pre-heading mb-4">PARTNERSHIP</p>
                <h1 className="text-white mb-6">
                  Partner With <span className="text-racing-gold">Mad Rabbit Racing</span>
                </h1>
                <p className="font-body text-xl text-steel-gray leading-relaxed">
                  Join India's most trusted motorcycle racing academy as a partner. Whether you're a brand, track, or organization, let's build something great together.
                </p>
              </div>

              {/* Right - Form Card */}
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] shadow-xl">
                <h3 className="font-heading font-bold text-white text-xl mb-6">Let's Ride Together</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="premium-input"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Company / Brand Name"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="premium-input"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="premium-input"
                  />
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-medium-gray text-sm">+91 IN</span>
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="premium-input pl-20"
                    />
                  </div>
                  <select
                    required
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="premium-input appearance-none"
                  >
                    <option value="" disabled>Partnership Type</option>
                    {partnershipTypes.map((t) => (
                      <option key={t} value={t} className="bg-dark-gray text-white">{t}</option>
                    ))}
                  </select>
                  <textarea
                    required
                    placeholder="Message / Proposal"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="premium-input resize-none"
                  />
                  <button type="submit" className="btn-primary w-full">
                    Submit Partnership Enquiry
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Why Partner With Us */}
        <section className="py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">WHY PARTNER WITH US</p>
              <h2 className="text-white">Key <span className="text-racing-gold">Benefits</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((b) => (
                <div key={b.title} className="racing-card text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-racing-gold/10 flex items-center justify-center">
                    <b.icon className="w-7 h-7 text-racing-gold" />
                  </div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">{b.title}</h4>
                  <p className="font-body text-steel-gray text-sm">{b.description}</p>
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

export default BecomePartner;
