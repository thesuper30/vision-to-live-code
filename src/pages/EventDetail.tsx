import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Users, Clock, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

type EventData = {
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
  time: string;
  description: string;
  includes: string[];
};

const eventsData: Record<string, EventData> = {
  "1": {
    id: "1",
    title: "Level 1 & 2 Foundation Track School",
    program: "Level 1 & 2",
    date: "2026-02-24",
    endDate: "2026-02-25",
    location: "Bengaluru Track",
    spotsLeft: 4,
    totalSpots: 12,
    price: "₹12,000",
    earlyBird: "₹9,999",
    time: "8:00 AM - 5:00 PM",
    description: "Master essential track basics through to advanced fundamentals. This 2-day program covers body positioning, braking techniques, racing lines, and race craft introduction. Perfect for beginners and intermediate riders.",
    includes: ["Bike rental included", "Full safety gear", "FMSCI Level 1 & 2 certificate", "Lunch & refreshments", "Video of your rides", "Post-training support"],
  },
  "2": {
    id: "2",
    title: "Level 1 & 2 Foundation Track School",
    program: "Level 1 & 2",
    date: "2026-03-08",
    endDate: "2026-03-09",
    location: "Kari Motor Speedway",
    spotsLeft: 6,
    totalSpots: 10,
    price: "₹14,000",
    earlyBird: "₹11,999",
    time: "8:00 AM - 5:00 PM",
    description: "Master essential track basics at the iconic Kari Motor Speedway. This 2-day program covers body positioning, braking techniques, racing lines, and race craft introduction.",
    includes: ["Bike rental included", "Full safety gear", "FMSCI Level 1 & 2 certificate", "Lunch & refreshments", "Video analysis session", "Post-training support"],
  },
  "3": {
    id: "3",
    title: "Superbike School Premium",
    program: "Superbike",
    date: "2026-03-15",
    endDate: "2026-03-16",
    location: "BIC, Greater Noida",
    spotsLeft: 3,
    totalSpots: 8,
    price: "₹44,999",
    time: "8:00 AM - 6:00 PM",
    description: "Premium superbike track experience at the Buddh International Circuit. Bring your own superbike or ride one of ours. Expert coaching on high-performance riding techniques.",
    includes: ["Track-spec bike available", "Premium safety gear", "Professional data analysis", "Gourmet lunch & refreshments", "GoPro footage", "1-on-1 debrief session"],
  },
  "4": {
    id: "4",
    title: "One-on-One Personal Coaching",
    program: "1-on-1",
    date: "2026-03-22",
    location: "MMRT, Chennai",
    spotsLeft: 2,
    totalSpots: 4,
    price: "₹25,000",
    earlyBird: "₹19,999",
    time: "9:00 AM - 4:00 PM",
    description: "Personalized coaching tailored to your skill level and goals. Work one-on-one with a national champion coach to accelerate your riding development.",
    includes: ["Dedicated coach", "Bike included", "Custom training plan", "Video analysis", "Data logging review", "Follow-up session plan"],
  },
  "6": {
    id: "6",
    title: "Level 3 & 4 Advanced Track School",
    program: "Level 3 & 4",
    date: "2026-03-28",
    endDate: "2026-03-29",
    location: "Bengaluru Track",
    spotsLeft: 5,
    totalSpots: 8,
    price: "₹18,000",
    earlyBird: "₹14,999",
    time: "8:00 AM - 5:00 PM",
    description: "Advanced race craft, overtaking strategies, race starts, and championship-level techniques. For riders who have completed Level 1 & 2 and want to compete at a national level.",
    includes: ["Race-spec bike provided", "Professional data analysis", "FMSCI Level 3 & 4 certification", "Race simulation sessions", "Advanced telemetry", "Competition strategy coaching"],
  },
};

