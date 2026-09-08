import { useState } from "react";
import { ChevronDown, Search, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

type FAQItem = { question: string; answer: string };
type FAQCategory = { title: string; icon: string; items: FAQItem[] };

interface ProgramFAQSectionProps {
  faqData: FAQCategory[];
  programName?: string;
}

const ProgramFAQSection = ({ faqData, programName }: ProgramFAQSectionProps) => {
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
    <section id="faqs" className="py-16 md:py-24 bg-dark-gray scroll-mt-24">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">FAQ</p>
          <h2 className="text-white mb-4">
            Your Questions <span className="text-gradient-gold">Answered</span>
          </h2>
          {programName && (
            <p className="font-body text-steel-gray max-w-2xl mx-auto">
              Everything you need to know about {programName}
            </p>
          )}
        </div>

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

        <div className="text-center mt-12">
          <p className="text-steel-gray mb-4">For any other queries call</p>
          <a
            href="tel:+919148642590"
            className="inline-flex items-center gap-2 btn-primary text-sm"
          >
            <Phone className="w-4 h-4" />
            +91 91486 42590
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProgramFAQSection;
