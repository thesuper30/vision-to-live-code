import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Clock, Users, ChevronLeft, ChevronRight, CalendarPlus } from "lucide-react";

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

const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "Level 1 & 2 Track School",
    program: "Foundation",
    date: "2026-02-24",
    endDate: "2026-02-25",
    location: "MMRT, Chennai",
    spotsLeft: 4,
    totalSpots: 12,
    price: "₹24,999",
    earlyBird: "₹19,999",
  },
  {
    id: "2",
    title: "Level 3 Advanced Racing",
    program: "Advanced",
    date: "2026-03-08",
    endDate: "2026-03-09",
    location: "Kari Motor Speedway",
    spotsLeft: 6,
    totalSpots: 10,
    price: "₹34,999",
    earlyBird: "₹29,999",
  },
  {
    id: "3",
    title: "Superbike School Premium",
    program: "Premium",
    date: "2026-03-15",
    endDate: "2026-03-16",
    location: "BIC, Greater Noida",
    spotsLeft: 3,
    totalSpots: 8,
    price: "₹44,999",
  },
  {
    id: "4",
    title: "Open Track Day",
    program: "Practice",
    date: "2026-03-22",
    location: "MMRT, Chennai",
    spotsLeft: 12,
    totalSpots: 20,
    price: "₹7,999",
  },
  {
    id: "5",
    title: "Level 1 & 2 Track School",
    program: "Foundation",
    date: "2026-04-05",
    endDate: "2026-04-06",
    location: "Kari Motor Speedway",
    spotsLeft: 10,
    totalSpots: 12,
    price: "₹24,999",
    earlyBird: "₹19,999",
  },
];

const pastEvents = [
  { title: "Level 1 & 2 Track School", date: "Jan 20-21, 2026", location: "MMRT", students: 12 },
  { title: "Level 3 Advanced Racing", date: "Jan 13-14, 2026", location: "Kari", students: 10 },
  { title: "Open Track Day", date: "Jan 6, 2026", location: "MMRT", students: 18 },
  { title: "Corporate Training - TechCorp", date: "Dec 15, 2025", location: "BIC", students: 25 },
];

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
};

const formatDateRange = (start: string, end?: string) => {
  const startDate = new Date(start);
  if (end) {
    const endDate = new Date(end);
    return `${startDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString("en-IN", { day: "numeric", year: "numeric" })}`;
  }
  return formatDate(start);
};

const Events = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1)); // February 2026

  const nextMonth = () => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };

  const prevMonth = () => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  // Get days in month for calendar
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);

  // Check if a day has an event
  const getEventsForDay = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return upcomingEvents.filter((e) => e.date === dateStr || e.endDate === dateStr);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-dark">
          <div className="racing-container text-center">
            <span className="text-pre-heading mb-4 block">EVENTS & SCHEDULE</span>
            <h1 className="text-white mb-6">
              UPCOMING <span className="text-electric-cyan">SESSIONS</span>
            </h1>
            <p className="font-body text-xl text-steel-gray max-w-2xl mx-auto">
              Book your spot in our upcoming training sessions. Limited seats available for each batch.
            </p>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Events List */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="font-heading font-bold text-2xl text-racing-black mb-6">
                  Upcoming Sessions
                </h3>

                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white border-[3px] border-racing-black p-6 shadow-[6px_6px_0px_hsl(0,0%,0%,0.1)] hover:shadow-[8px_8px_0px_hsl(195,100%,45%,0.2)] transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2 py-0.5 font-heading text-xs uppercase ${
                              event.program === "Foundation"
                                ? "bg-electric-cyan text-white"
                                : event.program === "Advanced"
                                ? "bg-racing-gold text-racing-black"
                                : event.program === "Premium"
                                ? "bg-racing-black text-white"
                                : "bg-light-gray text-racing-black"
                            }`}
                          >
                            {event.program}
                          </span>
                          {event.spotsLeft <= 5 && (
                            <span className="px-2 py-0.5 bg-error text-white font-heading text-xs uppercase">
                              {event.spotsLeft} spots left!
                            </span>
                          )}
                        </div>
                        <h4 className="font-heading font-bold text-xl text-racing-black mb-2">
                          {event.title}
                        </h4>
                        <div className="flex flex-wrap gap-4 text-sm text-dark-gray">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-electric-cyan" />
                            <span className="font-body">{formatDateRange(event.date, event.endDate)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-electric-cyan" />
                            <span className="font-body">{event.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-electric-cyan" />
                            <span className="font-body">
                              {event.spotsLeft}/{event.totalSpots} available
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                          {event.earlyBird && (
                            <span className="font-body text-sm text-medium-gray line-through block">
                              {event.price}
                            </span>
                          )}
                          <span className="font-stat text-2xl text-racing-gold">
                            {event.earlyBird || event.price}
                          </span>
                        </div>
                        <a href="/contact" className="btn-primary text-sm px-4 py-2">
                          Book Now
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Calendar Widget */}
              <div className="lg:col-span-1">
                <div className="bg-white border-[3px] border-racing-black p-6 shadow-[6px_6px_0px_hsl(0,0%,0%,0.1)] sticky top-24">
                  <div className="flex items-center justify-between mb-6">
                    <button onClick={prevMonth} className="btn-icon w-10 h-10">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h4 className="font-heading font-bold text-lg text-racing-black">
                      {currentMonth.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                    </h4>
                    <button onClick={nextMonth} className="btn-icon w-10 h-10">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                      <div key={day} className="font-heading font-bold text-medium-gray py-2">
                        {day}
                      </div>
                    ))}

                    {/* Empty cells for days before month starts */}
                    {[...Array(firstDay)].map((_, i) => (
                      <div key={`empty-${i}`} className="py-2" />
                    ))}

                    {/* Days of the month */}
                    {[...Array(daysInMonth)].map((_, i) => {
                      const day = i + 1;
                      const events = getEventsForDay(day);
                      const hasEvent = events.length > 0;

                      return (
                        <div
                          key={day}
                          className={`py-2 font-body relative ${
                            hasEvent
                              ? "bg-electric-cyan text-white font-bold cursor-pointer"
                              : "hover:bg-light-gray"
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

                  <div className="mt-6 pt-6 border-t border-light-gray">
                    <div className="flex items-center gap-2 text-sm text-dark-gray mb-3">
                      <span className="w-4 h-4 bg-electric-cyan" />
                      <span className="font-body">Session dates</span>
                    </div>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 font-heading font-semibold text-sm uppercase text-electric-cyan hover:text-racing-gold transition-colors"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      Add to Calendar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Past Events */}
        <section className="section-accent">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">RECENT</span>
              <h2 className="text-racing-black">
                PAST <span className="text-racing-gold">EVENTS</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pastEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-white border-[3px] border-racing-black p-6 opacity-75"
                >
                  <h4 className="font-heading font-bold text-lg text-racing-black mb-2">
                    {event.title}
                  </h4>
                  <div className="space-y-1 text-sm text-medium-gray">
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
