import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { CalendarDays, Check, Clock, X, Search, Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const statusColors: Record<string, string> = {
  paid: "text-green-400 bg-green-400/10",
  pending: "text-racing-gold bg-racing-gold/10",
  failed: "text-destructive bg-destructive/10",
};

const BookingHistory = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [looked, setLooked] = useState(false);
  const [lookupValue, setLookupValue] = useState("");
  const [lookupType, setLookupType] = useState<"email" | "phone">("email");

  // Auto-load from localStorage or authenticated user
  useEffect(() => {
    if (user) {
      fetchByUser();
    } else {
      const savedEmail = localStorage.getItem("guest_email");
      const savedPhone = localStorage.getItem("guest_phone");
      if (savedEmail) {
        setLookupValue(savedEmail);
        setLookupType("email");
        fetchByField("email", savedEmail);
      } else if (savedPhone) {
        setLookupValue(savedPhone);
        setLookupType("phone");
        fetchByField("phone", savedPhone);
      }
    }
  }, [user]);

  const fetchByUser = async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from("registrations")
      .select("*, events(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    setRegistrations(data || []);
    setLoading(false);
    setLooked(true);
  };

  const fetchByField = async (field: "email" | "phone", value: string) => {
    setLoading(true);
    const { data } = await supabase
      .from("registrations")
      .select("*, events(*)")
      .eq(field, value.trim())
      .order("created_at", { ascending: false });
    setRegistrations(data || []);
    setLoading(false);
    setLooked(true);

    // Save for future visits
    localStorage.setItem(`guest_${field}`, value.trim());
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupValue.trim()) return;
    fetchByField(lookupType, lookupValue);
  };

  const StatusIcon = ({ status }: { status: string }) => {
    if (status === "paid") return <Check className="w-4 h-4" />;
    if (status === "failed") return <X className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  const now = Date.now();
  const eventTime = (reg: any) => {
    const d = reg.events?.start_date || reg.events?.date || reg.events?.event_date;
    return d ? new Date(d).getTime() : null;
  };
  const summary = {
    participated: registrations.length,
    finished: registrations.filter((r) => {
      const t = eventTime(r);
      return t !== null && t < now;
    }).length,
    upcoming: registrations.filter((r) => {
      const t = eventTime(r);
      return t === null || t >= now;
    }).length,
    pendingPayments: registrations.filter((r) => (r.payment_status || "pending") !== "paid").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-36 pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
            My Session <span className="text-racing-gold">History</span>
          </h1>
          <p className="text-muted-foreground text-sm mb-8">
            Track your participation in our racing sessions and events
          </p>

          {looked && registrations.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-6 mb-8">
              <p className="font-heading font-bold text-foreground uppercase text-xs mb-4">Session Summary</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {[
                  { label: "Participated", value: summary.participated, color: "text-racing-gold" },
                  { label: "Finished", value: summary.finished, color: "text-green-400" },
                  { label: "Upcoming", value: summary.upcoming, color: "text-electric-cyan" },
                  { label: "Pending Payments", value: summary.pendingPayments, color: "text-destructive" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className={`font-stat text-3xl ${s.color}`}>{s.value}</p>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* Guest Lookup Form (shown when not logged in) */}
          {!user && (
            <div className="bg-card border border-border rounded-xl p-6 mb-8">
              <p className="text-muted-foreground text-sm mb-4">
                Look up your bookings using the email or phone number you registered with.
              </p>
              <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
                <div className="flex border border-border rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLookupType("email")}
                    className={`flex items-center gap-1.5 px-4 py-3 text-sm font-heading font-semibold transition-colors ${
                      lookupType === "email"
                        ? "bg-racing-gold text-racing-black"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setLookupType("phone")}
                    className={`flex items-center gap-1.5 px-4 py-3 text-sm font-heading font-semibold transition-colors ${
                      lookupType === "phone"
                        ? "bg-racing-gold text-racing-black"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    Phone
                  </button>
                </div>
                <input
                  type={lookupType === "email" ? "email" : "tel"}
                  value={lookupValue}
                  onChange={(e) => setLookupValue(e.target.value)}
                  placeholder={lookupType === "email" ? "Enter your email address" : "Enter your phone number"}
                  className="flex-1 bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold uppercase px-6 py-3 rounded-xl hover:bg-racing-gold/90 transition-colors"
                >
                  <Search className="w-4 h-4" />
                  Find
                </button>
              </form>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : !looked ? (
            <p className="text-muted-foreground text-center py-20">
              Enter your email or phone number above to find your bookings.
            </p>
          ) : registrations.length === 0 ? (
            <p className="text-muted-foreground text-center py-20">No bookings found.</p>
          ) : (
            <div className="space-y-4">
              {registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-heading font-bold text-foreground">
                      {reg.events?.title || "Event"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <CalendarDays className="w-4 h-4" />
                        <span>{new Date(reg.created_at).toLocaleDateString("en-IN")}</span>
                      </div>
                      <span>•</span>
                      <span className="capitalize">{reg.session_type}</span>
                      <span>•</span>
                      <span>₹{reg.total_price?.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold uppercase ${
                      statusColors[reg.payment_status || "pending"]
                    }`}
                  >
                    <StatusIcon status={reg.payment_status || "pending"} />
                    {(reg.payment_status || "pending") === "pending"
                      ? "Transaction Pending"
                      : reg.payment_status}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingHistory;
