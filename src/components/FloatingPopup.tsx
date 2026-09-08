import { useState, useEffect } from "react";
import { X, Flag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const FloatingPopup = () => {
  const [visible, setVisible] = useState(false);
  const [nextEventDate, setNextEventDate] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    // Fetch next upcoming event date
    const fetchNextEvent = async () => {
      const { data } = await supabase
        .from("events")
        .select("start_date, title")
        .eq("is_active", true)
        .gte("start_date", new Date().toISOString().split("T")[0])
        .order("start_date", { ascending: true })
        .limit(1);
      if (data && data.length > 0) {
        const d = new Date(data[0].start_date);
        const formatted = d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
        setNextEventDate(`${formatted} · 10:00 AM`);
      } else {
        setNextEventDate("15 May 2025 · 10:00 AM");
      }
    };
    fetchNextEvent();
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("mrr-popup-dismissed") === "true") return;
    if (location.pathname.startsWith("/book-session") || location.pathname === "/login" || location.pathname.startsWith("/admin")) return;

    const timer = setTimeout(() => setVisible(true), 20000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("mrr-popup-dismissed", "true");
  };

  if (location.pathname.startsWith("/book-session") || location.pathname === "/login" || location.pathname.startsWith("/admin")) return null;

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
            className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="aspect-video bg-racing-black">
            <video
              src="/videos/video-102.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase bg-racing-gold/10 text-racing-gold px-2.5 py-1 rounded-full mb-3">
              <Flag className="w-3 h-3" /> Tickets Now Available
            </span>
            <h4 className="font-heading font-bold text-racing-black text-sm mb-1">
              Open Track Day — MadRabbit Racing
            </h4>
            <p className="text-xs text-racing-black/70 font-medium mb-1">Mad rides track day and academy</p>
            <p className="text-xs text-gray-500 mb-4">18-19 September 2026 · 10:00 AM</p>
            <Link
              to="/first-racing-form"
              onClick={dismiss}
              className="block w-full text-center bg-racing-red text-white font-heading font-bold text-sm uppercase py-3 rounded-xl hover:bg-racing-red/90 transition-colors"
            >
              Register Now
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingPopup;
