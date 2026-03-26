import { motion } from "framer-motion";
import { MapPin, Navigation, Phone } from "lucide-react";

const LocationSection = () => {
  const address =
    "Sv no: 26, Mylapanahaili Village, Hesaraghatta Hobali, Shivakote Post, Bengaluru - 560089";
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Sv+no+26+Mylapanahaili+Village+Hesaraghatta+Hobali+Shivakote+Post+Bengaluru+560089";
  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d77.48!3d13.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae20c6e7e6b12d%3A0x2c3b7f5b21e9d5e0!2sSv%20No%2026%2C%20Mylapanahaili%20Village%2C%20Hesaraghatta%20Hobali%2C%20Shivakote%20Post%2C%20Bengaluru%20-%20560089!5e0!3m2!1sen!2sin!4v1700000000000";

  return (
    <section className="section-accent">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Our Location</span>
          </div>
          <h2 className="text-foreground mb-4">
            Find Us On The <span className="text-gradient-gold">Track</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Visit our state-of-the-art racing facility near Bengaluru
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Map Embed */}
          <div className="rounded-2xl overflow-hidden border border-white/[0.08] shadow-lg mb-6">
            <iframe
              src={embedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mad Rabbit Racing Location"
              className="w-full"
            />
          </div>

          {/* Address Card */}
          <div className="racing-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-racing-gold/15 border border-racing-gold/30 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-racing-gold" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg text-foreground mb-1">
                  Mad Rabbit Racing Academy
                </h4>
                <p className="font-body text-steel-gray text-sm leading-relaxed max-w-md">
                  {address}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm py-3 px-6"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a href="tel:+919148642590" className="btn-secondary text-sm py-3 px-6">
                <Phone className="w-4 h-4" />
                Call Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationSection;
