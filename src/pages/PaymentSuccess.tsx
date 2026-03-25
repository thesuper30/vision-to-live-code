import { useNavigate, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const regId = searchParams.get("registration");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-36 pb-24 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-[scale-in_0.5s_ease-out]">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="font-heading font-bold text-3xl text-foreground mb-3">
            Registration <span className="text-racing-gold">Successful!</span>
          </h1>
          <p className="text-muted-foreground mb-8">
            Your booking has been confirmed. You'll receive a confirmation email with all the details.
          </p>
          {regId && (
            <p className="text-xs text-muted-foreground mb-6">
              Registration ID: <span className="font-mono text-foreground">{regId.slice(0, 8)}...</span>
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-racing-gold text-racing-black font-heading font-bold uppercase px-6 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
            >
              Return to Dashboard
            </button>
            <button
              onClick={() => navigate("/booking-history")}
              className="bg-card border border-border text-foreground font-heading font-semibold uppercase px-6 py-3 rounded-xl hover:border-racing-gold/30 transition-colors"
            >
              View Booking History
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentSuccess;
