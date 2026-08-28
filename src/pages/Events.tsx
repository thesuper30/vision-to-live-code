import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import { Calendar, MapPin, Users, Check, ArrowRight, ChevronLeft, ChevronRight, Zap } from "lucide-react";

import eventsBannerImg from "@/assets/track-hero.jpg";
import eventImg1 from "@/assets/events/event-1.jpg";
import eventImg6 from "@/assets/events/event-6.jpg";
import eventImg7 from "@/assets/events/event-7.jpg";
import eventImg9 from "@/assets/events/event-9.jpg";
import eventImg10 from "@/assets/events/event-10.jpg";
import eventImg11 from "@/assets/events/event-11.jpg";

import eventPreview1 from "@/assets/events/event-preview-1.jpg";
import eventPreview2 from "@/assets/events/event-preview-2.jpg";
import eventPreview3 from "@/assets/events/event-preview-3.jpg";
import eventPreview4 from "@/assets/events/event-preview-4.jpg";
import eventPreview5 from "@/assets/events/event-preview-5.jpg";

const eventPreviewImages = [eventPreview1, eventPreview2, eventPreview3, eventPreview4, eventPreview5];
const carouselImages = [eventImg1, eventImg6, eventImg7, eventImg9, eventImg10, eventImg11];

const PastEventsCarousel = () => {
  const [current, setCurrent] = useState(0);
  const total = carouselImages.length;
  const next = useCallback(() => setCurrent((p) => (p + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + total) % total), [total]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
      {carouselImages.map((img, i) => (
        <img key={i} src={img} alt={`Past event ${i + 1}`} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-racing-black/40 to-transparent" />
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-racing-black/50 flex items-center justify-center hover:bg-racing-black/80 transition-colors">
        <ChevronLeft className="w-4 h-4 text-white" />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-racing-black/50 flex items-center justify-center hover:bg-racing-black/80 transition-colors">
        <ChevronRight className="w-4 h-4 text-white" />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {carouselImages.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-racing-gold w-5" : "bg-white/40"}`} />
        ))}
      </div>
    </div>
  );
};

type DBEvent = {
  id: string; title: string; description: string | null; location: string;
  start_date: string; end_date: string; poster_url: string | null;
  price: number; early_bird_price: number | null; program: string;
  spots_left: number; total_spots: number;
};

const dummyEvents: DBEvent[] = [
  { id: "d1", title: "MRF Indian National Racing Challenge 2W 2026 – Round 1", description: "Round 1 of the MRF Indian National Racing Challenge 2W 2026.", location: "Madras International Circuit (MIC), Chennai", start_date: "2026-08-14", end_date: "2026-08-16", poster_url: null, price: 0, early_bird_price: null, program: "Racing Challenge", spots_left: 12, total_spots: 12 },
  { id: "d2", title: "MADRIDES – Circuit Training / Academy & Track Day", description: "Circuit training, academy sessions and track day at CoASTT High Performance Centre.", location: "CoASTT High Performance Centre, Coimbatore", start_date: "2026-08-22", end_date: "2026-08-23", poster_url: null, price: 50000, early_bird_price: null, program: "Academy Track Day", spots_left: 10, total_spots: 10 },
  { id: "d3", title: "ONE ON ONE TRAINING at Aruani Grid", description: "Personalised one-on-one training session at Aruani Grid.", location: "Aruani Grid", start_date: "2026-08-27", end_date: "2026-08-28", poster_url: null, price: 0, early_bird_price: null, program: "1-on-1", spots_left: 5, total_spots: 5 },
  { id: "d4", title: "MRF Indian National Racing Challenge 2W 2026 – Round 2", description: "Round 2 of the MRF Indian National Racing Challenge 2W 2026.", location: "Madras International Circuit (MIC), Chennai", start_date: "2026-09-04", end_date: "2026-09-06", poster_url: null, price: 0, early_bird_price: null, program: "Racing Challenge", spots_left: 12, total_spots: 12 },
  { id: "d5", title: "MADRIDES – Buddh International Circuit", description: "Circuit training, academy sessions and track day at Buddh International Circuit.", location: "Buddh International Circuit (BIC), Greater Noida", start_date: "2026-09-18", end_date: "2026-09-19", poster_url: null, price: 60000, early_bird_price: null, program: "Academy Track Day", spots_left: 8, total_spots: 8 },
  { id: "d6", title: "ONE ON ONE TRAINING at Aruani Grid", description: "Personalised one-on-one training session at Aruani Grid.", location: "Aruani Grid", start_date: "2026-09-24", end_date: "2026-09-25", poster_url: null, price: 0, early_bird_price: null, program: "1-on-1", spots_left: 5, total_spots: 5 },
  { id: "d7", title: "MRF Indian National Racing Challenge 2W 2026 – Round 3", description: "Round 3 of the MRF Indian National Racing Challenge 2W 2026.", location: "Madras International Circuit (MIC), Chennai or Kari Motor Speedway, Coimbatore", start_date: "2026-10-02", end_date: "2026-10-04", poster_url: null, price: 0, early_bird_price: null, program: "Racing Challenge", spots_left: 12, total_spots: 12 },
  { id: "d8", title: "ONE ON ONE TRAINING at Aruani Grid", description: "Personalised one-on-one training session at Aruani Grid.", location: "Aruani Grid", start_date: "2026-10-14", end_date: "2026-10-16", poster_url: null, price: 0, early_bird_price: null, program: "1-on-1", spots_left: 5, total_spots: 5 },
  { id: "d9", title: "MADRIDES – Circuit Training / Academy & Track Day", description: "Circuit training, academy sessions and track day at CoASTT High Performance Centre.", location: "CoASTT High Performance Centre, Coimbatore", start_date: "2026-10-24", end_date: "2026-10-25", poster_url: null, price: 50000, early_bird_price: null, program: "Academy Track Day", spots_left: 10, total_spots: 10 },
  { id: "d10", title: "MADRIDES – Circuit Training / Academy & Track Day", description: "End of year circuit training, academy sessions and track day at CoASTT High Performance Centre.", location: "CoASTT High Performance Centre, Coimbatore", start_date: "2026-12-26", end_date: "2026-12-27", poster_url: null, price: 50000, early_bird_price: null, program: "Academy Track Day", spots_left: 10, total_spots: 10 },
  { id: "d11", title: "MRF Indian National Racing Challenge 2W 2026 – Round 4", description: "Round 4 of the MRF Indian National Racing Challenge 2W 2026.", location: "Madras International Circuit (MIC), Chennai", start_date: "2026-01-08", end_date: "2026-01-10", poster_url: null, price: 0, early_bird_price: null, program: "Racing Challenge", spots_left: 12, total_spots: 12 },
  { id: "d12", title: "MRF Indian National Racing Challenge 2W 2026 – Round 5", description: "Round 5 of the MRF Indian National Racing Challenge 2W 2026.", location: "Madras International Circuit (MIC), Chennai", start_date: "2026-02-05", end_date: "2026-02-07", poster_url: null, price: 0, early_bird_price: null, program: "Racing Challenge", spots_left: 12, total_spots: 12 },
];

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
  const sameYear = (d1: Date, d2: Date) => d1.getFullYear() === d2.getFullYear();
  const sameMonth = (d1: Date, d2: Date) => d1.getMonth() === d2.getMonth() && sameYear(d1, d2);
  if (end) {
    const endDate = new Date(end);
    if (sameMonth(startDate, endDate)) {
      return `${startDate.getDate()} - ${endDate.getDate()} ${startDate.toLocaleDateString("en-IN", { month: "short" })} ${startDate.getFullYear()}`;
    }
    return `${startDate.getDate()} ${startDate.toLocaleDateString("en-IN", { month: "short" })} - ${endDate.getDate()} ${endDate.toLocaleDateString("en-IN", { month: "short" })} ${startDate.getFullYear()}`;
  }
  return `${startDate.getDate()} ${startDate.toLocaleDateString("en-IN", { month: "short" })} ${startDate.getFullYear()}`;
};

