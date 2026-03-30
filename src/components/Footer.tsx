import { Instagram, Facebook, Youtube, Twitter, Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-mrr.png";
import FooterPartnerMarquee from "@/components/FooterPartnerMarquee";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-mrr.png";

const Footer = () => {
  const quickLinks = [
    { label: "All Programs", href: "/programs" },
    { label: "Track Days", href: "/events" },
    { label: "Track Your Booking", href: "/booking-history", tag: "New" },
    { label: "Our Coaches", href: "/about" },
    { label: "About Us", href: "/about" },
    { label: "Resources", href: "/resources" },
  ];

  const resources = [
    { label: "Photo Gallery", href: "/resources#gallery" },
    { label: "Racing Blog", href: "/resources#blog" },
    { label: "Success Stories", href: "/resources#testimonials" },
    { label: "FAQ", href: "/resources#faq" },
    { label: "Safety Guidelines", href: "/resources#safety-guidelines" },
  ];

  const programs = [
    { label: "Level 1 & 2 Foundation", href: "/programs" },
    { label: "Level 3 & 4 Advanced", href: "/programs" },
    { label: "Superbike School", href: "/programs" },
    { label: "One-on-One Coaching", href: "/programs" },
    { label: "Corporate Training", href: "/programs" },
    { label: "Open Track Days", href: "/programs" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/mad_rabbit_racing?igsh=MWZrc2U1bXRvNmd3ag==", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-light-gray border-t border-white/[0.08]">
      <div className="racing-container py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Logo & About */}
          <div>
            <img src={logo} alt="Mad Rabbit Racing" className="h-14 mb-6" />
            <p className="text-steel-gray text-sm leading-relaxed mb-6">
              India's premier racing academy. From first lap to championship podium since 2009.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-dark-gray text-steel-gray flex items-center justify-center hover:bg-racing-gold hover:text-racing-black transition-colors border border-white/[0.08]"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-steel-gray hover:text-electric-cyan transition-colors text-sm inline-flex items-center gap-2"
                  >
                    {link.label}
                    {link.tag && (
                      <span className="bg-racing-gold text-racing-black text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full leading-none">{link.tag}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6">Programs</h4>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.label}>
                  <Link
                    to={program.href}
                    className="text-steel-gray hover:text-electric-cyan transition-colors text-sm"
                  >
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-steel-gray hover:text-electric-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <a href="tel:+919148642590" className="text-steel-gray hover:text-electric-cyan transition-colors text-sm">
                  +91 91486 42590
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <a href="mailto:info@madrabbitracing.com" className="text-steel-gray hover:text-electric-cyan transition-colors text-sm break-all">
                  info@madrabbitracing.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <span className="text-steel-gray text-sm">
                  Sv no: 26, Mylapanahaili Village, Hesaraghatta Hobali, Shivakote Post, Bengaluru - 560089
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                <span className="text-steel-gray text-sm">
                  Mon-Sat: 9:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>


      {/* Partner Logo Marquee */}
      <FooterPartnerMarquee />

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.08]">
        <div className="racing-container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-medium-gray">
            © {new Date().getFullYear()} Mad Rabbit Racing Academy. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-sm text-medium-gray hover:text-electric-cyan transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="text-sm text-medium-gray hover:text-electric-cyan transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/refund-policy" className="text-sm text-medium-gray hover:text-electric-cyan transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
