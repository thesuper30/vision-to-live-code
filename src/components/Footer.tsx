import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Youtube, Twitter, Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-mrr.png";
import { SpeedLines } from "./animations";

const Footer = forwardRef<HTMLElement>((_, ref) => {
  const quickLinks = [
    { label: "All Programs", href: "/programs" },
    { label: "Track Days", href: "/events" },
    { label: "Coaches", href: "/about" },
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
  ];

  const resources = [
    { label: "Download Brochure", href: "#" },
    { label: "Track Calendar", href: "/events" },
    { label: "Student Login", href: "#" },
    { label: "Career Opportunities", href: "#" },
    { label: "Media Kit", href: "#" },
    { label: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  const paymentMethods = ["Visa", "Mastercard", "UPI", "Net Banking"];

  return (
    <footer ref={ref} className="bg-[#050505] text-white relative overflow-hidden">
      {/* Speed Lines Subtle */}
      <SpeedLines color="white" opacity={0.02} />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-cyan via-racing-gold to-electric-cyan" />
      <div className="absolute top-20 right-0 w-80 h-80 bg-electric-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
      
      <div className="racing-container py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Logo & Mission */}
          <div>
            <motion.img 
              src={logo} 
              alt="Mad Rabbit Racing" 
              className="h-16 mb-6"
              whileHover={{ scale: 1.05 }}
            />
            <p className="font-body text-sm text-steel-gray/70 leading-relaxed mb-2">
              Creating Champions Since 2009
            </p>
            <p className="text-steel-gray/60 font-body text-sm leading-relaxed mb-6">
              India's Premier Racing Academy. From first lap to championship podium, we transform passionate riders into professional racers.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-electric-cyan hover:border-electric-cyan"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-0.5 bg-racing-gold rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-steel-gray/70 hover:text-electric-cyan transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <motion.span 
                      className="w-0 group-hover:w-3 h-0.5 bg-electric-cyan transition-all duration-300"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-0.5 bg-racing-gold rounded-full" />
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <a
                    href={resource.href}
                    className="font-body text-steel-gray/70 hover:text-electric-cyan transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <motion.span 
                      className="w-0 group-hover:w-3 h-0.5 bg-electric-cyan transition-all duration-300"
                    />
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-0.5 bg-racing-gold rounded-full" />
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-electric-cyan" />
                </div>
                <a href="tel:+919876543210" className="font-body text-steel-gray/70 hover:text-white transition-colors pt-2">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-electric-cyan" />
                </div>
                <a href="mailto:info@madrabbitracing.com" className="font-body text-steel-gray/70 hover:text-white transition-colors pt-2 break-all">
                  info@madrabbitracing.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-electric-cyan" />
                </div>
                <span className="font-body text-steel-gray/70 pt-2">
                  Madras Motor Race Track, Chennai
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-electric-cyan" />
                </div>
                <span className="font-body text-steel-gray/70 pt-2">
                  Mon-Sat: 9:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
            <motion.a
              href="https://wa.me/919876543210"
              className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-success to-emerald-600 text-white font-heading font-semibold uppercase text-sm px-5 py-3 rounded-xl shadow-lg"
              whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.3)" }}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="racing-container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-steel-gray/50">
              © 2025 Mad Rabbit Racing Academy. All Rights Reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="font-body text-sm text-steel-gray/50 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="font-body text-sm text-steel-gray/50 hover:text-white transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="font-body text-sm text-steel-gray/50 hover:text-white transition-colors">
                Refund Policy
              </a>
            </div>
            
            {/* Payment Methods */}
            <div className="flex gap-3">
              {paymentMethods.map((method) => (
                <span 
                  key={method}
                  className="px-3 py-1 rounded bg-white/5 text-steel-gray/50 font-body text-xs"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
