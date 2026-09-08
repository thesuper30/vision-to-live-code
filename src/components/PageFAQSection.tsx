import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

interface PageFAQSectionProps {
  faqs: FAQItem[];
  title?: string;
}

const PageFAQSection = ({ faqs, title = "Frequently Asked Questions" }: PageFAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-dark-gray">
      <div className="racing-container max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">
            <span className="text-racing-gold">FAQs</span>
          </h2>
          <p className="font-body text-steel-gray">{title}</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-light-gray rounded-xl border border-white/[0.08] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <span
                    className={`font-heading font-semibold text-sm sm:text-base transition-colors ${
                      isOpen ? "text-racing-gold" : "text-white group-hover:text-racing-gold"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-medium-gray flex-shrink-0 ml-3 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5">
                        <p className="font-body text-steel-gray text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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

export default PageFAQSection;
