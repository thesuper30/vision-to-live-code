import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Clock, Users, ChevronLeft, ChevronRight, CalendarPlus, Check, ArrowRight } from "lucide-react";

// Gallery images
import eventImg1 from "@/assets/events/event-1.jpg";
import eventImg2 from "@/assets/events/event-2.jpg";
import eventImg3 from "@/assets/events/event-3.jpg";
import eventImg4 from "@/assets/events/event-4.jpg";
import eventImg5 from "@/assets/events/event-5.jpg";

type Event = {
  id: string;
  title: string;
  program: string;
  date: string;
  endDate?: string;
  location: string;
  spotsLeft: number;
  totalSpots: number;
  price: string;
  earlyBird?: string;
};

const level1Events: Event[] = [
  {
    id: "1",
    title: "Level 1 Foundation Track School",
    program: "Level 1",
    date: "2026-02-24",
    endDate: "2026-02-25",
    location: "MMRT, Chennai",
    spotsLeft: 4,
    totalSpots: 12,
    price: "₹12,000",
    earlyBird: "₹9,999",
  },
];

const level2Events: Event[] = [
  {
    id: "2",
    title: "Level 2 Foundation Track School",
    program: "Level 2",
    date: "2026-03-08",
    endDate: "2026-03-09",
    location: "Kari Motor Speedway",
    spotsLeft: 6,
    totalSpots: 10,
    price: "₹14,000",
    earlyBird: "₹11,999",
  },
];

const level3Events: Event[] = [
  {
    id: "6",
    title: "Level 3 Advanced Track School",
    program: "Level 3",
    date: "2026-03-28",
    endDate: "2026-03-29",
    location: "MMRT, Chennai",
    spotsLeft: 5,
    totalSpots: 8,
    price: "₹18,000",
    earlyBird: "₹14,999",
  },
];

const superbikeEvents: Event[] = [
  {
    id: "3",
    title: "Superbike School Premium",
    program: "Superbike",
    date: "2026-03-15",
    endDate: "2026-03-16",
    location: "BIC, Greater Noida",
    spotsLeft: 3,
    totalSpots: 8,
    price: "₹44,999",
  },
];

const oneOnOneEvents: Event[] = [
  {
    id: "4",
    title: "One-on-One Personal Coaching",
    program: "1-on-1",
    date: "2026-03-22",
    location: "MMRT, Chennai",
    spotsLeft: 2,
    totalSpots: 4,
    price: "₹25,000",
    earlyBird: "₹19,999",
  },
];

const allEvents = [...level1Events, ...level2Events, ...level3Events, ...superbikeEvents, ...oneOnOneEvents];

const pastEvents = [
  { title: "Level 1 Foundation", date: "Jan 20-21, 2026", location: "MMRT", students: 12 },
  { title: "Level 2 Foundation", date: "Jan 13-14, 2026", location: "Kari", students: 10 },
  { title: "Level 3 Advanced", date: "Jan 8-9, 2026", location: "MMRT", students: 6 },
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
  { src: eventImg2, alt: "Racing on track" },
  { src: eventImg3, alt: "Rider cornering" },
  { src: eventImg4, alt: "Riders on grid" },
  { src: eventImg5, alt: "Superbike gathering" },
];

const formatDateRange = (start: string, end?: string) => {
  const startDate = new Date(start);
  if (end) {
    const endDate = new Date(end);
    return `${startDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString("en-IN", { day: "numeric", year: "numeric" })}`;
  }
  return startDate.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
};

const getProgramColor = (program: string) => {
  switch (program) {
    case "Level 1": return "bg-electric-cyan text-racing-black";
    case "Level 2": return "bg-racing-gold text-racing-black";
    case "Level 3": return "bg-purple-500 text-white";
    case "Superbike": return "bg-red-500 text-white";
    case "1-on-1": return "bg-green-500 text-white";
    case "Premium": return "bg-purple-500 text-white";
    default: return "bg-dark-gray text-white";
  }
};

