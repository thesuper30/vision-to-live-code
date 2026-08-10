import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, User, LogOut, Shield } from "lucide-react";
import logo from "@/assets/logo-mrr.png";
import BookingFormModal from "@/components/BookingFormModal";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";

const navItems = [
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Racing Team", href: "/racing-team" },
  { label: "Resources", href: "/resources" },
  { label: "Events", href: "/events" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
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
    setIsOpen(false);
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
      <div className="racing-container flex items-center justify-between gap-2">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Mad Rabbit Racing"
            className={`transition-all duration-300 ${scrolled ? "h-12" : "h-16"}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`px-2 2xl:px-3 py-2 font-heading font-semibold text-sm 2xl:text-base uppercase tracking-wide transition-colors rounded-lg leading-none whitespace-nowrap flex-shrink-0 ${
                isActive(item.href) ? "text-electric-cyan" : "text-white hover:text-racing-gold"
              }`}
            >
              {item.label}
              {item.label === "Events" && (
                <span className="bg-racing-gold text-racing-black text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full leading-none ml-1.5">Upcoming</span>
              )}
            </Link>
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
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 px-4 font-heading font-semibold text-lg uppercase rounded-lg ${
                    isActive(item.href) ? "text-electric-cyan" : "text-white"
                  }`}
                >
                  {item.label}
                  {item.label === "Events" && (
                    <span className="bg-racing-gold text-racing-black text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full leading-none ml-1.5">Upcoming</span>
                  )}
                </Link>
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