const getProgramRoute = (program: string) => {
  switch (program) {
    case "Level 1 & 2": return "/courses/street-riding-foundation";
    case "Level 3 & 4": return "/track-riding-training";
    case "Superbike": return "/courses/superbike-school";
    case "1-on-1": return "/courses/one-on-one-coaching";
    case "Corporate": return "/courses/corporate-training";
    case "Open Track": return "/courses/open-track-days";
    case "Racing Challenge": return "/racing-team";
    case "Academy Track Day": return "/programs";
    default: return "/programs";
  }
};

const getProgramBadgeColor = (program: string) => {
  switch (program) {
    case "Level 1 & 2": return "bg-racing-gold text-racing-black";
    case "Level 3 & 4": return "bg-racing-gold text-racing-black";
    case "Superbike": return "bg-red-500 text-white";
    case "1-on-1": return "bg-electric-cyan text-racing-black";
    case "Racing Challenge": return "bg-red-500 text-white";
    case "Academy Track Day": return "bg-racing-gold text-racing-black";
    default: return "bg-racing-gold text-racing-black";
  }
};

const EventCard = ({ event, index = 0 }: { event: DBEvent; index?: number }) => {
  const displayPrice = event.early_bird_price || event.price;
  const hasLowSpots = event.spots_left <= 5;
  const fallbackImage = eventPreviewImages[index % eventPreviewImages.length];

  return (
    <div className="group bg-light-gray rounded-xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative">
      <div className={`${getProgramBadgeColor(event.program)} text-center py-1.5 text-xs font-heading font-bold uppercase tracking-wide`}>
        {event.program || "EVENT"}
      </div>
      <div className="relative h-48 overflow-hidden bg-racing-black">
        <img src={event.poster_url || fallbackImage} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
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
          <div className="flex items-center gap-2 text-xs text-steel-gray"><Calendar className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" /><span>{formatDateRange(event.start_date, event.end_date)}</span></div>
          <div className="flex items-center gap-2 text-xs text-steel-gray"><MapPin className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" /><span>{event.location}</span></div>
          <div className="flex items-center gap-2 text-xs text-steel-gray"><Users className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" /><span>{event.spots_left}/{event.total_spots} available</span></div>
        </div>
        <div className="pt-4 border-t border-white/[0.08]">
          <div className="flex items-center justify-between">
            <div>
              {event.early_bird_price && <span className="text-xs text-medium-gray line-through block">₹{event.price.toLocaleString("en-IN")}</span>}
              <span className="font-stat text-2xl text-racing-gold">₹{displayPrice.toLocaleString("en-IN")}</span>
            </div>
            <Link to={`/book-session/${event.id}`} className="inline-flex items-center gap-1.5 bg-racing-gold text-racing-black font-heading font-semibold text-xs uppercase px-4 py-2.5 rounded-lg hover:bg-racing-gold/90 transition-colors">
              Book Now <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const Events = () => {
  const [dbEvents, setDbEvents] = useState<DBEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const { hash } = useLocation();

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase.from("events").select("*").eq("is_active", true).order("start_date", { ascending: true });
      setDbEvents((data as any as DBEvent[]) || []);
      setLoadingEvents(false);
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={eventsBannerImg}
          headline="Racing Events & Schedule"
          subtitle="Book your spot in our upcoming training sessions. Limited seats available for each batch."
          badge="EVENTS"
        />

        <section id="upcoming" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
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
            {loadingEvents ? (
              <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" /></div>
            ) : (dbEvents.length === 0 ? dummyEvents : dbEvents).length === 0 ? (
              <p className="text-center text-steel-gray py-12">No upcoming events at the moment.</p>
            ) : (
              <div className="space-y-4 max-w-4xl mx-auto mb-10">
                {(dbEvents.length === 0 ? dummyEvents : dbEvents).map((event) => {
                  const displayPrice = event.early_bird_price || event.price;
                  const hasLowSpots = event.spots_left <= 5;
                  return (
                    <div
                      key={event.id}
                      className="bg-light-gray rounded-xl p-5 border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-3 py-0.5 rounded-full ${getProgramBadgeColor(event.program)} font-heading text-xs uppercase font-bold`}>
                              {event.program || "EVENT"}
                            </span>
                            {hasLowSpots && (
                              <span className="px-3 py-0.5 rounded-full bg-red-500/20 text-red-400 font-heading text-xs uppercase font-bold">
                                {event.spots_left} spots left!
                              </span>
                            )}
                          </div>
                          <h4 className="font-heading font-bold text-lg text-white mb-2">{event.title}</h4>
                          <div className="flex flex-wrap gap-4 text-sm text-steel-gray">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-electric-cyan" />
                              <span>{formatDateRange(event.start_date, event.end_date)}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4 text-electric-cyan" />
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Users className="w-4 h-4 text-electric-cyan" />
                              <span>{event.spots_left}/{event.total_spots} available</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            {event.early_bird_price && (
                              <span className="text-sm text-medium-gray line-through block">₹{event.price.toLocaleString("en-IN")}</span>
                            )}
                            <span className="font-stat text-2xl text-racing-gold">₹{displayPrice.toLocaleString("en-IN")}</span>
                          </div>
                          <Link
                            to={`/book-session/${event.id}`}
                            className="inline-flex items-center gap-1.5 bg-racing-gold text-racing-black font-heading font-semibold text-xs uppercase px-5 py-2.5 rounded-lg hover:bg-racing-gold/90 transition-colors"
                          >
                            Book Now
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="text-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold text-sm uppercase hover:underline"
              >
                Contact Us for Custom Sessions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block text-electric-cyan">Gallery</span>
              <h2 className="text-white">FROM THE <span className="text-racing-gold">TRACK</span></h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {galleryImages.map((img, index) => (
                <div key={index} className="relative group rounded-xl overflow-hidden aspect-[3/4] cursor-pointer">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-racing-black/80 via-racing-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute inset-0 border-2 border-racing-gold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="corporate" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 font-heading font-bold text-xs uppercase tracking-wide mb-4">Corporate Programs</span>
              <h2 className="text-white mb-4">Corporate Team Building: <span className="text-racing-gold">Accelerate Team Performance</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {corporatePackages.map((pkg) => (
                <div key={pkg.name} className={`bg-light-gray rounded-2xl p-6 border transition-all hover:-translate-y-1 ${pkg.popular ? "border-racing-gold/30 ring-1 ring-racing-gold/20" : "border-white/[0.08] hover:border-racing-gold/30"}`}>
                  {pkg.popular && <span className="inline-block px-2 py-0.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-[10px] uppercase mb-3">Most Popular</span>}
                  <h4 className="font-heading font-bold text-white text-xl mb-1">{pkg.name}</h4>
                  <div className="font-stat text-2xl text-racing-gold mb-1">{pkg.price}</div>
                  <p className="text-steel-gray text-xs mb-1">{pkg.pax} • {pkg.duration}</p>
                  <ul className="space-y-2 mt-4 mb-6">
                    {pkg.features.map((f) => <li key={f} className="flex items-center gap-2 text-xs text-steel-gray"><Check className="w-3.5 h-3.5 text-racing-gold flex-shrink-0" />{f}</li>)}
                  </ul>
                  <Link to="/contact" className="btn-secondary text-xs w-full py-2.5">{pkg.price === "Custom" ? "Request Quote" : "Contact Us"}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Track Days */}
        <section id="open-track-days" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-error/20 text-error font-heading font-bold text-xs uppercase tracking-wide mb-4">
                Open Track Days
              </span>
              <h2 className="text-white mb-4">
                Open Track Days: Unleash Your <span className="text-racing-gold">Machine's Potential</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Single Session</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹8,000</div>
                <p className="text-steel-gray text-sm mb-6">1 Day Track Access</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Book Track Day</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-racing-gold/30 ring-1 ring-racing-gold/20 text-center relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase">Best Value</span>
                <h4 className="font-heading font-bold text-white text-xl mb-2">3-Day Bundle</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹21,000</div>
                <p className="text-steel-gray text-sm mb-6">Valid 6 months</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Book Bundle</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Season Pass</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹75,000</div>
                <p className="text-steel-gray text-sm mb-6">12 Sessions / 12 months</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Get Season Pass</Link>
              </div>
            </div>

            <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08]">
              <h4 className="font-heading font-bold text-white text-lg mb-6">Upcoming Sessions</h4>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { date: "May 15, 2025", slots: 15, track: "Bengaluru Track" },
                  { date: "May 29, 2025", slots: 22, track: "Bengaluru Track" },
                  { date: "June 12, 2025", slots: 20, track: "Kari Speedway" },
                ].map((session) => (
                  <div key={session.date} className="flex items-center justify-between p-4 bg-dark-gray rounded-xl border border-white/[0.05]">
                    <div>
                      <div className="flex items-center gap-2 text-racing-gold font-heading font-bold text-sm">
                        <Calendar className="w-4 h-4" />
                        {session.date}
                      </div>
                      <p className="text-steel-gray text-xs mt-1">{session.track}</p>
                    </div>
                    <span className="text-xs text-electric-cyan font-semibold">{session.slots} slots</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="past" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12"><h2 className="text-white">PAST <span className="text-racing-gold">EVENTS</span></h2></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-3">
                {pastEvents.map((event, index) => (
                  <div key={index} className="flex items-center gap-4 bg-light-gray rounded-xl px-5 py-4 border border-white/[0.06] hover:border-racing-gold/20 transition-all">
                    <div className="w-10 h-10 rounded-full bg-racing-gold/10 flex items-center justify-center flex-shrink-0"><Calendar className="w-4 h-4 text-racing-gold" /></div>
                    <div>
                      <span className="font-heading font-bold text-sm text-white block">{event.title}</span>
                      <span className="text-xs text-steel-gray">{event.date}</span>
                    </div>
                  </div>
                ))}
              </div>
              <PastEventsCarousel />
            </div>
          </div>
        </section>

        <WhatToWatch />
        <Documentaries />
      </main>
      <Footer />
    </div>
  );
};

export default Events;
