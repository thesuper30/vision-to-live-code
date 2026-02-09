import { Instagram, Facebook, Youtube, Twitter, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo-mrr.png";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "Programs", href: "#programs" },
    { label: "Racing Team", href: "#team" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Blog", href: "#blog" },
  ];

  const programs = [
    { label: "Level 1 & 2", href: "#programs" },
    { label: "Level 3 Advanced", href: "#programs" },
    { label: "Superbike School", href: "#programs" },
    { label: "One-on-One Coaching", href: "#programs" },
    { label: "Open Track Days", href: "#programs" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-racing-black text-white border-t-[6px] border-electric-cyan">
      <div className="racing-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: About */}
          <div>
            <img src={logo} alt="Mad Rabbit Racing" className="h-16 mb-6" />
            <p className="text-steel-gray font-body text-sm leading-relaxed mb-6">
              India's Premier Racing Academy. From first lap to championship podium, we transform passionate riders into professional racers.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border-2 border-white flex items-center justify-center transition-all duration-200 hover:bg-electric-cyan hover:border-electric-cyan"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-racing-gold uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-white hover:text-electric-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h4 className="font-heading font-bold text-lg text-racing-gold uppercase mb-6">
              Programs
            </h4>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.label}>
                  <a
                    href={program.href}
                    className="font-body text-white hover:text-electric-cyan transition-colors duration-200"
                  >
                    {program.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg text-racing-gold uppercase mb-6">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <a href="tel:+919876543210" className="font-body hover:text-electric-cyan transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <a href="mailto:info@madrabbitracing.com" className="font-body hover:text-electric-cyan transition-colors">
                  info@madrabbitracing.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <span className="font-body text-steel-gray">
                  Chennai, Tamil Nadu, India
                </span>
              </li>
            </ul>
            <a
              href="https://wa.me/919876543210"
              className="mt-6 inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-semibold uppercase text-sm px-4 py-2 hover:bg-neon-yellow transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-gray">
        <div className="racing-container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-medium-gray">
            © 2025 Mad Rabbit Racing. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-sm text-medium-gray hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-sm text-medium-gray hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="font-body text-sm text-medium-gray hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
