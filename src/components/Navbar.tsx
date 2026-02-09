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
    label: "About",
    href: "/about",
    subItems: [
      { label: "Our Story", href: "/about#story" },
      { label: "Our Coaches", href: "/about#coaches" },
      { label: "Track Record", href: "/about#achievements" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    subItems: [
      { label: "Level 1 & 2", href: "/programs#level-1-2" },
      { label: "Level 3 Advanced", href: "/programs#level-3" },
      { label: "Superbike School", href: "/programs#superbike" },
      { label: "One-on-One Coaching", href: "/programs#one-on-one" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-sm py-3"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="racing-container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Mad Rabbit Racing"
            className={`transition-all duration-300 ${scrolled ? "h-9" : "h-10"}`}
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
                className={`flex items-center gap-1 px-4 py-2 font-heading font-semibold text-sm uppercase tracking-wide transition-colors rounded-lg hover:text-electric-cyan ${
                  isActive(item.href) ? "text-electric-cyan" : "text-racing-black"
                }`}
              >
                {item.label}
                {item.subItems && (
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>

              {/* Dropdown Menu */}
              {item.subItems && activeDropdown === item.label && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="bg-white rounded-xl shadow-lg border border-steel-gray/10 py-2 min-w-[200px]">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.label}
                        to={subItem.href}
                        className="block px-4 py-2 text-sm text-racing-black hover:text-electric-cyan hover:bg-light-gray transition-colors"
                      >
                        {subItem.label}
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
          <a 
            href="tel:+919876543210" 
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-steel-gray/20 hover:border-electric-cyan hover:text-electric-cyan transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <Link 
            to="/contact" 
            className="bg-electric-cyan text-white font-heading font-semibold text-sm uppercase tracking-wide px-6 py-2.5 rounded-lg hover:bg-electric-cyan/90 transition-colors"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-steel-gray/20"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-white z-40">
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
                          isActive(item.href) ? "text-electric-cyan" : "text-racing-black"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            mobileExpanded === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileExpanded === item.label && (
                        <div className="pl-4 space-y-1">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.label}
                              to={subItem.href}
                              onClick={() => setIsOpen(false)}
                              className="block py-2 px-4 text-medium-gray hover:text-electric-cyan"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-3 px-4 font-heading font-semibold text-lg uppercase rounded-lg ${
                        isActive(item.href) ? "text-electric-cyan" : "text-racing-black"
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
                className="block w-full text-center bg-electric-cyan text-white font-heading font-bold uppercase py-4 rounded-xl"
                onClick={() => setIsOpen(false)}
              >
                Book Your Session
              </Link>
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-2 text-medium-gray"
              >
                <Phone className="w-5 h-5" />
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
