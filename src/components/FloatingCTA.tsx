import { Phone, MessageCircle } from "lucide-react";

const FloatingCTA = () => {
  return (
    <div className="fixed right-5 bottom-8 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/919148642590"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        className="group relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-pulse-subtle"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-racing-black text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
      <a
        href="tel:+919148642590"
        title="Call Us"
        aria-label="Call Us"
        className="group relative w-14 h-14 rounded-full bg-racing-red text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-pulse-subtle"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-racing-black text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Call Us
        </span>
      </a>
    </div>
  );
};

export default FloatingCTA;
