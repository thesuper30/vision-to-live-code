import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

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
    title: "MRF Indian National Racing Challenge 2W 2026 – Round 1",
    program: "Racing Challenge",
    date: "2026-08-14",
    endDate: "2026-08-16",
    location: "Madras International Circuit (MIC), Chennai",
    spotsLeft: 12,
    totalSpots: 12,
    price: "₹0",
  },
  {
    id: "2",
    title: "MADRIDES – Circuit Training / Academy & Track Day",
    program: "Academy Track Day",
    date: "2026-08-22",
    endDate: "2026-08-23",
    location: "CoASTT High Performance Centre, Coimbatore",
    spotsLeft: 10,
    totalSpots: 10,
    price: "₹50,000",
  },
  {
    id: "3",
    title: "MADRIDES – Buddh International Circuit",
    program: "Academy Track Day",
    date: "2026-09-18",
    endDate: "2026-09-19",
    location: "Buddh International Circuit (BIC), Greater Noida",
    spotsLeft: 8,
    totalSpots: 8,
    price: "₹60,000",
  },
  {
    id: "4",
    title: "ONE ON ONE TRAINING at Aruani Grid",
    program: "1-on-1",
    date: "2026-08-27",
    endDate: "2026-08-28",
    location: "Aruani Grid",
    spotsLeft: 5,
    totalSpots: 5,
    price: "₹0",
  },
];

const formatDateRange = (start: string, end?: string) => {
  const startDate = new Date(start);
  const sameMonth = (d1: Date, d2: Date) => d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
  if (end) {
    const endDate = new Date(end);
    if (sameMonth(startDate, endDate)) {
      return `${startDate.getDate()} - ${endDate.getDate()} ${startDate.toLocaleDateString("en-IN", { month: "short" })} ${startDate.getFullYear()}`;
    }
    return `${startDate.getDate()} ${startDate.toLocaleDateString("en-IN", { month: "short" })} - ${endDate.getDate()} ${endDate.toLocaleDateString("en-IN", { month: "short" })} ${startDate.getFullYear()}`;
  }
  return `${startDate.getDate()} ${startDate.toLocaleDateString("en-IN", { month: "short" })} ${startDate.getFullYear()}`;
};

const getProgramColor = (program: string) => {
  switch (program) {
    case "Level 1 & 2": return "bg-electric-cyan text-racing-black";
    case "Level 3 & 4": return "bg-racing-gold text-racing-black";
    case "Superbike": return "bg-red-500 text-white";
    case "1-on-1": return "bg-electric-cyan text-racing-black";
    case "Racing Challenge": return "bg-red-500 text-white";
    case "Academy Track Day": return "bg-racing-gold text-racing-black";
    default: return "bg-dark-gray text-white";
  }
};

const getProgramRoute = (program: string) => {
  switch (program) {
    case "Level 1 & 2": return "/courses/street-riding-foundation";
    case "Level 3 & 4": return "/track-riding-training";
    case "Superbike": return "/courses/superbike-school";
    case "1-on-1": return "/courses/one-on-one-coaching";
    case "Racing Challenge": return "/racing-team";
    case "Academy Track Day": return "/programs";
    default: return "/programs";
  }
};

const EventsListSection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Don't Miss Out
          </p>
          <h2 className="text-white mb-4">
            Upcoming <span className="text-racing-gold">Events</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Book your spot in our next training sessions. Limited seats available.
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto mb-10">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="bg-light-gray rounded-xl p-5 border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-0.5 rounded-full ${getProgramColor(event.program)} font-heading text-xs uppercase font-bold`}>
                      {event.program}
                    </span>
                    {event.spotsLeft <= 5 && (
                      <span className="px-3 py-0.5 rounded-full bg-red-500/20 text-red-400 font-heading text-xs uppercase font-bold">
                        {event.spotsLeft} spots left!
                      </span>
                    )}
                  </div>
                  <h4 className="font-heading font-bold text-lg text-white mb-2">{event.title}</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-steel-gray">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-electric-cyan" />
                      <span>{formatDateRange(event.date, event.endDate)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-electric-cyan" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-electric-cyan" />
                      <span>{event.spotsLeft}/{event.totalSpots} available</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    {event.earlyBird && (
                      <span className="text-sm text-medium-gray line-through block">{event.price}</span>
                    )}
                    <span className="font-stat text-2xl text-racing-gold">{event.earlyBird || event.price}</span>
                  </div>
                  <Link
                    to={getProgramRoute(event.program)}
                    className="inline-flex items-center gap-1.5 bg-racing-gold text-racing-black font-heading font-semibold text-xs uppercase px-5 py-2.5 rounded-lg hover:bg-racing-gold/90 transition-colors"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold text-sm uppercase hover:underline"
          >
            View All Events & Calendar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventsListSection;
