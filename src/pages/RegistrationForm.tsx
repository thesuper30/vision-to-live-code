import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

import { useToast } from "@/hooks/use-toast";
import { Plus, X, User, Phone, Bike, AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getLeadSource } from "@/lib/leadSource";

const bloodGroups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
const bikebrands = ["Benelli", "Ducati", "Yamaha", "Honda", "KTM", "Kawasaki", "Suzuki", "BMW", "Aprilia", "TVS", "Royal Enfield", "Triumph", "Harley-Davidson", "Other"];

interface EmergencyContact {
  full_name: string;
  relationship: string;
  phone: string;
}

interface Motorbike {
  brand: string;
  model: string;
}

const RegistrationForm = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const topRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    pincode: "",
    city: "",
    dob: "",
    blood_group: "",
  });
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [motorbikes, setMotorbikes] = useState<Motorbike[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  // Modal states
  const [showECModal, setShowECModal] = useState(false);
  const [ecForm, setEcForm] = useState<EmergencyContact>({ full_name: "", relationship: "", phone: "" });
  const [showBikeModal, setShowBikeModal] = useState(false);
  const [bikeForm, setBikeForm] = useState<Motorbike>({ brand: "", model: "" });

  // Check if user already registered for this event
  useEffect(() => {
    if (user && eventId) {
      supabase
        .from("registrations")
        .select("id")
        .eq("user_id", user.id)
        .eq("event_id", eventId)
        .then(({ data }) => {
          if (data && data.length > 0) {
            setAlreadyRegistered(true);
            toast({
              title: "Already Registered",
              description: "You have already registered for this event. Check your booking history for details.",
            });
          }
        });
    }
  }, [user, eventId]);

  // Auto-fill from authenticated user's profile
  useEffect(() => {
    if (user) {
      const fullName = user.user_metadata?.full_name || "";
      const email = user.email || "";
      setForm((f) => ({
        ...f,
        full_name: fullName,
        email: email,
      }));

      supabase
        .from("profiles")
        .select("phone, full_name")
        .eq("user_id", user.id)
        .single()
        .then(({ data }) => {
          if (data) {
            setForm((f) => ({
              ...f,
              full_name: f.full_name || data.full_name || "",
              phone: f.phone || data.phone || "",
            }));
          }
        });
    }
  }, [user]);

  // Auto-fill city from pincode
  useEffect(() => {
    const fetchCity = async () => {
      if (form.pincode.length === 6) {
        try {
          const res = await fetch(`https://api.postalpincode.in/pincode/${form.pincode}`);
          const data = await res.json();
          if (data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
            setForm((f) => ({ ...f, city: data[0].PostOffice[0].District }));
          }
        } catch {}
      }
    };
    fetchCity();
  }, [form.pincode]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.full_name.trim()) errs.full_name = "Full name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    if (!form.phone.match(/^\d{10}$/)) errs.phone = "Enter a valid 10-digit phone";
    if (!form.pincode.match(/^\d{6}$/)) errs.pincode = "Enter a valid 6-digit pincode";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.dob) errs.dob = "Date of birth is required";
    else {
      const age = (Date.now() - new Date(form.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000);
      if (age < 18) errs.dob = "Must be 18+ years old";
    }
    if (!form.blood_group) errs.blood_group = "Blood group is required";
    if (emergencyContacts.length === 0) errs.emergency = "Add at least 1 emergency contact";
    if (motorbikes.length === 0) errs.motorbike = "Add at least 1 motorbike";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleProceed = async () => {
    if (!validate() || !eventId || authLoading) return;
    setLoading(true);

    try {
      const isAuthenticatedFlow = !!user;
      let eventPrice = 0;

      if (!isAuthenticatedFlow) {
        const { data: eventData, error: eventError } = await supabase
          .from("events")
          .select("price, early_bird_price")
          .eq("id", eventId)
          .single();

        if (eventError) {
          toast({ title: "Error", description: "Could not fetch event details. Please try again.", variant: "destructive" });
          setLoading(false);
          return;
        }

        eventPrice = eventData?.early_bird_price || eventData?.price || 0;
      }

      const leadSource = getLeadSource("form-registration");

      const { data, error } = await supabase
        .from("registrations")
        .insert({
          event_id: eventId,
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          pincode: form.pincode,
          city: form.city,
          dob: form.dob,
          blood_group: form.blood_group,
          session_type: isAuthenticatedFlow ? "pending" : "event",
          food_preference: isAuthenticatedFlow ? "pending" : "none",
          tshirt_size: isAuthenticatedFlow ? "pending" : "none",
          total_price: isAuthenticatedFlow ? 0 : eventPrice,
          user_id: isAuthenticatedFlow ? user.id : null,
          utm_source: leadSource.utm_source,
          utm_medium: leadSource.utm_medium,
          utm_campaign: leadSource.utm_campaign,
          utm_term: leadSource.utm_term,
          utm_content: leadSource.utm_content,
          first_url: leadSource.first_url,
          final_url: leadSource.final_url,
          source_url: leadSource.source_url,
          capture_form: leadSource.capture_form,
          ip_address: leadSource.ip_address,
          lead_city: leadSource.lead_city,
          lead_state: leadSource.lead_state,
          lead_country: leadSource.lead_country,
        })
        .select("id")
        .single();

      if (error || !data) {
        console.error("Registration insert error:", error);
        toast({ title: "Error", description: error?.message || "Failed to save registration. Please try again.", variant: "destructive" });
        setLoading(false);
        return;
      }

      const regId = data.id;

      // Insert emergency contacts
      if (emergencyContacts.length > 0) {
        const { error: ecError } = await supabase.from("emergency_contacts").insert(
          emergencyContacts.map((ec) => ({ ...ec, registration_id: regId }))
        );
        if (ecError) console.error("Emergency contacts insert error:", ecError);
      }

      // Insert motorbikes
      if (motorbikes.length > 0) {
        const { error: mbError } = await supabase.from("motorbikes").insert(
          motorbikes.map((mb) => ({ ...mb, registration_id: regId }))
        );
        if (mbError) console.error("Motorbikes insert error:", mbError);
      }

      // Save guest credentials for booking lookup
      localStorage.setItem("guest_email", form.email);
      localStorage.setItem("guest_phone", form.phone);

      // Navigate to payment
      navigate(`/book-session/${eventId}/customize?reg=${regId}`);
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Something went wrong", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const addEmergencyContact = () => {
    if (!ecForm.full_name || !ecForm.relationship || !ecForm.phone.match(/^\d{10}$/)) {
      toast({ title: "Error", description: "Fill all emergency contact fields correctly", variant: "destructive" });
      return;
    }
    setEmergencyContacts([...emergencyContacts, ecForm]);
    setEcForm({ full_name: "", relationship: "", phone: "" });
    setShowECModal(false);
  };

  const addMotorbike = () => {
    if (!bikeForm.brand || !bikeForm.model) {
      toast({ title: "Error", description: "Select brand and enter model", variant: "destructive" });
      return;
    }
    setMotorbikes([...motorbikes, bikeForm]);
    setBikeForm({ brand: "", model: "" });
    setShowBikeModal(false);
  };

  const inputClass = "w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50";

  return (
    <div ref={topRef} className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-pre-heading mb-3">Registration</p>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-3">
              Personal <span className="text-racing-gold">Details</span>
            </h1>
            <p className="text-muted-foreground text-sm">This info will be used for your certificate and communication</p>
          </div>

          {alreadyRegistered && (
            <div className="bg-racing-gold/10 border border-racing-gold/30 rounded-xl p-4 flex items-start gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-racing-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-heading font-semibold text-foreground">You're already registered for this event</p>
                <p className="text-xs text-muted-foreground mt-1">
                  You can view your existing registration in your{" "}
                  <Link to="/booking-history" className="text-electric-cyan hover:underline">booking history</Link>.
                  Submitting again will create a duplicate registration.
                </p>
              </div>
            </div>
          )}

          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Full Name *</label>
              <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className={inputClass} placeholder="As it should appear on certificate" />
              {errors.full_name && <p className="text-destructive text-xs mt-1">{errors.full_name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Email *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Phone Number * (WhatsApp)</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} className={inputClass} placeholder="10-digit mobile number" />
              {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Pincode & City */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Pincode *</label>
                <input type="text" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} className={inputClass} placeholder="6-digit pincode" />
                {errors.pincode && <p className="text-destructive text-xs mt-1">{errors.pincode}</p>}
              </div>
              <div>
                <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">City *</label>
                <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputClass} placeholder="Auto-filled from pincode" />
                {errors.city && <p className="text-destructive text-xs mt-1">{errors.city}</p>}
              </div>
            </div>

            {/* DOB & Blood Group */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Date of Birth *</label>
                <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className={inputClass} />
                {errors.dob && <p className="text-destructive text-xs mt-1">{errors.dob}</p>}
              </div>
              <div>
                <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Blood Group *</label>
                <select value={form.blood_group} onChange={(e) => setForm({ ...form, blood_group: e.target.value })} className={inputClass}>
                  <option value="">Select</option>
                  {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
                {errors.blood_group && <p className="text-destructive text-xs mt-1">{errors.blood_group}</p>}
              </div>
            </div>

            {/* Emergency Contacts */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-heading font-semibold text-foreground">Emergency Contacts *</label>
                <button onClick={() => setShowECModal(true)} className="flex items-center gap-1 text-xs text-electric-cyan hover:underline font-heading font-semibold">
                  <Plus className="w-3.5 h-3.5" /> Add Contact
                </button>
              </div>
              {emergencyContacts.length === 0 ? (
                <p className="text-muted-foreground text-xs">No emergency contacts added yet</p>
              ) : (
                <div className="space-y-2">
                  {emergencyContacts.map((ec, i) => (
                    <div key={i} className="flex items-center justify-between bg-muted rounded-lg px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-electric-cyan" />
                        <span className="text-sm text-foreground">{ec.full_name}</span>
                        <span className="text-xs text-muted-foreground">({ec.relationship})</span>
                      </div>
                      <button onClick={() => setEmergencyContacts(emergencyContacts.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {errors.emergency && <p className="text-destructive text-xs mt-1">{errors.emergency}</p>}
            </div>

            {/* Motorbikes */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-heading font-semibold text-foreground">Motorbike(s) *</label>
                <button onClick={() => setShowBikeModal(true)} className="flex items-center gap-1 text-xs text-electric-cyan hover:underline font-heading font-semibold">
                  <Plus className="w-3.5 h-3.5" /> Add Bike
                </button>
              </div>
              {motorbikes.length === 0 ? (
                <p className="text-muted-foreground text-xs">No motorbike added yet</p>
              ) : (
                <div className="space-y-2">
                  {motorbikes.map((mb, i) => (
                    <div key={i} className="flex items-center justify-between bg-muted rounded-lg px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Bike className="w-4 h-4 text-racing-gold" />
                        <span className="text-sm text-foreground">{mb.brand} — {mb.model}</span>
                      </div>
                      <button onClick={() => setMotorbikes(motorbikes.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {errors.motorbike && <p className="text-destructive text-xs mt-1">{errors.motorbike}</p>}
            </div>

            {/* Proceed */}
            <button
              onClick={handleProceed}
                disabled={loading || authLoading}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3.5 rounded-xl hover:bg-racing-gold/90 transition-colors disabled:opacity-50 mt-4"
            >
                {authLoading ? "Loading..." : loading ? "Saving..." : "Proceed →"}
            </button>
          </div>
        </div>
      </main>

      {/* Emergency Contact Modal */}
      {showECModal && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowECModal(false)}>
          <div className="bg-card border border-border rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-foreground">Add Emergency Contact</h3>
              <button onClick={() => setShowECModal(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <input type="text" value={ecForm.full_name} onChange={(e) => setEcForm({ ...ecForm, full_name: e.target.value })} className={inputClass} placeholder="Full Name" />
              <input type="text" value={ecForm.relationship} onChange={(e) => setEcForm({ ...ecForm, relationship: e.target.value })} className={inputClass} placeholder="Relationship (e.g. Father, Spouse)" />
              <input type="tel" value={ecForm.phone} onChange={(e) => setEcForm({ ...ecForm, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} className={inputClass} placeholder="10-digit phone" />
              <button onClick={addEmergencyContact} className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3 rounded-xl">Add Contact</button>
            </div>
          </div>
        </div>
      )}

      {/* Motorbike Modal */}
      {showBikeModal && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowBikeModal(false)}>
          <div className="bg-card border border-border rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-foreground">Add Motorbike</h3>
              <button onClick={() => setShowBikeModal(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <select value={bikeForm.brand} onChange={(e) => setBikeForm({ ...bikeForm, brand: e.target.value })} className={inputClass}>
                <option value="">Select Brand</option>
                {bikebrands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <input type="text" value={bikeForm.model} onChange={(e) => setBikeForm({ ...bikeForm, model: e.target.value })} className={inputClass} placeholder="Bike Model (e.g. MT-15, Duke 390)" />
              <button onClick={addMotorbike} className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3 rounded-xl">Add Motorbike</button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default RegistrationForm;