const EventCard = ({ event }: { event: Event }) => (
  <div className="bg-white rounded-2xl p-6 shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-1 border border-steel-gray/10">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full ${getProgramColor(event.program)} font-heading text-xs uppercase shadow-sm`}>
            {event.program}
          </span>
          {event.spotsLeft <= 5 && (
            <span className="px-3 py-1 rounded-full bg-error/10 text-error font-heading text-xs uppercase">
              {event.spotsLeft} spots left!
            </span>
          )}
        </div>
        <h4 className="font-heading font-bold text-xl text-racing-black mb-3">{event.title}</h4>
        <div className="flex flex-wrap gap-4 text-sm text-medium-gray">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-electric-cyan" />
            <span className="font-body">{formatDateRange(event.date, event.endDate)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-electric-cyan" />
            <span className="font-body">{event.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-electric-cyan" />
            <span className="font-body">{event.spotsLeft}/{event.totalSpots} available</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end gap-3">
        <div className="text-right">
          {event.earlyBird && (
            <span className="font-body text-sm text-medium-gray line-through block">{event.price}</span>
          )}
          <span className="font-stat text-2xl text-gradient-gold">{event.earlyBird || event.price}</span>
        </div>
        <Link to="/contact" className="btn-primary text-sm px-5 py-2.5">Book Now</Link>
      </div>
    </div>
  </div>
);

const Events = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1));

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
    return allEvents.filter((e) => e.date === dateStr || e.endDate === dateStr);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section id="upcoming" className="py-24 bg-white relative overflow-hidden">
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

        {/* Level 1 Events */}
        <section className="py-16 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="mb-6">
                  <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-2">Beginner Friendly</p>
                  <h3 className="font-heading font-bold text-2xl text-racing-black">Level 1 Foundation Sessions</h3>
                </div>
                {level1Events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>

              {/* Calendar Widget */}
              <div id="calendar" className="lg:col-span-1 lg:row-span-2">
                <div className="bg-dark-gray rounded-2xl p-6 shadow-premium sticky top-24 border border-steel-gray/10">
                  <div className="flex items-center justify-between mb-6">
                    <button onClick={prevMonth} className="btn-icon w-10 h-10">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                   <h4 className="font-heading font-bold text-lg text-white">
                      {currentMonth.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                    </h4>
                    <button onClick={nextMonth} className="btn-icon w-10 h-10">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                      <div key={`${day}-${i}`} className="font-heading font-bold text-medium-gray py-2">{day}</div>
                    ))}
                    {[...Array(firstDay)].map((_, i) => (
                      <div key={`empty-${i}`} className="py-2" />
                    ))}
                    {[...Array(daysInMonth)].map((_, i) => {
                      const day = i + 1;
                      const events = getEventsForDay(day);
                      const hasEvent = events.length > 0;
                      return (
                        <div
                          key={day}
                          className={`py-2 font-body relative rounded-lg transition-all ${
                            hasEvent
                              ? "bg-electric-cyan text-[#F5F5F5] font-bold cursor-pointer"
                              : "text-[#F5F5F5] hover:bg-light-gray"
                          }`}
                          title={hasEvent ? events[0].title : undefined}
                        >
                          {day}
                          {hasEvent && (
                            <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-racing-gold rounded-full" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-sm text-steel-gray mb-4">
                      <span className="w-4 h-4 rounded bg-electric-cyan" />
                      <span className="font-body">Session dates</span>
                    </div>
                    <a href="#" className="inline-flex items-center gap-2 font-heading font-semibold text-sm uppercase text-electric-cyan hover:text-racing-gold transition-colors">
                      <CalendarPlus className="w-4 h-4" />
                      Add to Calendar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Level 2 Events */}
        <section className="py-16 bg-white">
          <div className="racing-container">
            <div className="text-center mb-10">
              <p className="text-sm uppercase tracking-widest text-racing-gold font-semibold mb-4">
                Advanced Training
              </p>
              <h2 className="text-racing-black mb-4">
                LEVEL 2 <span className="text-racing-gold">FOUNDATION</span>
              </h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                Take your skills to the next level. Requires Level 1 certification.
              </p>
            </div>
            <div className="lg:max-w-[66%] mx-auto space-y-6">
              {level2Events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* Level 3 Events */}
        <section className="py-16 bg-gradient-to-b from-light-gray/30 to-background">
          <div className="racing-container">
            <div className="text-center mb-10">
              <p className="text-sm uppercase tracking-widest text-purple-500 font-semibold mb-4">
                Expert Level
              </p>
              <h2 className="text-racing-black mb-4">
                LEVEL 3 <span className="text-purple-500">ADVANCED</span>
              </h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                Master advanced racing techniques. Requires Level 2 certification.
              </p>
            </div>
            <div className="lg:max-w-[66%] mx-auto space-y-6">
              {level3Events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* Superbike School */}
        <section className="py-16 bg-white">
          <div className="racing-container">
            <div className="text-center mb-10">
              <p className="text-sm uppercase tracking-widest text-red-500 font-semibold mb-4">
                Premium Experience
              </p>
              <h2 className="text-racing-black mb-4">
                SUPERBIKE <span className="text-red-500">SCHOOL</span>
              </h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                Experience the thrill of riding premium superbikes on a professional track.
              </p>
            </div>
            <div className="lg:max-w-[66%] mx-auto space-y-6">
              {superbikeEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* One-on-One Coaching */}
        <section className="py-16 bg-gradient-to-b from-light-gray/30 to-background">
          <div className="racing-container">
            <div className="text-center mb-10">
              <p className="text-sm uppercase tracking-widest text-green-500 font-semibold mb-4">
                Personalized Training
              </p>
              <h2 className="text-racing-black mb-4">
                ONE-ON-ONE <span className="text-green-500">COACHING</span>
              </h2>
              <p className="font-body text-medium-gray max-w-xl mx-auto">
                Get dedicated personal attention from our expert coaches for accelerated improvement.
              </p>
            </div>
            <div className="lg:max-w-[66%] mx-auto space-y-6">
              {oneOnOneEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* Events Gallery */}
        <section className="py-24 bg-racing-black">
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
        <section id="corporate" className="py-24 bg-dark-gray">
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
        <section id="past" className="py-24 bg-gradient-to-b from-light-gray/30 to-background">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">RECENT</span>
              <h2 className="text-racing-black">
                PAST <span className="text-gradient-gold">EVENTS</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pastEvents.map((event, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-steel-gray/10 opacity-80">
                  <h4 className="font-heading font-bold text-lg text-racing-black mb-3">{event.title}</h4>
                  <div className="space-y-2 text-sm text-medium-gray">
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
