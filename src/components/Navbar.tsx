import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo-mrr.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/90 backdrop-blur-lg shadow-premium py-2" 
          : "bg-white/70 backdrop-blur-md py-4"
      }`}
    >
      <div className="racing-container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Mad Rabbit Racing"
            className={`transition-all duration-300 ${scrolled ? "h-10" : "h-12 md:h-14"}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link 
              key={item.label} 
              to={item.href} 
              className={`nav-link px-4 ${location.pathname === item.href ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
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
          className="lg:hidden w-12 h-12 flex items-center justify-center rounded-xl bg-light-gray/50 hover:bg-light-gray transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-racing-black" />
          ) : (
            <Menu className="w-6 h-6 text-racing-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-[72px] right-0 w-full h-[calc(100vh-72px)] bg-white/95 backdrop-blur-lg transform transition-all duration-500 ease-out ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex-1 space-y-2">
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block py-4 px-6 font-heading font-semibold text-xl uppercase rounded-xl transition-all duration-300 ${
                  location.pathname === item.href 
                    ? 'bg-electric-cyan/10 text-electric-cyan' 
                    : 'text-racing-black hover:bg-light-gray'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-6 border-t border-steel-gray/20">
            <Link 
              to="/contact" 
              className="btn-primary w-full justify-center text-base" 
              onClick={() => setIsOpen(false)}
            >
              Book Your Session
            </Link>
            <a
              href="tel:+919876543210"
              className="mt-4 flex items-center justify-center gap-2 font-body text-medium-gray hover:text-racing-black transition-colors"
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