import { Instagram, Facebook, Youtube, Twitter, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-mrr.png";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Events", href: "/events" },
    { label: "FAQ", href: "/faq" },
  ];

  const programs = [
    { label: "Level 1 & 2", href: "/programs" },
    { label: "Level 3 Advanced", href: "/programs" },
    { label: "Superbike School", href: "/programs" },
    { label: "One-on-One Coaching", href: "/programs" },
    { label: "Open Track Days", href: "/programs" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-gradient-to-b from-racing-black to-dark-gray text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-cyan via-racing-gold to-electric-cyan" />
      <div className="absolute top-20 right-0 w-80 h-80 bg-electric-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
      
      <div className="racing-container py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: About */}
          <div>
            <img src={logo} alt="Mad Rabbit Racing" className="h-14 mb-6" />
            <p className="text-steel-gray/80 font-body text-sm leading-relaxed mb-6">
              India's Premier Racing Academy. From first lap to championship podium, we transform passionate riders into professional racers.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-electric-cyan hover:border-electric-cyan hover:scale-110"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-racing-gold rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-steel-gray/80 hover:text-electric-cyan transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-electric-cyan transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-racing-gold rounded-full" />
              Programs
            </h4>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.label}>
                  <Link
                    to={program.href}
                    className="font-body text-steel-gray/80 hover:text-electric-cyan transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-electric-cyan transition-all duration-300" />
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-racing-gold rounded-full" />
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-electric-cyan" />
                </div>
                <a href="tel:+919876543210" className="font-body text-steel-gray/80 hover:text-white transition-colors pt-2">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-electric-cyan" />
                </div>
                <a href="mailto:info@madrabbitracing.com" className="font-body text-steel-gray/80 hover:text-white transition-colors pt-2 break-all">
                  info@madrabbitracing.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-electric-cyan" />
                </div>
                <span className="font-body text-steel-gray/80 pt-2">
                  Chennai, Tamil Nadu, India
                </span>
              </li>
            </ul>
            <a
              href="https://wa.me/919876543210"
              className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-heading font-semibold uppercase text-sm px-5 py-3 rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="racing-container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-steel-gray/60">
            © 2025 Mad Rabbit Racing. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-sm text-steel-gray/60 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-sm text-steel-gray/60 hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="font-body text-sm text-steel-gray/60 hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;