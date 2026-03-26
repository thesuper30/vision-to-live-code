import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Check, ArrowRight, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PaymentSuccess = () => {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { document.head.removeChild(meta); };
  }, []);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const regId = searchParams.get("registration");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-36 pb-24 px-4">
        <div className="max-w-lg mx-auto">
          {/* Elevated Card */}
          <div
            className="rounded-[20px] p-8 sm:p-10 text-center"
            style={{
              background: "#f8f9fb",
              boxShadow:
                "0 20px 60px hsl(225 30% 5% / 0.5), 0 8px 24px hsl(225 30% 5% / 0.3)",
            }}
          >
            {/* Green Check Icon */}
            <div className="w-16 h-16 bg-green-500/15 rounded-full flex items-center justify-center mx-auto mb-6 animate-[scale-in_0.5s_ease-out]">
              <Check className="w-8 h-8 text-green-500" strokeWidth={3} />
            </div>

            {/* Heading */}
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B0E16] mb-3 leading-tight">
              Registration{" "}
              <span className="text-racing-gold">Successful!</span>
            </h1>

            {/* Subtext */}
            <p className="text-[#5a5e6b] text-sm sm:text-base mb-6 leading-relaxed">
              You're all set. Your race slot is confirmed — now track your
              journey.
            </p>

            {/* Registration ID */}
            {regId && (
              <p className="text-xs text-[#8a8e9b] mb-5">
                Registration ID:{" "}
                <span className="font-mono text-[#0B0E16] font-medium">
                  {regId.slice(0, 8)}...
                </span>
              </p>
            )}

            {/* Hook Strip */}
            <div
              className="rounded-xl px-5 py-4 mb-8 text-left"
              style={{
                background:
                  "linear-gradient(135deg, hsl(42 98% 55% / 0.1), hsl(42 98% 55% / 0.05))",
                border: "1px solid hsl(42 98% 55% / 0.2)",
              }}
            >
              <p className="text-[#0B0E16] text-sm font-medium mb-1">
                Your booking details, timing, and updates are ready.
              </p>
              <p className="text-[#5a5e6b] text-xs">
                Don't miss important race info — check your booking now.
              </p>
            </div>

            {/* Primary CTA */}
            <button
              onClick={() => navigate("/booking-history")}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_32px_hsl(42,98%,55%,0.45)] active:scale-[0.98] mb-3"
            >
              View My Booking Details
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={() => navigate("/")}
              className="w-full text-[#5a5e6b] font-heading font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:text-[#0B0E16] hover:bg-[#eef0f4]"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentSuccess;
