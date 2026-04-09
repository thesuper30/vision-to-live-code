import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";

import titleSponsor from "@/assets/title_sponsor.png";
import poweredBy from "@/assets/powered_by_sponsored.png";
import silverTier from "@/assets/silver_tier.png";
import bronzeTier from "@/assets/bronze_tier.png";

interface Tier {
  name: string;
  price: string;
  image: string;
  benefits: string[];
  addOns: string[];
}

const tiers: Tier[] = [
  {
    name: "Title Sponsorship",
    price: "₹40,00,000",
    image: titleSponsor,
    benefits: [
      "Motorcycle branding (largest logo placement)",
      "Riders Race Gear — prominent chest & back logo",
      "Team Wear — front & back logo",
      "Team Pit Truck — door branding",
      "Sponsor Wall Banner",
    ],
    addOns: [
      "Social media mentions every post",
      "Post race interview mentions",
      "Marketing collaterals at every event",
    ],
  },
  {
    name: "Powered By Sponsorship",
    price: "₹20,00,000",
    image: poweredBy,
    benefits: [
      "Motorcycle branding",
      "Riders Race Gear — logo on suit & sleeve",
      "Team Wear — front & back logo",
      "Team Pit Truck — side logo",
      "Sponsor Wall Banner",
    ],
    addOns: [
      "Social media mentions",
      "Post race interview mentions",
      "Marketing collaterals at every event",
    ],
  },
  {
    name: "Silver Tier Sponsorship",
    price: "₹6,00,000",
    image: silverTier,
    benefits: [
      "Motorcycle branding",
      "Riders Race Gear — logo placement",
      "Team Wear",
      "Team Pit Truck",
      "Sponsor Wall Banner",
    ],
    addOns: [
      "Post race interview mentions",
      "Integrated branding at the pits",
    ],
  },
  {
    name: "Bronze Tier Sponsorship",
    price: "₹3,00,000",
    image: bronzeTier,
    benefits: [
      "Motorcycle branding",
      "Team Wear",
      "Team Pit Truck",
      "Sponsor Wall Banner",
    ],
    addOns: ["Integrated branding at the pits"],
  },
];

const TierCard = ({ tier, index }: { tier: Tier; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [60, 0]);

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{ top: `calc(6rem + ${index * 12}px)`, zIndex: index + 1 }}
    >
      <motion.div
        style={{ opacity, y }}
        className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg shadow-black/20 mb-4"
      >
        <div className="flex flex-col md:flex-row">
          {/* Left – Content */}
          <div className="flex-1 p-6 md:p-10 flex flex-col justify-center">
            <h3 className="font-heading font-bold text-lg md:text-xl text-foreground uppercase tracking-wide mb-1">
              {tier.name}
            </h3>
            <p className="text-electric-cyan font-heading font-bold text-2xl mb-5">
              {tier.price}
            </p>

            <ul className="space-y-2 mb-5">
              {tier.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="w-4 h-4 text-racing-gold shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-racing-gold font-heading font-semibold uppercase tracking-widest mb-2">
              Add Ons
            </p>
            <ul className="space-y-1.5">
              {tier.addOns.map((a) => (
                <li key={a} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <ChevronRight className="w-3.5 h-3.5 text-racing-gold/60 shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right – Image */}
          <div className="md:w-[45%] aspect-[16/10] md:aspect-auto relative overflow-hidden">
            <img
              src={tier.image}
              alt={tier.name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card/60 via-transparent to-transparent hidden md:block" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const PartnershipTiers = () => (
  <section className="scroll-mt-24">
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-16 pb-8">
      <div className="text-center mb-14">
        <p className="text-pre-heading mb-3">CHOOSE YOUR TIER</p>
        <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-3">
          Partnership <span className="text-racing-gold">Types</span>
        </h2>
      </div>

      <div className="relative">
        {tiers.map((tier, i) => (
          <TierCard key={tier.name} tier={tier} index={i} />
        ))}
        <div className="h-24" />
      </div>
    </div>
  </section>
);

export default PartnershipTiers;
