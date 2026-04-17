import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminStatsCards from "@/components/admin/AdminStatsCards";
import AdminRegistrations from "@/components/admin/AdminRegistrations";
import AdminEvents from "@/components/admin/AdminEvents";
import AdminUsers from "@/components/admin/AdminUsers";
import AdminCourses from "@/components/admin/AdminCourses";
import { CalendarDays, Users, CreditCard, LayoutDashboard, BookOpen } from "lucide-react";

type Tab = "overview" | "transactions" | "events" | "courses" | "users";

const AdminDashboard = () => {
  const [tab, setTab] = useState<Tab>("overview");
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchAll();

    const channel = supabase
      .channel("admin-dashboard-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "events" }, () => fetchAll())
      .on("postgres_changes", { event: "*", schema: "public", table: "courses" }, () => fetchAll())
      .on("postgres_changes", { event: "*", schema: "public", table: "registrations" }, () => fetchAll())
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const [regRes, evRes, usRes, coRes] = await Promise.all([
      supabase.from("registrations").select("*, events(title)").order("created_at", { ascending: false }),
      supabase.from("events").select("*").order("start_date", { ascending: false }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("courses").select("*").order("batch_start_date", { ascending: false }),
    ]);
    setRegistrations(regRes.data || []);
    setEvents(evRes.data || []);
    setUsers(usRes.data || []);
    setCourses(coRes.data || []);
    setLoading(false);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: "transactions", label: "Transactions", icon: <CreditCard className="w-4 h-4" /> },
    { key: "events", label: "Events", icon: <CalendarDays className="w-4 h-4" /> },
    { key: "courses", label: "Courses", icon: <BookOpen className="w-4 h-4" /> },
    { key: "users", label: "Users", icon: <Users className="w-4 h-4" /> },
  ];

  const now = new Date();
  const upcomingCoursesList = courses.filter((c) => !c.is_archived && new Date(c.batch_start_date) > now).slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
            Admin <span className="text-racing-gold">Dashboard</span>
          </h1>
          <p className="text-muted-foreground mb-8">Manage transactions, events, courses and users.</p>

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
                  <AdminStatsCards registrations={registrations} events={events} users={users} courses={courses} />
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-card border border-border rounded-xl p-5">
                      <h3 className="font-heading font-bold text-foreground mb-3">Recent Transactions</h3>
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
                        .filter((e) => !e.is_archived && new Date(e.start_date) > now)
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
                      {events.filter((e) => !e.is_archived && new Date(e.start_date) > now).length === 0 && (
                        <p className="text-sm text-muted-foreground py-4 text-center">No upcoming events.</p>
                      )}
                    </div>
                    <div className="bg-card border border-border rounded-xl p-5 md:col-span-2">
                      <h3 className="font-heading font-bold text-foreground mb-3">Upcoming Courses</h3>
                      {upcomingCoursesList.length === 0 ? (
                        <p className="text-sm text-muted-foreground py-4 text-center">No upcoming courses.</p>
                      ) : (
                        upcomingCoursesList.map((c) => (
                          <div key={c.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{c.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {c.location} • {new Date(c.batch_start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – {new Date(c.batch_end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                              </p>
                            </div>
                            <span className="text-xs text-muted-foreground">{c.spots_left}/{c.total_spots} spots</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}
              {tab === "transactions" && <AdminRegistrations registrations={registrations} onRefresh={fetchAll} />}
              {tab === "events" && <AdminEvents events={events} onRefresh={fetchAll} />}
              {tab === "courses" && <AdminCourses courses={courses} onRefresh={fetchAll} />}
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
