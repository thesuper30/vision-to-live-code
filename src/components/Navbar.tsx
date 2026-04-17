import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, User, LogOut, Shield } from "lucide-react";
import logo from "@/assets/logo-mrr.png";
import BookingFormModal from "@/components/BookingFormModal";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";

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
  {
    label: "About Us",
    href: "/about",
    subItems: [
      { label: "Our Story", href: "/about#story", description: "How it all began" },
      { label: "Mission & Vision", href: "/about#mission", description: "What drives us" },
      { label: "Meet Our Coaches", href: "/about#coaches", description: "Learn from champions" },
      { label: "Our Track Record", href: "/about#achievements", description: "Achievements unlocked" },
      { label: "Success Stories", href: "/success-stories", description: "Real rider results" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    subItems: [
      { label: "Level 1 & 2 Foundation", href: "/courses/street-riding-foundation", description: "Beginner to Intermediate" },
      { label: "Level 3 & 4 Advanced", href: "/track-riding-training", description: "Competitive Racing" },
      { label: "Superbike School", href: "/courses/superbike-school", description: "Premium Track Experience" },
      { label: "One-on-One Coaching", href: "/courses/one-on-one-coaching", description: "Personalized Training" },
      { label: "---", href: "" },
      { label: "Corporate Training", href: "/courses/corporate-training", description: "Team Building Programs" },
      { label: "Open Track Days", href: "/courses/open-track-days", description: "Bring Your Own Bike" },
      { label: "---", href: "" },
      { label: "View All Programs", href: "/programs", description: "Compare all options" },
    ],
  },
  {
    label: "Racing Team",
    href: "/racing-team",
    subItems: [
      { label: "Our Racers", href: "/racing-team#team", description: "Meet the team" },
      { label: "Championships", href: "/racing-team#championships", description: "Our victories" },
      { label: "Join Our Team", href: "/contact", description: "Become a racer" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    subItems: [
      { label: "Gallery", href: "/resources#gallery", description: "Photos & Videos" },
      { label: "Blog & Articles", href: "/resources#blog", description: "Tips & Updates" },
      { label: "Rider Testimonials", href: "/resources#testimonials", description: "Success Stories" },
      { label: "FAQ", href: "/resources#faq", description: "Common Questions" },
      { label: "Safety Guidelines", href: "/resources#safety-guidelines", description: "Riding Safe" },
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
  {
    label: "Partners",
    href: "/partners",
    subItems: [
      { label: "Partners", href: "/partners", description: "Our brand partners" },
      { label: "Become Our Partner", href: "/become-a-partner", description: "Partner with us" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { isAdmin } = useUserRole();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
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
      className={`fixed top-0 left-0 right-0 z-[70] transition-all duration-300 ${
        scrolled
          ? "bg-dark-gray shadow-lg py-3"
          : "bg-white/[0.08] backdrop-blur-xl border-b border-white/[0.12] py-4"
      }`}
    >
      <div className="racing-container flex items-center justify-between gap-2 max-w-full overflow-hidden">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Mad Rabbit Racing"
            className={`transition-all duration-300 ${scrolled ? "h-12" : "h-16"}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-0.5" ref={dropdownRef}>
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative flex items-center"
              onMouseEnter={() => item.subItems && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={item.href}
                className={`flex items-center gap-1 px-2 2xl:px-3 py-2 font-heading font-semibold text-sm 2xl:text-base uppercase tracking-wide transition-colors rounded-lg leading-none whitespace-nowrap flex-shrink-0 ${
                  isActive(item.href) ? "text-electric-cyan" : "text-white hover:text-racing-gold"
                }`}
              >
                {item.label}
                {item.label === "Events" && (
                  <span className="bg-racing-gold text-racing-black text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full leading-none">Upcoming</span>
                )}
                {item.subItems && (
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>

              {/* Dropdown Menu */}
              {item.subItems && activeDropdown === item.label && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="bg-light-gray rounded-xl shadow-lg border border-white/[0.08] py-2 min-w-[240px]">
                    {item.subItems.map((subItem, idx) => (
                      subItem.label === "---" ? (
                        <div key={`divider-${idx}`} className="my-1 border-t border-white/[0.08]" />
                      ) : (
                        <Link
                          key={subItem.label}
                          to={subItem.href}
                          className="block px-4 py-2.5 hover:bg-dark-gray transition-colors group"
                        >
                          <span className="font-heading font-semibold text-sm text-white group-hover:text-racing-gold transition-colors">
                            {subItem.label}
                          </span>
                          {subItem.description && (
                            <span className="block text-xs text-medium-gray mt-0.5">
                              {subItem.description}
                            </span>
                          )}
                        </Link>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center gap-3">
          <a 
            href="tel:+919148642590" 
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-white hover:border-racing-gold hover:text-racing-gold transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          {user ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-racing-gold/30 text-racing-gold hover:bg-racing-gold/10 transition-colors"
                  title="Admin Panel"
                >
                  <Shield className="w-4 h-4" />
                </Link>
              )}
              <Link
                to="/dashboard"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-racing-gold text-racing-black hover:bg-racing-gold/90 transition-colors"
              >
                <User className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <Link
              to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`}
              className="flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-semibold text-sm uppercase tracking-wide px-5 py-2.5 rounded-lg hover:bg-racing-gold/90 transition-colors"
            >
              <User className="w-4 h-4" />
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-electric-cyan z-50"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden fixed inset-0 bg-dark-gray z-[60] pt-24 overflow-hidden">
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
                        className={`w-full flex items-center justify-between py-3 px-4 font-heading font-semibold text-lg uppercase rounded-lg ${
                          isActive(item.href) ? "text-electric-cyan" : "text-white"
                        }`}
                      >
                        {item.label}
                        {item.label === "Events" && (
                          <span className="bg-racing-gold text-racing-black text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full leading-none ml-1">Upcoming</span>
                        )}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            mobileExpanded === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileExpanded === item.label && (
                        <div className="pl-4 space-y-1 pb-2">
                        {item.subItems.map((subItem, idx) => (
                          subItem.label === "---" ? (
                            <div key={`m-divider-${idx}`} className="my-1 border-t border-white/[0.08] mx-4" />
                          ) : (
                            <Link
                              key={subItem.label}
                              to={subItem.href}
                              onClick={() => setIsOpen(false)}
                              className="block py-2.5 px-4 text-steel-gray hover:text-racing-gold rounded-lg"
                            >
                              <span className="font-medium">{subItem.label}</span>
                              {subItem.description && (
                                <span className="block text-xs text-medium-gray mt-0.5">{subItem.description}</span>
                              )}
                            </Link>
                          )
                        ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-3 px-4 font-heading font-semibold text-lg uppercase rounded-lg ${
                        isActive(item.href) ? "text-electric-cyan" : "text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-4">
              {user ? (
                <>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="block w-full text-center bg-racing-gold/10 text-racing-gold font-heading font-bold uppercase py-4 rounded-xl border border-racing-gold/20"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="flex items-center justify-center gap-2"><Shield className="w-4 h-4" /> Admin Panel</span>
                    </Link>
                  )}
                  <Link
                    to="/dashboard"
                    className="block w-full text-center bg-electric-cyan/10 text-electric-cyan font-heading font-bold uppercase py-4 rounded-xl border border-electric-cyan/20"
                    onClick={() => setIsOpen(false)}
                  >
                    My Dashboard
                  </Link>
                  <button
                    onClick={() => { signOut(); setIsOpen(false); }}
                    className="block w-full text-center text-destructive font-heading font-semibold uppercase py-3 rounded-xl border border-destructive/20"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`}
                  className="block w-full text-center bg-electric-cyan/10 text-electric-cyan font-heading font-bold uppercase py-4 rounded-xl border border-electric-cyan/20"
                  onClick={() => setIsOpen(false)}
                >
                  Login / Sign Up
                </Link>
              )}
              <Link
                to="/contact"
                className="block w-full text-center bg-racing-gold text-racing-black font-heading font-bold uppercase py-4 rounded-xl"
                onClick={() => setIsOpen(false)}
              >
                Book Your Session
              </Link>
              <a
              href="tel:+919148642590"
                className="flex items-center justify-center gap-2 text-steel-gray"
              >
                <Phone className="w-5 h-5" />
                +91 91486 42590
              </a>
            </div>
          </div>
        </div>
      )}
      <BookingFormModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </nav>
  );
};

export default Navbar;
