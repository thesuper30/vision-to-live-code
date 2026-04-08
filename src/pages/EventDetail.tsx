import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Users, Clock, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!id) return;
    supabase
      .from("events")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data, error }) => {
        if (!error && data) setEvent(data);
        setLoading(false);
      });
  }, [id]);

  // Countdown to event start
  useEffect(() => {
    if (!event) return;
    const target = new Date(event.start_date).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [event]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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

  const displayPrice = event.early_bird_price || event.price || 0;
  const includes = ["Bike rental included", "Full safety gear", "Certificate", "Lunch & refreshments", "Video of your rides", "Post-training support"];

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
                  {event.program || "Event"}
                </p>
                <h1 className="text-white text-3xl sm:text-4xl font-heading font-bold mb-6">
                  {event.title}
                </h1>
                {event.description && (
                  <p className="font-body text-steel-gray text-lg mb-8 leading-relaxed">
                    {event.description}
                  </p>
                )}

                {/* Session Details */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-white/[0.08]">
                    <Calendar className="w-6 h-6 text-electric-cyan" />
                    <div>
                      <div className="font-heading font-bold text-white">{formatDateRange(event.start_date, event.end_date)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-light-gray rounded-xl border border-white/[0.08]">
                    <MapPin className="w-6 h-6 text-electric-cyan" />
                    <div>
                      <div className="font-heading font-bold text-white">{event.location}</div>
                    </div>
                  </div>

                  {event.spots_left != null && (
                    <div className="flex items-center gap-4 p-4 bg-racing-gold/10 rounded-xl border border-racing-gold/30">
                      <Users className="w-6 h-6 text-racing-gold" />
                      <div>
                        <div className="font-heading font-bold text-white">Only {event.spots_left} spots remaining</div>
                        <div className="text-sm text-steel-gray">{(event.total_spots || 0) - event.spots_left} of {event.total_spots || 0} spots already booked</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* What's Included */}
                <div className="mb-8">
                  <p className="font-heading font-bold text-white mb-4">What's included:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {includes.map((item) => (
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
                    {event.early_bird_price && event.price && (
                      <span className="text-sm text-medium-gray line-through">₹{event.price.toLocaleString("en-IN")}</span>
                    )}
                    <div className="font-stat text-3xl sm:text-5xl text-racing-gold">₹{displayPrice.toLocaleString("en-IN")}</div>
                  </div>
                  {event.early_bird_price && (
                    <span className="px-3 py-1 bg-electric-cyan/15 text-electric-cyan text-sm font-semibold rounded-full mb-2">
                      Early Bird Pricing
                    </span>
                  )}
                </div>

                <Link
                  to={`/book-session/${event.id}`}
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