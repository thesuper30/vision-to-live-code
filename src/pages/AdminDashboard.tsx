import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminStatsCards from "@/components/admin/AdminStatsCards";
import AdminRegistrations from "@/components/admin/AdminRegistrations";
import AdminEvents from "@/components/admin/AdminEvents";
import AdminUsers from "@/components/admin/AdminUsers";
import { CalendarDays, Users, FileText, LayoutDashboard } from "lucide-react";

type Tab = "overview" | "registrations" | "events" | "users";

const AdminDashboard = () => {
  const [tab, setTab] = useState<Tab>("overview");
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const [regRes, evRes, usRes] = await Promise.all([
      supabase.from("registrations").select("*, events(title)").order("created_at", { ascending: false }),
      supabase.from("events").select("*").order("start_date", { ascending: false }),
      // Note: admin_read RLS policy allows admins to see all events including archived
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    ]);
    setRegistrations(regRes.data || []);
    setEvents(evRes.data || []);
    setUsers(usRes.data || []);
    setLoading(false);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: "registrations", label: "Registrations", icon: <FileText className="w-4 h-4" /> },
    { key: "events", label: "Events", icon: <CalendarDays className="w-4 h-4" /> },
    { key: "users", label: "Users", icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
            Admin <span className="text-racing-gold">Dashboard</span>
          </h1>
          <p className="text-muted-foreground mb-8">Manage registrations, events and users.</p>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-heading font-semibold transition-colors border-b-2 -mb-px whitespace-nowrap ${
                  tab === t.key
                    ? "border-racing-gold text-racing-gold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {tab === "overview" && (
                <div>
                  <AdminStatsCards registrations={registrations} events={events} users={users} />
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-card border border-border rounded-xl p-5">
                      <h3 className="font-heading font-bold text-foreground mb-3">Recent Registrations</h3>
                      {registrations.slice(0, 5).map((r) => (
                        <div key={r.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                          <div>
                            <p className="text-sm font-semibold text-foreground">{r.full_name}</p>
                            <p className="text-xs text-muted-foreground">{r.events?.title} • {new Date(r.created_at).toLocaleDateString("en-IN")}</p>
                          </div>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${r.payment_status === "paid" ? "bg-green-500/10 text-green-400" : "bg-racing-gold/10 text-racing-gold"}`}>
                            {r.payment_status || "pending"}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-card border border-border rounded-xl p-5">
                      <h3 className="font-heading font-bold text-foreground mb-3">Upcoming Events</h3>
                      {events
                        .filter((e) => new Date(e.start_date) > new Date())
                        .slice(0, 5)
                        .map((e) => (
                          <div key={e.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{e.title}</p>
                              <p className="text-xs text-muted-foreground">{e.location} • {new Date(e.start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">{e.spots_left}/{e.total_spots} spots</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
              {tab === "registrations" && <AdminRegistrations registrations={registrations} onRefresh={fetchAll} />}
              {tab === "events" && <AdminEvents events={events} onRefresh={fetchAll} />}
              {tab === "users" && <AdminUsers />}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
