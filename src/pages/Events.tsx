import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Clock, Users, ChevronLeft, ChevronRight, CalendarPlus, Check, ArrowRight } from "lucide-react";

// Gallery images
import eventImg1 from "@/assets/events/event-1.jpg";
import eventImg6 from "@/assets/events/event-6.jpg";
import eventImg7 from "@/assets/events/event-7.jpg";
import eventImg9 from "@/assets/events/event-9.jpg";
import eventImg10 from "@/assets/events/event-10.jpg";
import eventImg11 from "@/assets/events/event-11.jpg";

type DBEvent = {
  id: string;
  title: string;
  description: string | null;
  location: string;
  start_date: string;
  end_date: string;
  poster_url: string | null;
  price: number;
  early_bird_price: number | null;
  program: string;
  spots_left: number;
  total_spots: number;
};

const pastEvents = [
  { title: "Level 1 & 2 Foundation", date: "Jan 20-21, 2026", location: "Bengaluru", students: 12 },
  { title: "Level 1 & 2 Foundation", date: "Jan 13-14, 2026", location: "Kari", students: 10 },
  { title: "Level 3 & 4 Advanced", date: "Jan 8-9, 2026", location: "Bengaluru", students: 6 },
  { title: "Open Track Day", date: "Jan 6, 2026", location: "MMRT", students: 18 },
  { title: "Corporate Training - TechCorp", date: "Dec 15, 2025", location: "BIC", students: 25 },
];

const corporatePackages = [
  { name: "Bronze", price: "₹25,000", pax: "15 Pax", duration: "Half-day", features: ["Training bikes", "Basic coaching", "Certificates"] },
  { name: "Silver", price: "₹45,000", pax: "25 Pax", duration: "Full-day", features: ["Full coaching", "Meals included", "Team Awards"], popular: true },
  { name: "Gold", price: "₹75,000", pax: "40 Pax", duration: "Full-day Premium", features: ["Photo/Video package", "Merchandise", "Awards ceremony"] },
  { name: "Platinum", price: "Custom", pax: "40+ Pax", duration: "Multi-day", features: ["Exclusive booking", "Awards Gala", "Full customization"] },
];

const galleryImages = [
  { src: eventImg1, alt: "Track training session" },
  { src: eventImg9, alt: "KTM rider on track" },
  { src: eventImg10, alt: "KTM RC390 rider in action" },
  { src: eventImg11, alt: "KTM RC390 cornering" },
  { src: eventImg6, alt: "Riders on starting grid" },
  { src: eventImg7, alt: "Superbike group at track" },
];

const formatDateRange = (start: string, end?: string) => {
  const startDate = new Date(start);
  if (end) {
    const endDate = new Date(end);
    return `${startDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString("en-IN", { day: "numeric", year: "numeric" })}`;
  }
  return startDate.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
};

const getProgramBadgeColor = (program: string) => {
  switch (program) {
    case "Level 1 & 2": return "bg-racing-gold text-racing-black";
    case "Level 3 & 4": return "bg-racing-gold text-racing-black";
    case "Superbike": return "bg-red-500 text-white";
    case "1-on-1": return "bg-electric-cyan text-racing-black";
    case "Premium": return "bg-purple-500 text-white";
    default: return "bg-racing-gold text-racing-black";
  }
};

