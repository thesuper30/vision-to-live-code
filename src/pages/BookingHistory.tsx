import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { CalendarDays, Check, Clock, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const statusColors: Record<string, string> = {
  paid: "text-green-400 bg-green-400/10",
  pending: "text-racing-gold bg-racing-gold/10",
  failed: "text-destructive bg-destructive/10",
};

const BookingHistory = () => {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const { data } = await supabase
        .from("registrations")
        .select("*, events(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setRegistrations(data || []);
      setLoading(false);
    };
    fetch();
  }, [user]);

  const StatusIcon = ({ status }: { status: string }) => {
    if (status === "paid") return <Check className="w-4 h-4" />;
    if (status === "failed") return <X className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-8">
            Booking <span className="text-racing-gold">History</span>
          </h1>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : registrations.length === 0 ? (
            <p className="text-muted-foreground text-center py-20">No bookings yet.</p>
          ) : (
            <div className="space-y-4">
              {registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="bg-card border border-border rounded-xl p-5 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-heading font-bold text-foreground">
                      {reg.events?.title || "Event"}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <CalendarDays className="w-4 h-4" />
                      <span>{new Date(reg.created_at).toLocaleDateString("en-IN")}</span>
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
                    {reg.payment_status || "pending"}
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
