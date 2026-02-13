import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

type FAQItem = { question: string; answer: string };
type FAQCategory = { title: string; icon: string; items: FAQItem[] };

const faqData: FAQCategory[] = [
  {
    title: "Getting Started",
    icon: "🏁",
    items: [
      {
        question: "What is track racing and how is it different from street riding?",
        answer: "Track racing involves riding motorcycles on closed racing circuits without traffic, speed limits, or road hazards. Unlike street riding, track racing allows you to explore your bike's full potential in a safe, controlled environment with professional safety measures, medical support, and expert coaching.",
      },
      {
        question: "Do I need racing experience to join Mad Rabbit Racing?",
        answer: "No racing experience is required! Our Level 1 & 2 Foundation program is specifically designed for complete beginners with just basic street riding experience. Our FMSCI-certified coaches will guide you through every step. All you need is a valid motorcycle license and one year of street riding experience.",
      },
      {
        question: "How do I choose the right program for my skill level?",
        answer: "Start with Level 1 & 2 Foundation if you've never been on a track before. After completing the Foundation, progress to Level 3 & 4 Advanced for competitive racing skills. Superbike School is for 600cc+ bike owners. One-on-One Coaching is for riders with specific goals. Contact us if you're unsure.",
      },
      {
        question: "What's the minimum age requirement for track training?",
        answer: "Participants must be 18 years or older for all our programs. This is both for insurance purposes and to ensure riders have adequate street riding experience and maturity for track riding.",
      },
      {
        question: "Can I bring my own motorcycle or do you provide bikes?",
        answer: "For structured training programs (Level 1 & 2 Foundation, Level 3 & 4 Advanced, and Superbike School), we provide appropriate track bikes. For Open Track Days, you must bring your own bike. For One-on-One Coaching, both options are available.",
      },
    ],
  },
  {
    title: "Booking & Pricing",
    icon: "💰",
    items: [
      {
        question: "How do I book a training session?",
        answer: "Book directly through our website by selecting your desired program and available date. Complete the online registration form, make payment, and you'll receive confirmation via email. Alternatively, call us or WhatsApp for assistance.",
      },
      {
        question: "What's included in the program pricing?",
        answer: "All programs include track bike rental, complete safety gear (helmet, racing suit, gloves, boots), expert FMSCI-certified coaching, full track access, lunch and refreshments, and your FMSCI certificate upon completion. Some advanced programs also include video analysis.",
      },
      {
        question: "Do you offer group discounts or corporate packages?",
        answer: "Yes! We offer corporate packages starting from ₹25,000 for groups of 10+ participants. We also provide discounts for students booking multiple levels together. Contact our team for custom pricing.",
      },
      {
        question: "What's your cancellation and rescheduling policy?",
        answer: "Cancellations 15+ days before: full refund minus processing fees. 7-14 days: 50% refund. Within 7 days: non-refundable. Free rescheduling if done 7+ days in advance, subject to availability.",
      },
      {
        question: "Are there any hidden costs or additional fees?",
        answer: "No hidden costs! The program price includes everything mentioned. Additional costs are only for optional professional photos/videos or extra safety equipment beyond the standard package.",
      },
    ],
  },
  {
    title: "Safety & Requirements",
    icon: "🛡️",
    items: [
      {
        question: "What safety measures are in place during training?",
        answer: "Every session has professional marshals, medical crew and ambulance on standby, strict safety briefings, FMSCI-certified coaches supervising, properly maintained track bikes, skill-based grouping, comprehensive insurance, and immediate incident response protocols.",
      },
      {
        question: "What happens if I crash or have an accident?",
        answer: "Our medical team provides immediate assistance, ambulance is always on standby. All participants are covered by insurance. Our coaches will help you analyze what happened and prevent future incidents. Crashes are a learning opportunity in our supportive environment.",
      },
      {
        question: "Is track riding dangerous?",
        answer: "Track riding is actually safer than street riding when done properly. On the track there's no traffic, proper runoff areas, professional medical support, and expert coaching. With proper gear and instruction, track riding is extremely safe.",
      },
      {
        question: "What safety gear do I need to bring?",
        answer: "We provide all essential safety gear as part of training packages. For Open Track Days, you need your own full racing suit, full-face helmet with valid certification, riding boots, and full-finger gloves. Back protectors are highly recommended.",
      },
    ],
  },
  {
    title: "Training & Progression",
    icon: "📈",
    items: [
      {
        question: "How long does each training program take?",
        answer: "Level 1 & 2 Foundation is a 4-day program (2 days per level). Level 3 & 4 Advanced is a 2-day program. Superbike School is an intensive 1-day program. One-on-One Coaching is a full day but customizable. Open Track Days run 8 AM to 5 PM.",
      },
      {
        question: "What will I learn in Level 1 & 2 Foundation?",
        answer: "Level 1 & 2 Foundation covers proper body positioning, braking techniques, cornering and racing lines, track safety protocols, bike control at speed, mental preparation, trail braking, and race craft introduction. You'll receive FMSCI Level 1 & 2 certification upon completion.",
      },
      {
        question: "Do I need to complete levels in sequence?",
        answer: "Yes for structured programs. You must complete Level 1 & 2 Foundation before Level 3 & 4 Advanced. This ensures foundational skills and maintains safety. Superbike School and One-on-One Coaching have more flexible entry requirements.",
      },
      {
        question: "Can I become a professional racer through your programs?",
        answer: "Absolutely! Our training takes riders from beginners to competitive racers. Many students compete nationally — 47 have become national champions. After completing Level 1 & 2 Foundation and Level 3 & 4 Advanced, you'll have skills for racing competitions.",
      },
    ],
  },
  {
    title: "Facilities & Logistics",
    icon: "🏟️",
    items: [
      {
        question: "Where is Mad Rabbit Racing located?",
        answer: "Our primary training facility is at Sv no: 26, Mylapanahaili Village, Hesaraghatta Hobali, Shivakote Post, Bengaluru - 560089. Contact us for directions and detailed location information.",
      },
      {
        question: "What amenities are available at the track?",
        answer: "Facilities include dedicated paddock area with shaded seating, changing rooms, secure storage, cafeteria, medical center, motorcycle parking, spectator viewing areas, Wi-Fi, and professional photography areas.",
      },
      {
        question: "Can family and friends watch me ride?",
        answer: "Yes! Spectators are welcome in designated viewing areas. They must sign a waiver and follow safety guidelines. We also offer photo packages to capture your best moments.",
      },
      {
        question: "Is food provided during training?",
        answer: "Yes, all multi-day programs include lunch and refreshments with vegetarian and non-vegetarian options. Dietary restrictions can be accommodated if informed during booking.",
      },
    ],
  },
  {
    title: "Technical Questions",
    icon: "🔧",
    items: [
      {
        question: "What motorcycles are used for training?",
        answer: "We maintain a fleet of track-ready motorcycles: Level 1 & 2 Foundation uses 150-250cc bikes, Level 3 & 4 Advanced uses 300-400cc machines, Superbike School uses 600-1000cc superbikes. All bikes are regularly serviced and inspected.",
      },
      {
        question: "Can I use my own bike for training programs?",
        answer: "For structured programs (Level 1 & 2 Foundation, Level 3 & 4 Advanced), we require our provided training bikes for safety. For Open Track Days, you must bring your own bike. One-on-One Coaching offers flexibility for either.",
      },
      {
        question: "What technical requirements does my bike need for Open Track Days?",
        answer: "Valid registration/insurance, no fluid leaks, good tires (70%+ tread), working brakes, lights taped over, and must pass our pre-track technical inspection.",
      },
    ],
  },
];

