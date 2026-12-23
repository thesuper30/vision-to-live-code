import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { academyCalendar, madRidesCalendar, upcomingActivities, activityEnquiryLink, type CalendarActivity } from "@/lib/activitiesCalendar";
const CATEGORIES = [
  { key: "all", label: "All Activities" },
  { key: "academy", label: "Academy & BMW Events" },
  { key: "madrides", label: "MADRIDES" },
] as const;
type CategoryKey = (typeof CATEGORIES)[number]["key"];
const getCategory = (title: string) => title.includes("MADRIDES") ? "madrides" : "academy";
const categoryStyle = { academy: "bg-electric-cyan/20 text-electric-cyan border-electric-cyan/40", madrides: "bg-racing-gold/20 text-racing-gold border-racing-gold/40" };
const categoryLabel = { academy: "Academy / BMW", madrides: "MADRIDES" };
const monthKey = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

const dayRange = (start: string, end: string) => {
  const s = new Date(start);
  const e = new Date(end);
  const sameMonth = s.getMonth() === e.getMonth();
  if (s.toDateString() === e.toDateString()) {
    return `${s.getDate()} ${s.toLocaleDateString("en-IN", { month: "short" })}`;
  }
  if (sameMonth) {
    return `${s.getDate()} – ${e.getDate()} ${s.toLocaleDateString("en-IN", { month: "short" })}`;
  }
  return `${s.getDate()} ${s.toLocaleDateString("en-IN", { month: "short" })} – ${e.getDate()} ${e.toLocaleDateString("en-IN", { month: "short" })}`;
};

const BookSession = () => {
  const events = upcomingActivities([...academyCalendar, ...madRidesCalendar]);
  const [bookingIds, setBookingIds] = useState<Record<string, string>>({});
  const loading = false;
  const [filter, setFilter] = useState<CategoryKey>("all");
  const navigate = useNavigate();

  // Preserve booking for real backend events; never use a calendar-only ID in a registration.
  useEffect(() => {
    supabase.from("events").select("id, title, start_date, end_date, location").eq("is_active", true)
      .then(({ data }) => {
        const ids: Record<string, string> = {};
        for (const activity of [...academyCalendar, ...madRidesCalendar]) {
          const row = data?.find(e => e.start_date.slice(0, 10) === activity.start_date && e.end_date.slice(0, 10) === activity.end_date &&
            e.location.toLowerCase() === activity.location.toLowerCase() &&
            e.title.toLowerCase().includes("madrides") === activity.title.toLowerCase().includes("madrides"));
          if (row) ids[activity.id] = row.id;
        }
        setBookingIds(ids);
      });
  }, []);

  const grouped = useMemo(() => {
    const filtered = events.filter(
      (e) => filter === "all" || getCategory(e.title) === filter
    );
    const map = new Map<string, CalendarActivity[]>();
    filtered.forEach((e) => {
      const k = monthKey(e.start_date);
      map.set(k, [...(map.get(k) || []), e]);
    });
    return Array.from(map.entries());
  }, [events, filter]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-pre-heading mb-3">Step 1</p>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-3">
              2026–2027 Activities <span className="text-racing-gold">Calendar</span>
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Pick a date from either calendar to enquire. Book available events or enquire about dates awaiting registration.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setFilter(c.key)}
                className={`px-4 py-2 rounded-full font-heading font-semibold text-xs uppercase tracking-wide border transition-all ${
                  filter === c.key
                    ? "bg-racing-gold text-racing-black border-racing-gold"
                    : "bg-card text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : grouped.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No activities scheduled here yet.</p>
              <p className="text-muted-foreground text-sm mt-2">Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-10">
              {grouped.map(([month, monthEvents]) => (
                <div key={month}>
                  <div className="flex items-center gap-4 mb-4">
                    <h2 className="font-heading font-bold text-lg text-foreground uppercase tracking-wide whitespace-nowrap">
                      {month}
                    </h2>
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs text-muted-foreground">
                      {monthEvents.length} {monthEvents.length === 1 ? "activity" : "activities"}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {monthEvents.map((event) => {
                      const cat = getCategory(event.title);
                      return (
                        <button
                          key={event.id}
                          onClick={() => navigate(bookingIds[event.id] ? `/book-session/${bookingIds[event.id]}` : activityEnquiryLink(event))}
                          className="group w-full text-left bg-card border border-border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-racing-gold/40 transition-all duration-300 hover:-translate-y-0.5"
                        >
                          {/* Date block */}
                          <div className="shrink-0 w-full sm:w-28 rounded-lg bg-racing-gold/10 border border-racing-gold/25 px-3 py-2 text-center">
                            <div className="font-stat text-lg font-extrabold text-racing-gold leading-tight">
                              {dayRange(event.start_date, event.end_date)}
                            </div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                              {new Date(event.start_date).getFullYear()}
                            </div>
                          </div>

                          {/* Details */}
                          <div className="flex-1 min-w-0">
                            <span
                              className={`inline-block mb-2 px-2.5 py-0.5 rounded-full border text-[10px] font-heading font-bold uppercase tracking-wide ${categoryStyle[cat]}`}
                            >
                              {categoryLabel[cat]}
                            </span>
                            <h3 className="font-heading font-bold text-foreground mb-1 truncate">
                              {event.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-electric-cyan" />
                                {event.location}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <CalendarDays className="w-3.5 h-3.5 text-electric-cyan" />
                                {dayRange(event.start_date, event.end_date)}
                              </span>
                            </div>
                          </div>

                          {/* Price + CTA */}
                          <div className="shrink-0 flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                            <div className="text-xs text-electric-cyan">{event.status}</div>
                            <span className="inline-flex items-center gap-1 text-xs font-heading font-bold uppercase text-foreground group-hover:text-racing-gold transition-colors">
                              {bookingIds[event.id] ? "Select" : "Enquire"} <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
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

export default BookSession;
