import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import ActivitiesCalendar from "@/components/ActivitiesCalendar";
import { academyCalendar, madRidesCalendar, upcomingActivities } from "@/lib/activitiesCalendar";
import madRidesPoster from "@/assets/events/madrides-calendar-2026-2027.jpeg.asset.json";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";

import { Calendar, MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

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

const pastEvents = [
  { title: "Level 1 & 2 Foundation", date: "Jan 20-21, 2026", location: "Bengaluru", students: 12 },
  { title: "Level 1 & 2 Foundation", date: "Jan 13-14, 2026", location: "Kari", students: 10 },
  { title: "Level 3 & 4 Advanced", date: "Jan 8-9, 2026", location: "Bengaluru", students: 6 },
  { title: "Open Track Day", date: "Jan 6, 2026", location: "MMRT", students: 18 },
  { title: "Corporate Training - TechCorp", date: "Dec 15, 2025", location: "BIC", students: 25 },
];


const galleryImages = [
  { src: eventImg1, alt: "Track training session" },
  { src: eventImg9, alt: "KTM rider on track" },
  { src: eventImg10, alt: "KTM RC390 rider in action" },
  { src: eventImg11, alt: "KTM RC390 cornering" },
  { src: eventImg6, alt: "Riders on starting grid" },
  { src: eventImg7, alt: "Superbike group at track" },
];

const Events = () => {
  const { hash } = useLocation();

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
          headline="Training Events and Schedule"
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
            <p className="text-center text-steel-gray mb-8">2026–2027 Activities Calendar · Venue and confirmation status shown for each date.</p>
            <ActivitiesCalendar events={upcomingActivities(academyCalendar)} />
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

        <section id="madrides" className="py-12 sm:py-16 lg:py-24 bg-dark-gray scroll-mt-24">
          <div className="racing-container">
            <div className="text-center mb-10">
              <h2 className="text-white">MADRIDES <span className="text-racing-gold">Track Day & Academy</span></h2>
              <p className="text-steel-gray mt-4">Separate 2026–2027 tentative calendar · Dates and venues subject to confirmation.</p>
            </div>
            <div className="grid lg:grid-cols-[1fr_2fr] gap-8 items-start">
              <img src={madRidesPoster.url} alt="MADRIDES 2026–2027 tentative calendar" className="w-full rounded-2xl" />
              <ActivitiesCalendar events={upcomingActivities(madRidesCalendar)} />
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


        {/* Open Track Days */}
        <section id="open-track-days" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Single Session</h4>
                <p className="text-steel-gray text-sm mb-6">1 Day Track Access</p>
                <Link to="/contact?program=single-session" className="btn-primary text-sm w-full">Book Track Day</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-racing-gold/30 ring-1 ring-racing-gold/20 text-center relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase">Best Value</span>
                <h4 className="font-heading font-bold text-white text-xl mb-2">3-Day Bundle</h4>
                <p className="text-steel-gray text-sm mb-6">Valid 6 months</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Book Bundle</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Season Pass</h4>
                <p className="text-steel-gray text-sm mb-6">12 Sessions / 12 months</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Get Season Pass</Link>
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

      </main>
      <Footer />
    </div>
  );
};

export default Events;
