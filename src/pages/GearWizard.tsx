import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TSHIRT_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

const GearWizard = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const [searchParams] = useSearchParams();
  const regId = searchParams.get("reg");
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [regValid, setRegValid] = useState<boolean | null>(null);

  // Validate that the registration exists and is accessible
  useEffect(() => {
    const validateReg = async () => {
      if (!regId) {
        setRegValid(false);
        return;
      }
      // Wait for auth to settle
      if (authLoading) return;
      
      const { data, error } = await supabase
        .from("registrations")
        .select("id")
        .eq("id", regId)
        .maybeSingle();
      
      if (error || !data) {
        console.error("Registration validation failed:", error);
        setRegValid(false);
      } else {
        setRegValid(true);
      }
    };
    validateReg();
  }, [regId, authLoading, user]);

  const [state, setState] = useState({
    sessionType: "" as "" | "training" | "open-practice",
    trainingLevel: "" as "" | "level-1-2" | "level-3-4",
    gpGroup: "" as "" | "gp-1" | "gp-2" | "gp-3" | "gp-4",
    foodPreference: "" as "" | "vegetarian" | "non-vegetarian",
    tshirtSize: "",
    oneToOneTraining: false,
    safetyGears: false,
    fullLeatherSuit: false,
    racingBoots: false,
    gloves: false,
    helmet: false,
    videoPhotography: false,
    motorcycleSupport: false,
    basicSupport: false,
    suspensionSetup: false,
    fuelSupply: false,
    dataAnalysis: false,
    motorcycleTransport: false,
    dedicatedPits: false,
  });

  const [totalPrice, setTotalPrice] = useState(0);

  // Calculate price
  useEffect(() => {
    let total = 0;
    if (state.sessionType === "training" && state.trainingLevel) {
      total = 77000;
    } else if (state.sessionType === "open-practice") {
      total = 55000;
      if (state.gpGroup) total += 7500;
    }
    if (state.oneToOneTraining) total += 25000;
    if (state.dedicatedPits) total += 25000;
    if (state.safetyGears) {
      if (state.fullLeatherSuit) total += 4000;
      if (state.racingBoots) total += 1500;
      if (state.gloves) total += 800;
      if (state.helmet) total += 3500;
    }
    setTotalPrice(total);
  }, [state]);

  // Dynamic total steps
  const getSteps = () => {
    const steps = ["Session Type"];
    if (state.sessionType === "training") steps.push("Training Level");
    else if (state.sessionType === "open-practice") steps.push("GP Group");
    else steps.push("Level/Group");
    steps.push("Food Preference", "T-Shirt Size", "Add-Ons");
    if (state.safetyGears) steps.push("Safety Gear");
    if (state.motorcycleSupport) steps.push("Motorcycle Support");
    steps.push("Summary");
    return steps;
  };

  const steps = getSteps();
  const totalSteps = steps.length;

  const canNext = () => {
    switch (step) {
      case 1: return !!state.sessionType;
      case 2:
        if (state.sessionType === "training") return !!state.trainingLevel;
        if (state.sessionType === "open-practice") return !!state.gpGroup;
        return false;
      case 3: return !!state.foodPreference;
      case 4: return !!state.tshirtSize;
      default: return true;
    }
  };

  const handleFinish = async () => {
    if (!regId) return;
    setLoading(true);
    const { data: updated, error } = await supabase
      .from("registrations")
      .update({
        session_type: state.sessionType,
        training_level: state.trainingLevel || null,
        gp_group: state.gpGroup || null,
        food_preference: state.foodPreference,
        tshirt_size: state.tshirtSize,
        one_to_one_training: state.oneToOneTraining,
        safety_gears: state.safetyGears,
        full_leather_suit: state.fullLeatherSuit,
        racing_boots: state.racingBoots,
        gloves: state.gloves,
        helmet: state.helmet,
        video_photography: state.videoPhotography,
        motorcycle_support: state.motorcycleSupport,
        basic_support: state.basicSupport,
        suspension_setup: state.suspensionSetup,
        fuel_supply: state.fuelSupply,
        data_analysis: state.dataAnalysis,
        motorcycle_transport: state.motorcycleTransport,
        dedicated_pits: state.dedicatedPits,
        total_price: totalPrice,
      })
      .eq("id", regId)
      .select("id")
      .single();

    setLoading(false);
    if (error) {
      console.error("GearWizard update error:", error);
      toast({ title: "Error", description: error.message || "Failed to save your selections. Please try again.", variant: "destructive" });
    } else {
      navigate(`/book-session/${eventId}/payment?reg=${regId}`);
    }
  };

  const radioClass = (selected: boolean) =>
    `w-full text-left p-4 rounded-xl border transition-all ${
      selected
        ? "border-racing-gold bg-racing-gold/10 ring-1 ring-racing-gold/30"
        : "border-border bg-card hover:border-racing-gold/30"
    }`;

  const checkboxClass = (selected: boolean) =>
    `w-full text-left p-4 rounded-xl border transition-all ${
      selected
        ? "border-electric-cyan bg-electric-cyan/10 ring-1 ring-electric-cyan/30"
        : "border-border bg-card hover:border-electric-cyan/30"
    }`;

  // Show loading while auth is initializing or registration is being validated
  if (authLoading || regValid === null) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="py-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your session...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Show error if registration is invalid
  if (regValid === false) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="py-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <AlertTriangle className="w-12 h-12 text-racing-gold mx-auto mb-4" />
            <h2 className="font-heading font-bold text-xl text-foreground mb-2">Registration Not Found</h2>
            <p className="text-muted-foreground mb-6">Your registration session may have expired. Please start the booking process again.</p>
            <button
              onClick={() => navigate(`/book-session/${eventId}`)}
              className="bg-racing-gold text-racing-black font-heading font-bold uppercase px-6 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
            >
              Start Over
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
              <span>Step {step} of {totalSteps}</span>
              <span>{steps[step - 1]}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-racing-gold h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
            {/* Step 1: Session Type */}
            {step === 1 && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Select Your Choice of Session</h2>
                <div className="space-y-3">
                  <button className={radioClass(state.sessionType === "training")} onClick={() => setState({ ...state, sessionType: "training", gpGroup: "" })}>
                    <span className="font-heading font-bold text-foreground block">Training</span>
                    <span className="text-muted-foreground text-sm">Two-day session with classroom and track sessions</span>
                  </button>
                  <button className={radioClass(state.sessionType === "open-practice")} onClick={() => setState({ ...state, sessionType: "open-practice", trainingLevel: "" })}>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-heading font-bold text-foreground block">Open / Practice Session</span>
                        <span className="text-muted-foreground text-sm">For riders who have completed training from an authorized school</span>
                      </div>
                      <span className="font-stat text-xl text-racing-gold">₹55,000</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Training Level or GP Group */}
            {step === 2 && state.sessionType === "training" && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Select Your Training Level</h2>
                <div className="space-y-3">
                  <button className={radioClass(state.trainingLevel === "level-1-2")} onClick={() => setState({ ...state, trainingLevel: "level-1-2" })}>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-heading font-bold text-foreground block">Level 1 & 2</span>
                        <span className="text-muted-foreground text-sm">For beginners and intermediate riders</span>
                      </div>
                      <span className="font-stat text-xl text-racing-gold">₹77,000</span>
                    </div>
                  </button>
                  <button className={radioClass(state.trainingLevel === "level-3-4")} onClick={() => setState({ ...state, trainingLevel: "level-3-4" })}>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-heading font-bold text-foreground block">Level 3 & 4</span>
                        <span className="text-muted-foreground text-sm">For advanced riders</span>
                      </div>
                      <span className="font-stat text-xl text-racing-gold">₹77,000</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {step === 2 && state.sessionType === "open-practice" && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Select Your GP Group</h2>
                <div className="space-y-3">
                  {[
                    { id: "gp-1", title: "GP 1 — Lap Time Below 2:05", desc: "Top riders at BIC with lap times below 2:05 seconds" },
                    { id: "gp-2", title: "GP 2 — Lap Time 2:05 to 2:15", desc: "Regular at BIC, minimum 5 track days, lap times between 2:05 to 2:15" },
                    { id: "gp-3", title: "GP 3 — Lap Time 2:15 to 2:30", desc: "Fairly new to big track days, less than 5 track days" },
                    { id: "gp-4", title: "GP 4 — Lap Time Above 2:30 or New", desc: "New to big track days or first track day after training" },
                  ].map((gp) => (
                    <button
                      key={gp.id}
                      className={radioClass(state.gpGroup === gp.id)}
                      onClick={() => setState({ ...state, gpGroup: gp.id as any })}
                    >
                      <span className="font-heading font-bold text-foreground block">{gp.title}</span>
                      <span className="text-muted-foreground text-sm">{gp.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Food Preference */}
            {step === 3 && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Your Food Preference</h2>
                <div className="space-y-3">
                  {(["vegetarian", "non-vegetarian"] as const).map((f) => (
                    <button key={f} className={radioClass(state.foodPreference === f)} onClick={() => setState({ ...state, foodPreference: f })}>
                      <span className="font-heading font-bold text-foreground capitalize">{f}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: T-Shirt Size */}
            {step === 4 && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Select Your T-Shirt Size</h2>
                <select
                  value={state.tshirtSize}
                  onChange={(e) => setState({ ...state, tshirtSize: e.target.value })}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50"
                >
                  <option value="">Select Size</option>
                  {TSHIRT_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            )}

            {/* Step 5: Add-Ons */}
            {step === 5 && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Your Add-Ons</h2>
                <div className="space-y-3">
                  {[
                    { key: "oneToOneTraining", label: "1 to 1 Training", desc: "Must have completed track training. Only 5 slots.", price: "₹25,000" },
                    { key: "safetyGears", label: "Safety Gears", desc: "Select individual gear in the next step", price: "Varies" },
                    { key: "videoPhotography", label: "Video / Photography Service", desc: "Professional on-track media", price: "TBD" },
                    { key: "motorcycleSupport", label: "Motorcycle Support", desc: "External service provider will contact you", price: "Varies" },
                    { key: "motorcycleTransport", label: "Motorcycle Transport", desc: "Transport your bike to the track", price: "TBD" },
                    { key: "dedicatedPits", label: "Dedicated Pits for Two Days", desc: "Your own pit area for the event", price: "₹25,000" },
                  ].map((addon) => (
                    <button
                      key={addon.key}
                      className={checkboxClass((state as any)[addon.key])}
                      onClick={() => setState({ ...state, [addon.key]: !(state as any)[addon.key] })}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-heading font-bold text-foreground block">{addon.label}</span>
                          <span className="text-muted-foreground text-sm">{addon.desc}</span>
                        </div>
                        <span className="font-stat text-sm text-racing-gold whitespace-nowrap ml-4">{addon.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6: Safety Gear (conditional) */}
            {step === 6 && state.safetyGears && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Safety Gear Selection</h2>
                <p className="text-muted-foreground text-sm mb-4">Select the safety equipment you need:</p>
                <div className="space-y-3">
                  {[
                    { key: "fullLeatherSuit", label: "Full Leather Suit", price: "₹4,000" },
                    { key: "racingBoots", label: "Racing Boots", price: "₹1,500" },
                    { key: "gloves", label: "Gloves", price: "₹800" },
                    { key: "helmet", label: "Helmet", price: "₹3,500" },
                  ].map((gear) => (
                    <button
                      key={gear.key}
                      className={checkboxClass((state as any)[gear.key])}
                      onClick={() => setState({ ...state, [gear.key]: !(state as any)[gear.key] })}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-bold text-foreground">{gear.label}</span>
                        <span className="font-stat text-sm text-racing-gold">{gear.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6 (no safety) or 7: Motorcycle Support (conditional) */}
            {((step === 6 && !state.safetyGears && state.motorcycleSupport) ||
              (step === 7 && state.safetyGears && state.motorcycleSupport)) && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-4">Motorcycle Support</h2>
                <div className="bg-muted rounded-xl p-4 mb-4">
                  <p className="text-muted-foreground text-sm italic">
                    This service is not provided by Madrabbit Racing Academy — the service provider will connect with you directly with pricing and details.
                  </p>
                </div>
                <div className="space-y-3">
                  <button className={checkboxClass(state.basicSupport)} onClick={() => setState({ ...state, basicSupport: !state.basicSupport })}>
                    <span className="font-heading font-bold text-foreground block">Basic Support</span>
                    <span className="text-muted-foreground text-sm">Tyre pressure, visible issues, ergonomic adjustments, brake pad replacement, warmers, fuel check</span>
                  </button>
                  <button className={checkboxClass(state.suspensionSetup)} onClick={() => setState({ ...state, suspensionSetup: !state.suspensionSetup })}>
                    <span className="font-heading font-bold text-foreground">Suspension Setup</span>
                    <span className="text-muted-foreground text-sm block">By expert suspension specialist</span>
                  </button>
                  <button className={checkboxClass(state.fuelSupply)} onClick={() => setState({ ...state, fuelSupply: !state.fuelSupply })}>
                    <span className="font-heading font-bold text-foreground">Fuel Supply</span>
                  </button>
                  <button className={checkboxClass(state.dataAnalysis)} onClick={() => setState({ ...state, dataAnalysis: !state.dataAnalysis })}>
                    <span className="font-heading font-bold text-foreground">Data Analysis</span>
                    <span className="text-muted-foreground text-sm block">Expert with or without data loggers</span>
                  </button>
                </div>
              </div>
            )}

            {/* Summary Step */}
            {step === totalSteps && (
              <div>
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Registration Summary</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Session</span>
                    <span className="text-foreground font-semibold capitalize">{state.sessionType}</span>
                  </div>
                  {state.trainingLevel && (
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Training Level</span>
                      <span className="text-foreground font-semibold uppercase">{state.trainingLevel}</span>
                    </div>
                  )}
                  {state.gpGroup && (
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">GP Group</span>
                      <span className="text-foreground font-semibold uppercase">{state.gpGroup}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Food</span>
                    <span className="text-foreground font-semibold capitalize">{state.foodPreference}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">T-Shirt</span>
                    <span className="text-foreground font-semibold">{state.tshirtSize}</span>
                  </div>
                  {state.oneToOneTraining && <div className="flex justify-between py-2 border-b border-border"><span className="text-muted-foreground">1-to-1 Training</span><span className="text-racing-gold font-semibold">₹25,000</span></div>}
                  {state.dedicatedPits && <div className="flex justify-between py-2 border-b border-border"><span className="text-muted-foreground">Dedicated Pits</span><span className="text-racing-gold font-semibold">₹25,000</span></div>}
                  {state.safetyGears && (
                    <>
                      {state.fullLeatherSuit && <div className="flex justify-between py-2 border-b border-border"><span className="text-muted-foreground">Leather Suit</span><span className="text-racing-gold font-semibold">₹4,000</span></div>}
                      {state.racingBoots && <div className="flex justify-between py-2 border-b border-border"><span className="text-muted-foreground">Racing Boots</span><span className="text-racing-gold font-semibold">₹1,500</span></div>}
                      {state.gloves && <div className="flex justify-between py-2 border-b border-border"><span className="text-muted-foreground">Gloves</span><span className="text-racing-gold font-semibold">₹800</span></div>}
                      {state.helmet && <div className="flex justify-between py-2 border-b border-border"><span className="text-muted-foreground">Helmet</span><span className="text-racing-gold font-semibold">₹3,500</span></div>}
                    </>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t-2 border-racing-gold/30 flex items-center justify-between">
                  <span className="font-heading font-bold text-lg text-foreground">Total</span>
                  <span className="font-stat text-3xl text-racing-gold">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Footer */}
          <div className="flex items-center justify-between mt-6 bg-card border border-border rounded-xl p-4">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground disabled:opacity-30 font-heading font-semibold text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>
            <div className="text-center">
              <span className="font-stat text-lg text-racing-gold">₹{totalPrice.toLocaleString("en-IN")}</span>
              <span className="text-muted-foreground text-xs block">Total Cost</span>
            </div>
            {step < totalSteps ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canNext()}
                className="flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-5 py-2.5 rounded-xl disabled:opacity-30 hover:bg-racing-gold/90 transition-colors"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={loading}
                className="flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-5 py-2.5 rounded-xl disabled:opacity-30 hover:bg-racing-gold/90 transition-colors"
              >
                {loading ? "Saving..." : "Complete Payment"} <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GearWizard;
