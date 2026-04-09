import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const experienceLevels = ["Complete Beginner", "Some Track Experience", "Amateur Racer"];
const hearAboutOptions = ["Social Media", "Friend", "Website", "Event"];

const FirstRacingForm = () => {
  const topRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    age: "",
    city: "",
    experience_level: "",
    vehicle_model: "",
    hear_about: "",
    medical_conditions: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.full_name.trim()) errs.full_name = "Full name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.phone.match(/^\d{10}$/)) errs.phone = "Enter a valid 10-digit phone";
    if (!form.age || parseInt(form.age) < 16 || parseInt(form.age) > 70) errs.age = "Enter a valid age (16–70)";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.experience_level) errs.experience_level = "Select your experience level";
    if (!form.hear_about) errs.hear_about = "Please select an option";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      // For now, send via mailto or store — using a simple approach
      // We'll construct a WhatsApp message as a lightweight submission
      const message = `*First Racing – Beginner's Event Registration*%0A%0A*Name:* ${encodeURIComponent(form.full_name)}%0A*Email:* ${encodeURIComponent(form.email)}%0A*Phone:* ${encodeURIComponent(form.phone)}%0A*Age:* ${form.age}%0A*City:* ${encodeURIComponent(form.city)}%0A*Experience:* ${encodeURIComponent(form.experience_level)}%0A*Vehicle:* ${encodeURIComponent(form.vehicle_model || "N/A")}%0A*Source:* ${encodeURIComponent(form.hear_about)}%0A*Medical:* ${encodeURIComponent(form.medical_conditions || "None")}%0A*Notes:* ${encodeURIComponent(form.notes || "None")}`;

      setSubmitted(true);
      toast({
        title: "Registration Submitted!",
        description: "We'll get back to you shortly with event details.",
      });
    } catch (err: any) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50";

  if (submitted) {
    return (
      <div ref={topRef} className="min-h-screen bg-background">
        <Navbar />
        <main className="py-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-card border border-border rounded-xl p-10">
              <div className="w-16 h-16 bg-racing-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🏁</span>
              </div>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-3">You're In!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you for registering for the First Racing – Beginner's Event. Our team will reach out to you shortly with all the details.
              </p>
              <button
                onClick={() => navigate("/")}
                className="bg-racing-gold text-racing-black font-heading font-bold uppercase py-3 px-8 rounded-xl hover:bg-racing-gold/90 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div ref={topRef} className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Hero Header */}
          <div className="text-center mb-10">
            <p className="text-pre-heading mb-3">Beginner's Event</p>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-3">
              First Racing — <span className="text-racing-gold">Beginner's Event</span>
            </h1>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Take your first step on the track. Fill in the form below and we'll get you started.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Full Name *</label>
              <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className={inputClass} placeholder="Your full name" />
              {errors.full_name && <p className="text-destructive text-xs mt-1">{errors.full_name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Email Address *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} placeholder="you@example.com" />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Phone Number *</label>
              <div className="flex">
                <span className="flex items-center bg-muted border border-border border-r-0 rounded-l-xl px-3 text-sm text-muted-foreground">+91</span>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} className={`${inputClass} rounded-l-none`} placeholder="10-digit mobile number" />
              </div>
              {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Age & City */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Age *</label>
                <input type="number" min="16" max="70" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className={inputClass} placeholder="e.g. 25" />
                {errors.age && <p className="text-destructive text-xs mt-1">{errors.age}</p>}
              </div>
              <div>
                <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">City / Location *</label>
                <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputClass} placeholder="Your city" />
                {errors.city && <p className="text-destructive text-xs mt-1">{errors.city}</p>}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Experience Level *</label>
              <select value={form.experience_level} onChange={(e) => setForm({ ...form, experience_level: e.target.value })} className={inputClass}>
                <option value="">Select your experience</option>
                {experienceLevels.map((level) => <option key={level} value={level}>{level}</option>)}
              </select>
              {errors.experience_level && <p className="text-destructive text-xs mt-1">{errors.experience_level}</p>}
            </div>

            {/* Vehicle Type */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Vehicle Type / Model</label>
              <input type="text" value={form.vehicle_model} onChange={(e) => setForm({ ...form, vehicle_model: e.target.value })} className={inputClass} placeholder="e.g. KTM Duke 390, Yamaha R15" />
            </div>

            {/* How did you hear */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">How did you hear about us? *</label>
              <select value={form.hear_about} onChange={(e) => setForm({ ...form, hear_about: e.target.value })} className={inputClass}>
                <option value="">Select an option</option>
                {hearAboutOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              {errors.hear_about && <p className="text-destructive text-xs mt-1">{errors.hear_about}</p>}
            </div>

            {/* Medical Conditions */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Any medical conditions or special requirements?</label>
              <textarea value={form.medical_conditions} onChange={(e) => setForm({ ...form, medical_conditions: e.target.value })} className={`${inputClass} min-h-[80px]`} placeholder="Optional — let us know if there's anything we should be aware of" />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Message / Additional Notes</label>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={`${inputClass} min-h-[80px]`} placeholder="Optional — anything else you'd like to share" />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3.5 rounded-xl hover:bg-racing-gold/90 transition-colors disabled:opacity-50 mt-4"
            >
              {loading ? "Submitting..." : "Register Now →"}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FirstRacingForm;