const formatDateRange = (start: string, end?: string) => {
  const startDate = new Date(start);
  if (end) {
    const endDate = new Date(end);
    return `${startDate.toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric" })} - ${endDate.toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}`;
  }
  return startDate.toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
};

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const event = id ? eventsData[id] : null;

  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 5, minutes: 23, seconds: 45 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { days = 0; hours = 0; minutes = 0; seconds = 0; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="racing-container py-24 text-center">
            <h1 className="text-white mb-4">Event Not Found</h1>
            <Link to="/events" className="text-electric-cyan hover:underline">← Back to Events</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Back Link */}
        <div className="bg-dark-gray border-b border-white/[0.08]">
          <div className="racing-container py-4">
            <Link to="/events" className="inline-flex items-center gap-2 text-steel-gray hover:text-electric-cyan transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              Back to Events
            </Link>
          </div>
        </div>

        {/* Event Details */}
        <section className="py-12 sm:py-16 lg:py-24 bg-dark-gray border-y border-white/[0.08]">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              {/* Left Content */}
              <div>
                <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
                  {event.program} Program
                </p>
                <h1 className="text-white text-3xl sm:text-4xl font-heading font-bold mb-6">
                  {event.title}
                </h1>
                <p className="font-body text-steel-gray text-lg mb-8 leading-relaxed">
                  {event.description}
                </p>

                {/* Session Details */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-white/[0.08]">
                    <Calendar className="w-6 h-6 text-electric-cyan" />
                    <div>
                      <div className="font-heading font-bold text-white">{formatDateRange(event.date, event.endDate)}</div>
                      <div className="text-sm text-steel-gray">{event.time}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-white/[0.08]">
                    <MapPin className="w-6 h-6 text-electric-cyan" />
                    <div>
                      <div className="font-heading font-bold text-white">{event.location}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-racing-gold/10 rounded-xl border border-racing-gold/30">
                    <Users className="w-6 h-6 text-racing-gold" />
                    <div>
                      <div className="font-heading font-bold text-white">Only {event.spotsLeft} spots remaining</div>
                      <div className="text-sm text-steel-gray">{event.totalSpots - event.spotsLeft} of {event.totalSpots} spots already booked</div>
                    </div>
                  </div>
                </div>

                {/* What's Included */}
                <div className="mb-8">
                  <p className="font-heading font-bold text-white mb-4">What's included:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {event.includes.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-steel-gray">
                        <CheckCircle2 className="w-4 h-4 text-racing-gold flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-end gap-4 mb-8">
                  <div>
                    {event.earlyBird && (
                      <span className="text-sm text-medium-gray line-through">{event.price}</span>
                    )}
                    <div className="font-stat text-3xl sm:text-5xl text-racing-gold">{event.earlyBird || event.price}</div>
                  </div>
                  {event.earlyBird && (
                    <span className="px-3 py-1 bg-electric-cyan/15 text-electric-cyan text-sm font-semibold rounded-full mb-2">
                      Early Bird Pricing
                    </span>
                  )}
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-base sm:text-lg uppercase tracking-wide px-6 sm:px-10 py-4 sm:py-5 rounded-xl hover:bg-racing-gold/90 transition-colors w-full sm:w-auto justify-center"
                >
                  Reserve Your Spot Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Right - Countdown */}
              <div>
                <div className="bg-light-gray rounded-2xl p-10 text-center border border-white/[0.08]">
                  <p className="text-sm uppercase tracking-widest text-steel-gray font-medium mb-6">
                    Registration closes in
                  </p>
                  
                  <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-8">
                    {[
                      { value: timeLeft.days, label: "Days" },
                      { value: timeLeft.hours, label: "Hours" },
                      { value: timeLeft.minutes, label: "Mins" },
                      { value: timeLeft.seconds, label: "Secs" },
                    ].map((unit) => (
                      <div key={unit.label} className="bg-dark-gray rounded-xl p-3 sm:p-6 border border-white/[0.08]">
                        <div className="font-stat text-2xl sm:text-4xl md:text-5xl text-racing-gold">
                          {String(unit.value).padStart(2, "0")}
                        </div>
                        <div className="text-xs text-steel-gray uppercase tracking-wide mt-2">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-sm text-steel-gray">
                    Don't miss out – spots fill up fast!
                  </p>
                </div>

                {/* Guarantee */}
                <div className="mt-6 p-6 bg-light-gray rounded-xl border border-white/[0.08] text-center">
                  <p className="font-heading font-bold text-white mb-2">
                    100% Money-Back Guarantee
                  </p>
                  <p className="text-sm text-steel-gray">
                    Not satisfied? Get a full refund within 24 hours of the first day. No questions asked.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EventDetail;
