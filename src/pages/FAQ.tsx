import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQCategory = {
  title: string;
  items: FAQItem[];
};

const faqData: FAQCategory[] = [
  {
    title: "General Questions",
    items: [
      {
        question: "What is Mad Rabbit Racing?",
        answer: "Mad Rabbit Racing is India's premier motorcycle track racing academy. We offer professional training programs from beginner to advanced levels, helping riders develop their skills in a safe, controlled environment on professional racing circuits.",
      },
      {
        question: "Who can join Mad Rabbit Racing?",
        answer: "Anyone aged 16 and above with a valid two-wheeler license can join our programs. Beginners are welcome! Our Level 1 & 2 program is specifically designed for first-time track riders with no prior experience required.",
      },
      {
        question: "Do I need my own motorcycle?",
        answer: "No! For most programs, we provide track-ready motorcycles as part of the package. If you prefer to bring your own bike (BYOB), that's also an option. Superbike School requires you to bring your own superbike.",
      },
      {
        question: "What are the age requirements?",
        answer: "Minimum age is 16 years with parental consent. For corporate programs, participants must be 18+ with valid driving licenses. There's no upper age limit – we've trained riders in their 60s!",
      },
      {
        question: "Is it safe for beginners?",
        answer: "Absolutely! Safety is our top priority. We have comprehensive safety briefings, professional marshals, on-track ambulance, medical team on standby, and progressive training that builds skills gradually. Our incident rate is among the lowest in the industry.",
      },
    ],
  },
  {
    title: "Programs & Training",
    items: [
      {
        question: "What's the difference between Level 1, 2, and 3?",
        answer: "Level 1 & 2 (combined 2-day program) covers fundamentals: track etiquette, body positioning, braking, and basic cornering. Level 3 is for certified graduates and covers advanced racing techniques: race starts, overtaking, racecraft, and competition preparation.",
      },
      {
        question: "How long are the training sessions?",
        answer: "Most programs are 2-day intensive courses (8 AM - 5 PM each day). One-on-One coaching is flexible and can be scheduled as single sessions. Open Track Days are typically single-day events.",
      },
      {
        question: "What happens if it rains during training?",
        answer: "Light rain: Training continues with modified safety protocols and wet-weather techniques. Heavy rain: Sessions may be postponed for safety. We'll reschedule affected sessions at no extra cost.",
      },
      {
        question: "Can I get a refund if I can't attend?",
        answer: "Yes, with conditions. Cancellations 14+ days before: Full refund minus processing fee. 7-14 days: 50% refund or full credit for future session. Less than 7 days: Credit for future session only. Medical emergencies are handled case-by-case.",
      },
      {
        question: "Is the FMSCI certificate recognized?",
        answer: "Yes! Our certification is officially recognized by the Federation of Motor Sports Clubs of India (FMSCI). This certificate is accepted for racing license applications and proves you've completed accredited track training.",
      },
    ],
  },
  {
    title: "Logistics & Equipment",
    items: [
      {
        question: "What should I bring to the session?",
        answer: "Required: Valid ID, driving license, comfortable athletic wear. We provide: Helmet, racing suit (if rented), gloves, boots. Recommended: Sunscreen, water bottle, change of clothes, personal hygiene items.",
      },
      {
        question: "Is riding gear included?",
        answer: "Helmets are provided for all participants. Full racing gear (suit, boots, gloves) can be rented for ₹2,000-3,000/day. We recommend bringing your own helmet and gloves if you have them.",
      },
      {
        question: "Do you provide accommodation?",
        answer: "Accommodation is not included in the program fee. However, we can recommend partner hotels near each venue with special rates for our participants. Contact us for recommendations.",
      },
      {
        question: "How do I reach the track locations?",
        answer: "Detailed directions with GPS coordinates are sent in your booking confirmation email. We can also arrange group transportation from city centers for groups of 5+ at additional cost.",
      },
    ],
  },
  {
    title: "Safety & Medical",
    items: [
      {
        question: "What safety measures are in place?",
        answer: "Comprehensive measures include: Pre-ride safety briefings, professional track marshals at all corners, on-track ambulance, certified medical team, air-fence barriers at critical points, and constant radio communication.",
      },
      {
        question: "What if I crash during training?",
        answer: "Our medical team provides immediate first aid. Minor crashes: Assessment and clearance to continue if safe. Major incidents: Transportation to nearest hospital. We strongly recommend personal accident insurance.",
      },
      {
        question: "Is there insurance coverage?",
        answer: "Basic medical coverage is included for on-track incidents. However, we strongly recommend purchasing additional personal accident and medical insurance before attending. Bike damage is the rider's responsibility unless using our rental bikes.",
      },
      {
        question: "Can I participate with a medical condition?",
        answer: "Disclose all medical conditions in your registration form. Conditions like epilepsy, heart conditions, or recent surgeries may require medical clearance. We'll review each case individually to ensure your safety.",
      },
    ],
  },
];

const FAQ = () => {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-4 h-4" />
              FAQ
            </div>
            <h1 className="text-white mb-6">
              QUESTIONS <span className="text-gradient-cyan">& ANSWERS</span>
            </h1>
            <p className="font-body text-xl text-steel-gray/80 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about our training programs, safety protocols, and what to expect.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container max-w-4xl">
            {faqData.map((category, categoryIndex) => (
              <div key={category.title} className="mb-12">
                <h3 className="font-heading font-bold text-2xl text-racing-black mb-6 pb-4 border-b-2 border-racing-gold/30">
                  {category.title}
                </h3>

                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => {
                    const key = `${categoryIndex}-${itemIndex}`;
                    const isOpen = openItems[key];

                    return (
                      <div
                        key={itemIndex}
                        className="bg-white rounded-xl border border-steel-gray/10 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md"
                      >
                        <button
                          onClick={() => toggleItem(categoryIndex, itemIndex)}
                          className="w-full flex items-center justify-between p-5 text-left group"
                        >
                          <span
                            className={`font-heading font-semibold text-lg transition-colors ${
                              isOpen ? "text-electric-cyan" : "text-racing-black group-hover:text-electric-cyan"
                            }`}
                          >
                            {item.question}
                          </span>
                          <span
                            className={`flex-shrink-0 ml-4 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                              isOpen ? "bg-electric-cyan text-white" : "bg-light-gray text-racing-black"
                            }`}
                          >
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5" />
                            ) : (
                              <ChevronDown className="w-5 h-5" />
                            )}
                          </span>
                        </button>

                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                          }`}
                        >
                          <div className="px-5 pb-5">
                            <p className="font-body text-medium-gray leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10 text-center">
            <h2 className="text-white mb-6">
              STILL HAVE <span className="text-gradient-cyan">QUESTIONS?</span>
            </h2>
            <p className="font-body text-lg text-steel-gray/80 max-w-xl mx-auto mb-8 leading-relaxed">
              Can't find what you're looking for? Our team is ready to help you with any specific queries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                Contact Us
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;