const EventCard = ({ event }: { event: DBEvent }) => {
  const displayPrice = event.early_bird_price || event.price;
  const hasLowSpots = event.spots_left <= 5;

  return (
    <div className="group bg-light-gray rounded-xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative">
      <div className={`${getProgramBadgeColor(event.program)} text-center py-1.5 text-xs font-heading font-bold uppercase tracking-wide`}>
        {event.program || "EVENT"}
      </div>
      <div className="relative h-48 overflow-hidden bg-racing-black">
        {event.poster_url ? (
          <img src={event.poster_url} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-racing-black to-dark-gray flex items-center justify-center">
            <Calendar className="w-12 h-12 text-racing-gold/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-racing-black/70 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          {hasLowSpots && (
            <span className="inline-block px-2 py-0.5 rounded-full bg-red-500/90 text-white font-heading font-bold text-[10px] uppercase mb-1.5">
              {event.spots_left} spots left!
            </span>
          )}
          <h3 className="font-heading font-bold text-lg text-white leading-tight">{event.title}</h3>
        </div>
      </div>
      <div className="p-4">
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-xs text-steel-gray">
            <Calendar className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
            <span>{formatDateRange(event.start_date, event.end_date)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-steel-gray">
            <MapPin className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-steel-gray">
            <Users className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
            <span>{event.spots_left}/{event.total_spots} available</span>
          </div>
        </div>
        <div className="pt-4 border-t border-white/[0.08]">
          <div className="flex items-center justify-between">
            <div>
              {event.early_bird_price && (
                <span className="text-xs text-medium-gray line-through block">
                  ₹{event.price.toLocaleString("en-IN")}
                </span>
              )}
              <span className="font-stat text-2xl text-racing-gold">₹{displayPrice.toLocaleString("en-IN")}</span>
            </div>
            <Link
              to={`/book-session/${event.id}`}
              className="inline-flex items-center gap-1.5 bg-racing-gold text-racing-black font-heading font-semibold text-xs uppercase px-4 py-2.5 rounded-lg hover:bg-racing-gold/90 transition-colors"
            >
              Book Now
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const Events = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1));
  const [dbEvents, setDbEvents] = useState<DBEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const { hash } = useLocation();

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("is_active", true)
        .order("start_date", { ascending: true });
      setDbEvents((data as any as DBEvent[]) || []);
      setLoadingEvents(false);
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const nextMonth = () => setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1));
  const prevMonth = () => setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1));

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);

  const getEventsForDay = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return dbEvents.filter((e) => e.start_date === dateStr || e.end_date === dateStr);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
          <div className="racing-container relative z-10 text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Events & Schedule
            </p>
            <h1 className="text-racing-black mb-6">
              RACING <span className="text-electric-cyan">EVENTS</span>
            </h1>
            <p className="font-body text-xl text-medium-gray max-w-2xl mx-auto leading-relaxed">
              Book your spot in our upcoming training sessions. Limited seats available for each batch.
            </p>
          </div>
        </section>


        {/* All Events */}
        <section id="upcoming" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
                Upcoming Sessions
              </p>
              <h2 className="text-white mb-4">
                Book Your <span className="text-racing-gold">Track Day</span>
              </h2>
              <p className="font-body text-steel-gray max-w-xl mx-auto">
                Limited seats available for each batch – secure your spot now
              </p>
            </div>
            {loadingEvents ? (
              <div className="flex justify-center py-12">
                <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : dbEvents.length === 0 ? (
              <p className="text-center text-steel-gray py-12">No upcoming events at the moment.</p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {dbEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Events Gallery */}
        <section className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block text-electric-cyan">Gallery</span>
              <h2 className="text-white">
                FROM THE <span className="text-racing-gold">TRACK</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {galleryImages.map((img, index) => (
                <div key={index} className="relative group rounded-xl overflow-hidden aspect-[3/4]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-racing-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Events */}
        <section id="corporate" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 font-heading font-bold text-xs uppercase tracking-wide mb-4">
                Corporate Programs
              </span>
              <h2 className="text-white mb-4">
                Corporate Team Building: <span className="text-racing-gold">Accelerate Team Performance</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {corporatePackages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`bg-light-gray rounded-2xl p-6 border transition-all hover:-translate-y-1 ${
                    pkg.popular ? "border-racing-gold/30 ring-1 ring-racing-gold/20" : "border-white/[0.08] hover:border-racing-gold/30"
                  }`}
                >
                  {pkg.popular && (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-[10px] uppercase mb-3">
                      Most Popular
                    </span>
                  )}
                  <h4 className="font-heading font-bold text-white text-xl mb-1">{pkg.name}</h4>
                  <div className="font-stat text-2xl text-racing-gold mb-1">{pkg.price}</div>
                  <p className="text-steel-gray text-xs mb-1">{pkg.pax} • {pkg.duration}</p>
                  <ul className="space-y-2 mt-4 mb-6">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-steel-gray">
                        <Check className="w-3.5 h-3.5 text-racing-gold flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn-secondary text-xs w-full py-2.5">
                    {pkg.price === "Custom" ? "Request Quote" : "Contact Us"}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Past Events */}
        <section id="past" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              
              <h2 className="text-white">
                PAST <span className="text-racing-gold">EVENTS</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pastEvents.map((event, index) => (
                <div key={index} className="bg-dark-gray rounded-2xl p-6 shadow-sm border border-steel-gray/10">
                  <h4 className="font-heading font-bold text-lg text-white mb-3">{event.title}</h4>
                  <div className="space-y-2 text-sm text-steel-gray">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="font-body">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-body">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span className="font-body">{event.students} students</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Events;
