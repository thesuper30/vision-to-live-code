import { useState, useEffect } from "react";
import { X, Flag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { madRidesCalendar, upcomingActivities, formatActivityDates, activityEnquiryLink } from "@/lib/activitiesCalendar";
import madRidesPoster from "@/assets/events/madrides-calendar-2026-2027.jpeg.asset.json";

const FloatingPopup = () => {
  const [visible, setVisible] = useState(false);
  const nextEvent = upcomingActivities(madRidesCalendar)[0];
  const location = useLocation();

  useEffect(() => {
    if (sessionStorage.getItem("mrr-popup-dismissed") === "true") return;
    if (!nextEvent || location.pathname.startsWith("/book-session") || location.pathname === "/login" || location.pathname.startsWith("/admin")) return;

    const timer = setTimeout(() => setVisible(true), 20000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("mrr-popup-dismissed", "true");
  };

  if (!nextEvent || location.pathname.startsWith("/book-session") || location.pathname === "/login" || location.pathname.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed left-4 bottom-8 z-50 w-[300px] sm:w-[320px] bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <button
            onClick={dismiss}
            aria-label="Dismiss event popup"
            className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="aspect-video bg-racing-black">
            <img src={madRidesPoster.url} alt="MADRIDES 2026–2027 calendar" className="w-full h-full object-cover object-top" />
          </div>

          <div className="p-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase bg-racing-gold/10 text-racing-gold px-2.5 py-1 rounded-full mb-3">
              <Flag className="w-3 h-3" /> Tentative Calendar
            </span>
            <h4 className="font-heading font-bold text-racing-black text-sm mb-1">
              MADRIDES — Track Day & Academy
            </h4>
            <p className="text-xs text-racing-black/70 font-medium mb-1">{nextEvent.location}</p>
            <p className="text-xs text-gray-500 mb-4">{formatActivityDates(nextEvent.start_date, nextEvent.end_date)}</p>
            <Link
              to={activityEnquiryLink(nextEvent)}
              onClick={dismiss}
              className="block w-full text-center bg-racing-red text-white font-heading font-bold text-sm uppercase py-3 rounded-xl hover:bg-racing-red/90 transition-colors"
            >
              Enquire Now
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingPopup;
