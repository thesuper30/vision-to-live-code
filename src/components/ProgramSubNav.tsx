import { useState, useEffect } from "react";
import { Camera, BookOpen, MessageSquare, Shield, HelpCircle } from "lucide-react";

const sections = [
  { id: "track-gallery", label: "Track Gallery", icon: Camera },
  { id: "blogs-articles", label: "Blogs & Articles", icon: BookOpen },
  { id: "success-stories", label: "Success Stories", icon: MessageSquare },
  { id: "safety", label: "Safety", icon: Shield },
  { id: "faqs", label: "FAQs", icon: HelpCircle },
];

const ProgramSubNav = () => {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const handleScroll = () => {
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActive(section.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-[72px] z-40 bg-dark-gray/95 backdrop-blur-md border-b border-white/[0.08]">
      <div className="racing-container">
        <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
          {sections.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-heading font-semibold text-xs sm:text-sm uppercase whitespace-nowrap transition-all ${
                active === s.id
                  ? "bg-electric-cyan/10 text-electric-cyan"
                  : "text-steel-gray hover:text-white"
              }`}
            >
              <s.icon className="w-4 h-4" />
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgramSubNav;
