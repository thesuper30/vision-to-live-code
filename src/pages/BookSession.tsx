import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { CalendarDays, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Event {
  id: string;
  title: string;
  description: string | null;
  location: string;
  start_date: string;
  end_date: string;
  poster_url: string | null;
}

const BookSession = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("is_active", true)
        .order("start_date", { ascending: true });
      setEvents(data || []);
      setLoading(false);
    };
    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-pre-heading mb-3">Step 1</p>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-3">
              Select Your <span className="text-racing-gold">Event</span>
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Choose from our upcoming track events to begin your registration
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No upcoming events at the moment.</p>
              <p className="text-muted-foreground text-sm mt-2">Check back soon!</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <button
                  key={event.id}
                  onClick={() => navigate(`/book-session/${event.id}`)}
                  className="group text-left bg-card border border-border rounded-xl overflow-hidden hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {event.poster_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={event.poster_url}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                      {event.title}
                    </h3>
                    {event.description && (
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                        {event.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays className="w-4 h-4 text-electric-cyan" />
                        <span>
                          {new Date(event.start_date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}{" "}
                          –{" "}
                          {new Date(event.end_date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-electric-cyan" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    {(event as any).price > 0 && (
                      <div className="font-stat text-xl text-racing-gold">
                        ₹{(event as any).price.toLocaleString("en-IN")}
                      </div>
                    )}
                  </div>
                </button>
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
