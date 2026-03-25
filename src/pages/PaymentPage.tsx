import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PaymentPage = () => {
  const [searchParams] = useSearchParams();
  const regId = searchParams.get("reg");
  const navigate = useNavigate();
  const { toast } = useToast();
  const [registration, setRegistration] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!regId) return;
    supabase
      .from("registrations")
      .select("*, events(*)")
      .eq("id", regId)
      .single()
      .then(({ data }) => {
        setRegistration(data);
        setLoading(false);
      });
  }, [regId]);

  const handlePayment = () => {
    // Save guest credentials for booking lookup
    if (registration) {
      localStorage.setItem("guest_email", registration.email);
      localStorage.setItem("guest_phone", registration.phone);
    }

    toast({
      title: "Payment Integration",
      description: "Razorpay payment gateway will be activated once API keys are configured. Your registration has been saved.",
    });
    navigate(`/payment-success?registration=${regId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="py-24 px-4 text-center">
          <p className="text-muted-foreground">Registration not found.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-36 pb-24 px-4">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-heading font-bold text-3xl text-foreground mb-3">
              Complete <span className="text-racing-gold">Payment</span>
            </h1>
            <p className="text-muted-foreground text-sm">Review your order and complete the payment</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Event</span>
              <span className="text-foreground font-semibold">{registration.events?.title}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Session</span>
              <span className="text-foreground font-semibold capitalize">{registration.session_type}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Name</span>
              <span className="text-foreground font-semibold">{registration.full_name}</span>
            </div>

            <div className="pt-4 border-t-2 border-racing-gold/30 flex items-center justify-between">
              <span className="font-heading font-bold text-lg text-foreground">Total</span>
              <span className="font-stat text-3xl text-racing-gold">
                ₹{registration.total_price?.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              onClick={handlePayment}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-4 rounded-xl hover:bg-racing-gold/90 transition-colors text-lg mt-4"
            >
              Pay ₹{registration.total_price?.toLocaleString("en-IN")}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentPage;
