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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b-[3px] border-racing-black transition-all duration-300 ${
        scrolled ? "py-2 shadow-lg" : "py-3"
      }`}
    >
      <div className="racing-container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Mad Rabbit Racing"
            className={`transition-all duration-300 ${scrolled ? "h-12" : "h-14 md:h-16"}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.label} to={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+919876543210" className="btn-icon">
            <Phone className="w-5 h-5" />
          </a>
          <Link to="/contact" className="btn-primary text-base px-6 py-3">
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden w-12 h-12 flex items-center justify-center"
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
        className={`lg:hidden fixed top-[72px] right-0 w-full h-[calc(100vh-72px)] bg-white transform transition-transform duration-400 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex-1 space-y-1">
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block py-4 px-6 font-heading font-semibold text-xl uppercase text-racing-black border-b border-light-gray transition-all duration-300 hover:pl-8 hover:text-electric-cyan hover:border-l-4 hover:border-l-electric-cyan`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-6 border-t border-light-gray">
            <Link to="/contact" className="btn-primary w-full justify-center text-base" onClick={() => setIsOpen(false)}>
              Book Your Session
            </Link>
            <a
              href="tel:+919876543210"
              className="mt-4 flex items-center justify-center gap-2 font-body text-racing-black"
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
