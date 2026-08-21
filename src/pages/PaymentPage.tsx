import { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, Building2, Info, X, Home, FileText, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BANK = {
  bank: "ICICI Bank",
  accountName: "Mad Rabbit Racing Academy",
  accountNo: "060405001522",
  ifsc: "ICIC0000604",
  upi: "madrabbitracing@icici",
};

const PaymentPage = () => {
  const [searchParams] = useSearchParams();
  const regId = searchParams.get("reg");
  const navigate = useNavigate();
  const { toast } = useToast();
  const [registration, setRegistration] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showOptions, setShowOptions] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const amount = registration?.total_price || 0;
  const upiLink = `upi://pay?pa=${BANK.upi}&pn=${encodeURIComponent(BANK.accountName)}&am=${amount}&cu=INR`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`;

  const handleConfirm = async () => {
    if (!registration) return;
    setConfirming(true);
    localStorage.setItem("guest_email", registration.email);
    localStorage.setItem("guest_phone", registration.phone);
    setConfirming(false);
    toast({
      title: "Payment confirmation received",
      description: "Our team will verify your transaction and approve your registration.",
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

  const row = (label: string, value: string) => (
    <div className="flex justify-between text-sm py-2 border-b border-border last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground font-semibold">{value}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-36 pb-24 px-4">
        <div className="max-w-2xl mx-auto">
          <p className="text-muted-foreground text-sm mb-4">Dear {registration.full_name},</p>

          {/* Payment pending banner */}
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3 mb-6">
            <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="font-heading font-bold text-foreground uppercase text-sm">Transaction Pending</p>
              <p className="text-xs text-muted-foreground mt-1">
                Please complete the payment to confirm your session registration.
              </p>
            </div>
          </div>

          {/* Registration summary */}
          <div className="bg-card border border-border rounded-xl p-6 mb-6">
            <h2 className="font-heading font-bold text-foreground uppercase text-sm mb-4">Registration Summary</h2>
            {row("Event", registration.events?.title || "Event")}
            {row("Session", String(registration.session_type || "").replace(/-/g, " "))}
            {row("Total Amount", `₹${amount.toLocaleString("en-IN")}`)}
            {row("Pending Amount", `₹${amount.toLocaleString("en-IN")}`)}
            {row("Approval Status", "Approval Pending")}

            <button
              onClick={() => setShowOptions(true)}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3.5 rounded-xl hover:bg-racing-gold/90 transition-colors mt-6"
            >
              View Payment Options
            </button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              You need to make the payment using the details provided, then send the payment confirmation to us.
            </p>
          </div>

          {/* Notices */}
          <div className="bg-racing-gold/10 border border-racing-gold/30 rounded-xl p-4 mb-4 flex gap-3">
            <Tag className="w-4 h-4 text-racing-gold shrink-0 mt-0.5" />
            <p className="text-xs text-foreground">
              Register for multiple events and unlock exclusive discounts from Mad Rabbit Racing Academy.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Info className="w-4 h-4 text-electric-cyan" />
              <p className="font-heading font-bold text-foreground uppercase text-xs">Important Information</p>
            </div>
            <ul className="space-y-1.5 text-xs text-muted-foreground list-disc pl-5">
              <li>In case of any mistakes in the form, please WhatsApp the details to our support team.</li>
              <li>No refund or carry-forward will be entertained once booking is confirmed.</li>
              <li>Transfer of slot is permitted before the event date.</li>
              <li>In case of event cancellation, a 100% refund will be provided by Mad Rabbit Racing Academy.</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-border text-foreground font-heading font-semibold uppercase text-xs px-5 py-3 rounded-xl hover:border-racing-gold/40 transition-colors"
            >
              <Home className="w-4 h-4" /> Return Home
            </Link>
            <Link
              to="/booking-history"
              className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold uppercase text-xs px-5 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
            >
              <FileText className="w-4 h-4" /> View Details
            </Link>
            <button
              onClick={handleConfirm}
              disabled={confirming}
              className="inline-flex items-center gap-2 border border-racing-gold/40 text-racing-gold font-heading font-bold uppercase text-xs px-5 py-3 rounded-xl hover:bg-racing-gold/10 transition-colors disabled:opacity-50"
            >
              I've Made The Payment
            </button>
          </div>
        </div>
      </main>

      {/* Payment Options Modal */}
      {showOptions && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-card border border-border rounded-xl w-full max-w-2xl p-6 my-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="font-heading font-bold text-foreground uppercase">Payment Options</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Amount to pay: <span className="text-racing-gold font-semibold">₹{amount.toLocaleString("en-IN")}</span>
                </p>
              </div>
              <button onClick={() => setShowOptions(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border border-border rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-4 h-4 text-racing-gold" />
                <span className="font-heading font-bold text-foreground text-sm">{BANK.bank}</span>
              </div>
              <div className="grid sm:grid-cols-[1fr_auto] gap-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Account</p>
                    <p className="text-sm text-foreground bg-muted rounded-lg px-3 py-2 mt-1">{BANK.accountName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Account No.</p>
                    <p className="text-sm text-foreground bg-muted rounded-lg px-3 py-2 mt-1">{BANK.accountNo}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">IFSC</p>
                      <p className="text-sm text-foreground bg-muted rounded-lg px-3 py-2 mt-1">{BANK.ifsc}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">UPI ID</p>
                      <p className="text-sm text-foreground bg-muted rounded-lg px-3 py-2 mt-1 truncate">{BANK.upi}</p>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <img
                    src={qrSrc}
                    alt="UPI payment QR code for Mad Rabbit Racing Academy"
                    className="rounded-lg bg-white p-2 mx-auto"
                    width={220}
                    height={220}
                    loading="lazy"
                  />
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground mt-2">Scan to pay</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowOptions(false)}
                className="border border-border text-foreground font-heading font-semibold uppercase text-xs px-5 py-2.5 rounded-xl hover:border-racing-gold/40 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default PaymentPage;
