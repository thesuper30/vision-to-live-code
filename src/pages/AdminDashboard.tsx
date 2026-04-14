import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CalendarDays, Users, FileText, ChevronDown, ChevronUp, Eye } from "lucide-react";

type Tab = "registrations" | "events" | "users";

const AdminDashboard = () => {
  const [tab, setTab] = useState<Tab>("registrations");
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setLoading(true);
    if (tab === "registrations") fetchRegistrations();
    else if (tab === "events") fetchEvents();
    else fetchUsers();
  }, [tab]);

  const fetchRegistrations = async () => {
    const { data } = await supabase
      .from("registrations")
      .select("*, events(title)")
      .order("created_at", { ascending: false });
    setRegistrations(data || []);
    setLoading(false);
  };

  const fetchEvents = async () => {
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("start_date", { ascending: false });
    setEvents(data || []);
    setLoading(false);
  };

  const fetchUsers = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    setUsers(data || []);
    setLoading(false);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode; count: number }[] = [
    { key: "registrations", label: "Registrations", icon: <FileText className="w-4 h-4" />, count: registrations.length },
    { key: "events", label: "Events", icon: <CalendarDays className="w-4 h-4" />, count: events.length },
    { key: "users", label: "Users", icon: <Users className="w-4 h-4" />, count: users.length },
  ];

  const statusBadge = (status: string | null) => {
    const colors: Record<string, string> = {
      paid: "bg-green-500/10 text-green-400",
      pending: "bg-racing-gold/10 text-racing-gold",
      failed: "bg-destructive/10 text-destructive",
      approved: "bg-green-500/10 text-green-400",
      rejected: "bg-destructive/10 text-destructive",
    };
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${colors[status || "pending"] || "bg-muted text-muted-foreground"}`}>
        {status || "pending"}
      </span>
    );
  };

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
          <div className="flex gap-2 mb-8 border-b border-border">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-heading font-semibold transition-colors border-b-2 -mb-px ${
                  tab === t.key
                    ? "border-racing-gold text-racing-gold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.icon}
                {t.label}
                {!loading && tab === t.key && (
                  <span className="bg-racing-gold/10 text-racing-gold text-xs px-2 py-0.5 rounded-full">{t.count}</span>
                )}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Registrations Tab */}
              {tab === "registrations" && (
                <div className="space-y-3">
                  {registrations.length === 0 ? (
                    <p className="text-muted-foreground text-center py-12">No registrations yet.</p>
                  ) : (
                    registrations.map((reg) => (
                      <div key={reg.id} className="bg-card border border-border rounded-xl overflow-hidden">
                        <button
                          onClick={() => setExpandedRow(expandedRow === reg.id ? null : reg.id)}
                          className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="font-heading font-bold text-foreground">{reg.full_name}</span>
                              {statusBadge(reg.payment_status)}
                              {statusBadge(reg.approval_status)}
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                              <span>{reg.events?.title || "—"}</span>
                              <span>•</span>
                              <span>{reg.email}</span>
                              <span>•</span>
                              <span>{new Date(reg.created_at).toLocaleDateString("en-IN")}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <span className="font-stat text-foreground">₹{reg.total_price?.toLocaleString("en-IN")}</span>
                            {expandedRow === reg.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </button>
                        {expandedRow === reg.id && (
                          <div className="border-t border-border px-4 py-4 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                            <Detail label="Phone" value={reg.phone} />
                            <Detail label="City" value={reg.city} />
                            <Detail label="DOB" value={reg.dob} />
                            <Detail label="Blood Group" value={reg.blood_group} />
                            <Detail label="Session Type" value={reg.session_type} />
                            <Detail label="Training Level" value={reg.training_level} />
                            <Detail label="T-shirt" value={reg.tshirt_size} />
                            <Detail label="Food" value={reg.food_preference} />
                            <Detail label="GP Group" value={reg.gp_group} />
                            <Detail label="Payment ID" value={reg.payment_id || "—"} />
                            <Detail label="Amount Paid" value={reg.amount_paid ? `₹${reg.amount_paid}` : "—"} />
                            <Detail label="Payment Method" value={reg.payment_method || "—"} />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Events Tab */}
              {tab === "events" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-muted-foreground">
                        <th className="py-3 px-3 font-heading">Title</th>
                        <th className="py-3 px-3 font-heading">Location</th>
                        <th className="py-3 px-3 font-heading">Dates</th>
                        <th className="py-3 px-3 font-heading">Price</th>
                        <th className="py-3 px-3 font-heading">Spots</th>
                        <th className="py-3 px-3 font-heading">Active</th>
                      </tr>
                    </thead>
                    <tbody>
                      {events.map((ev) => (
                        <tr key={ev.id} className="border-b border-border/50 hover:bg-muted/20">
                          <td className="py-3 px-3 font-semibold text-foreground">{ev.title}</td>
                          <td className="py-3 px-3 text-muted-foreground">{ev.location}</td>
                          <td className="py-3 px-3 text-muted-foreground">
                            {new Date(ev.start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – {new Date(ev.end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                          </td>
                          <td className="py-3 px-3 text-foreground">₹{ev.price?.toLocaleString("en-IN")}</td>
                          <td className="py-3 px-3 text-muted-foreground">{ev.spots_left}/{ev.total_spots}</td>
                          <td className="py-3 px-3">{ev.is_active ? <span className="text-green-400">●</span> : <span className="text-destructive">●</span>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Users Tab */}
              {tab === "users" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-muted-foreground">
                        <th className="py-3 px-3 font-heading">Name</th>
                        <th className="py-3 px-3 font-heading">Phone</th>
                        <th className="py-3 px-3 font-heading">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-border/50 hover:bg-muted/20">
                          <td className="py-3 px-3 font-semibold text-foreground">{u.full_name || "—"}</td>
                          <td className="py-3 px-3 text-muted-foreground">{u.phone || "—"}</td>
                          <td className="py-3 px-3 text-muted-foreground">{new Date(u.created_at).toLocaleDateString("en-IN")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

const Detail = ({ label, value }: { label: string; value: string | null }) => (
  <div>
    <span className="text-muted-foreground text-xs">{label}</span>
    <p className="text-foreground font-medium">{value || "—"}</p>
  </div>
);

export default AdminDashboard;