const ResourcesFAQ = () => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const toggleItem = (catIdx: number, itemIdx: number) => {
    const key = `${catIdx}-${itemIdx}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const matchesSearch = (item: FAQItem) =>
    searchQuery === "" ||
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase());

  return (
    <section id="faq" className="py-16 md:py-24 bg-dark-gray scroll-mt-24">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">FAQ</p>
          <h2 className="text-white mb-4">
            Your Questions <span className="text-gradient-gold">Answered</span>
          </h2>
          <p className="font-body text-steel-gray max-w-2xl mx-auto">
            Everything you need to know about getting started with motorcycle track racing
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-medium-gray" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="premium-input pl-12"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqData.map((category, catIdx) => {
            const visibleItems = category.items.filter(matchesSearch);
            if (visibleItems.length === 0) return null;

            return (
              <div key={category.title} className="mb-10">
                <h3 className="font-heading font-semibold text-xl text-white mb-4 pb-3 border-b border-racing-gold/20 flex items-center gap-3">
                  <span>{category.icon}</span> {category.title}
                </h3>
                <div className="space-y-2">
                  {category.items.map((item, itemIdx) => {
                    if (!matchesSearch(item)) return null;
                    const key = `${catIdx}-${itemIdx}`;
                    const isOpen = openItems[key];

                    return (
                      <div key={itemIdx} className="bg-light-gray rounded-xl border border-white/[0.08] overflow-hidden">
                        <button
                          onClick={() => toggleItem(catIdx, itemIdx)}
                          className="w-full flex items-center justify-between p-4 text-left group"
                        >
                          <span className={`font-heading font-semibold text-sm sm:text-base transition-colors ${isOpen ? "text-electric-cyan" : "text-white group-hover:text-electric-cyan"}`}>
                            {item.question}
                          </span>
                          <ChevronDown className={`w-5 h-5 text-medium-gray flex-shrink-0 ml-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="px-4 pb-4">
                                <p className="font-body text-steel-gray text-sm leading-relaxed">{item.answer}</p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-steel-gray mb-4">Still have questions? Our team is here to help</p>
          <Link to="/contact" className="btn-primary text-sm">Contact Us</Link>
        </div>
      </div>
    </section>
  );
};

export default ResourcesFAQ;
