import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import logo from "@/assets/logo-mrr.png";

interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  subItems?: NavSubItem[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    subItems: [
      { label: "Our Story", href: "/about#story", description: "How it all began" },
      { label: "Mission & Vision", href: "/about#mission", description: "What drives us" },
      { label: "Meet Our Coaches", href: "/about#coaches", description: "Learn from champions" },
      { label: "Our Track Record", href: "/about#achievements", description: "Achievements unlocked" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    subItems: [
      { label: "Level 1 & 2", href: "/programs#level-1-2", description: "Beginner to Intermediate" },
      { label: "Level 3 Advanced", href: "/programs#level-3", description: "Advanced Racing" },
      { label: "Superbike School", href: "/programs#superbike", description: "Premium Track Experience" },
      { label: "One-on-One Coaching", href: "/programs#one-on-one", description: "Personalized Training" },
      { label: "Open Track Days", href: "/programs#track-days", description: "Practice Sessions" },
      { label: "Corporate Training", href: "/programs#corporate", description: "Team Building & OEM" },
    ],
  },
  {
    label: "Racing Team",
    href: "/racing-team",
    subItems: [
      { label: "Our Racers", href: "/racing-team#racers", description: "Meet the team" },
      { label: "Championships", href: "/racing-team#championships", description: "Our victories" },
      { label: "Join Our Team", href: "/racing-team#join", description: "Become a racer" },
    ],
  },
  {
    label: "Resources",
    href: "/gallery",
    subItems: [
      { label: "Gallery", href: "/gallery", description: "Photos & Videos" },
      { label: "Blog", href: "/blog", description: "Tips & Updates" },
      { label: "Testimonials", href: "/testimonials", description: "Success Stories" },
      { label: "FAQ", href: "/faq", description: "Common Questions" },
      { label: "Safety Guidelines", href: "/safety", description: "Riding Safe" },
    ],
  },
  {
    label: "Events",
    href: "/events",
    subItems: [
      { label: "Upcoming Sessions", href: "/events#upcoming", description: "Book your spot" },
      { label: "Past Events", href: "/events#past", description: "Event history" },
      { label: "Event Calendar", href: "/events#calendar", description: "Full schedule" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileExpanded(null);
  }, [location.pathname]);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href.split("#")[0]);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-premium py-2"
          : "bg-white/80 backdrop-blur-md py-3"
      }`}
    >
      <div className="racing-container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 relative z-10">
          <img
            src={logo}
            alt="Mad Rabbit Racing"
            className={`transition-all duration-300 ${scrolled ? "h-9" : "h-11 md:h-12"}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.subItems && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={item.href}
                className={`flex items-center gap-1 px-4 py-2 font-heading font-semibold text-sm uppercase tracking-wide transition-colors duration-300 rounded-lg hover:bg-light-gray/50 ${
                  isActive(item.href) ? "text-electric-cyan" : "text-racing-black/80 hover:text-electric-cyan"
                }`}
              >
                {item.label}
                {item.subItems && (
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>

              {/* Dropdown Menu */}
              {item.subItems && (
                <div
                  className={`absolute top-full left-0 pt-2 transition-all duration-300 ${
                    activeDropdown === item.label
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-premium-xl border border-steel-gray/10 p-2 min-w-[260px]">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.label}
                        to={subItem.href}
                        className="flex flex-col px-4 py-3 rounded-xl hover:bg-light-gray/50 transition-colors group"
                      >
                        <span className="font-heading font-semibold text-sm text-racing-black group-hover:text-electric-cyan transition-colors">
                          {subItem.label}
                        </span>
                        {subItem.description && (
                          <span className="font-body text-xs text-medium-gray mt-0.5">
                            {subItem.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919876543210" className="btn-icon">
            <Phone className="w-5 h-5" />
          </a>
          <Link to="/contact" className="btn-primary text-sm px-6 py-3">
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-light-gray/50 hover:bg-light-gray transition-colors relative z-10"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-5 h-5 text-racing-black" />
          ) : (
            <Menu className="w-5 h-5 text-racing-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-white/98 backdrop-blur-xl transform transition-all duration-500 ease-out ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
        style={{ paddingTop: "72px" }}
      >
        <div className="h-full overflow-y-auto p-6 flex flex-col">
          <div className="flex-1 space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.subItems ? (
                  <>
                    <button
                      onClick={() =>
                        setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                      }
                      className={`w-full flex items-center justify-between py-4 px-5 font-heading font-semibold text-lg uppercase rounded-xl transition-all duration-300 ${
                        isActive(item.href)
                          ? "bg-electric-cyan/10 text-electric-cyan"
                          : "text-racing-black hover:bg-light-gray"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${
                          mobileExpanded === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        mobileExpanded === item.label ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pl-4 py-2 space-y-1">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.label}
                            to={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className="block py-3 px-5 font-body text-medium-gray hover:text-electric-cyan rounded-lg hover:bg-light-gray/50 transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-4 px-5 font-heading font-semibold text-lg uppercase rounded-xl transition-all duration-300 ${
                      isActive(item.href)
                        ? "bg-electric-cyan/10 text-electric-cyan"
                        : "text-racing-black hover:bg-light-gray"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-steel-gray/20 space-y-4">
            <Link
              to="/contact"
              className="btn-primary w-full justify-center text-base"
              onClick={() => setIsOpen(false)}
            >
              Book Your Session
            </Link>
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 font-body text-medium-gray hover:text-racing-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;