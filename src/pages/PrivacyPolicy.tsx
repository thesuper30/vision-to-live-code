import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { document.head.removeChild(meta); };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="racing-container max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm">
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-racing-black mb-2">
              Mad Rabbit Racing — <span className="text-racing-gold">Privacy Policy</span>
            </h1>
            <p className="text-medium-gray text-sm mb-10">Effective Date: March 26, 2026 | Website: www.madrabbitracing.com</p>

            <div className="prose prose-lg max-w-none text-racing-black/80 space-y-8">
              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">1. Introduction</h2>
                <p>Mad Rabbit Racing ("we", "us", or "our") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your data when you visit www.madrabbitracing.com or register for our racing events.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">2. Information We Collect</h2>
                <p>We collect the following types of personal information:</p>
                <h3 className="font-heading font-semibold text-lg text-racing-black">Account Registration</h3>
                <p>Full name, email address, phone number, date of birth (for age verification for events), username and password.</p>
                <h3 className="font-heading font-semibold text-lg text-racing-black">Bookings & Payments</h3>
                <p>Billing name and address, payment card details (processed securely via our payment gateway — we do not store raw card data), transaction history and booking reference numbers.</p>
                <h3 className="font-heading font-semibold text-lg text-racing-black">Contact Forms</h3>
                <p>Name, email, and message content submitted through enquiry forms.</p>
                <h3 className="font-heading font-semibold text-lg text-racing-black">Automatically Collected Data</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>IP address and browser type</li>
                  <li>Pages visited and time spent on Site</li>
                  <li>Device type and operating system</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">3. How We Use Your Information</h2>
                <p>We use your personal information to:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Process event registrations and booking confirmations</li>
                  <li>Handle payments and send receipts</li>
                  <li>Communicate event updates, changes, or cancellations</li>
                  <li>Respond to enquiries submitted via contact forms</li>
                  <li>Maintain and improve the security and functionality of our Site</li>
                  <li>Send promotional communications (only with your consent)</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">4. Legal Basis for Processing</h2>
                <p>We process your personal data based on:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Contract performance</strong> — to fulfil your event booking</li>
                  <li><strong>Legitimate interests</strong> — to maintain and improve our services</li>
                  <li><strong>Legal obligation</strong> — to comply with applicable laws</li>
                  <li><strong>Consent</strong> — for marketing communications (you may withdraw at any time)</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">5. Payment Security</h2>
                <p>All payment transactions on our Site are processed through a secure, PCI-DSS compliant payment gateway. We do not store your full payment card details on our servers. Your payment data is encrypted using SSL/TLS technology.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">6. Sharing Your Information</h2>
                <p>We do not sell or rent your personal data. We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Payment processors to complete transactions</li>
                  <li>Event co-organisers who need participant details for safety and logistics</li>
                  <li>IT and hosting service providers who support our Site</li>
                  <li>Legal authorities if required by law</li>
                </ul>
                <p>All third parties are required to handle your data in accordance with applicable privacy laws.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">7. Data Retention</h2>
                <p>We retain your personal data only as long as necessary to fulfil the purposes described in this policy, or as required by law. Account data is retained for the duration of your active account. Transaction records may be retained for up to 7 years for tax and legal compliance.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">8. Your Rights</h2>
                <p>Under applicable data protection laws, you have the right to:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Access the personal data we hold about you</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data (subject to legal obligations)</li>
                  <li>Withdraw consent for marketing communications at any time</li>
                  <li>Lodge a complaint with your local data protection authority</li>
                </ul>
                <p>To exercise any of these rights, contact us at <a href="mailto:info@madrabbitracing.co.in" className="text-electric-cyan hover:underline">info@madrabbitracing.co.in</a>.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">9. Cookies</h2>
                <p>We use cookies to enhance your browsing experience. Cookies help us remember your preferences, analyse site traffic, and deliver relevant content. You can control cookie settings through your browser. Disabling cookies may affect some Site functionality.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">10. Children's Privacy</h2>
                <p>Our Site is not directed at children under the age of 13. We do not knowingly collect personal data from children. If you believe a child has provided us with personal information, please contact us and we will promptly delete it.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">11. Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">12. Contact Us</h2>
                <p>Email: <a href="mailto:info@madrabbitracing.co.in" className="text-electric-cyan hover:underline">info@madrabbitracing.co.in</a></p>
                <p>Website: <a href="https://www.madrabbitracing.com" className="text-electric-cyan hover:underline">www.madrabbitracing.com</a></p>
              </section>

              <p className="text-sm text-medium-gray pt-4">© {new Date().getFullYear()} Mad Rabbit Racing. All rights reserved.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
