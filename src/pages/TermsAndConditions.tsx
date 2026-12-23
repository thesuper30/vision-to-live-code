import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsAndConditions = () => {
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
              Mad Rabbit Racing — <span className="text-racing-gold">Terms & Conditions</span>
            </h1>
            <p className="text-medium-gray text-sm mb-10">Effective Date: March 26, 2026 | Website: www.madrabbitracing.com</p>

            <div className="prose prose-lg max-w-none text-racing-black/80 space-y-8">
              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">1. Acceptance of Terms</h2>
                <p>By accessing or using the Mad Rabbit Racing website at www.madrabbitracing.com ("Site"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, please do not use our Site. These Terms apply to all visitors, users, and registered accounts.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">2. About Our Services</h2>
                <p>Mad Rabbit Racing provides a platform for browsing, registering, and booking racing events. Our services include event listings, participant registration, booking confirmation, and account management for users who wish to take part in organised racing activities.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">3. User Accounts</h2>
                <p>To book or register for events, you must create an account. You agree to:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Provide accurate, current, and complete information during registration</li>
                  <li>Maintain the confidentiality of your password and account credentials</li>
                  <li>Notify us immediately of any unauthorised use of your account</li>
                  <li>Accept responsibility for all activities that occur under your account</li>
                </ul>
                <p>We reserve the right to suspend or terminate accounts that violate these Terms.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">4. Event Bookings & Payments</h2>
                <p>When you book a racing event through our Site:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>All bookings are subject to availability and confirmation</li>
                  <li>Payments are processed securely at the time of booking</li>
                  <li>Booking confirmations will be sent to the email address on your account</li>
                  <li>Prices are listed in Indian Rupees (INR) unless stated otherwise</li>
                  <li>Mad Rabbit Racing reserves the right to modify event pricing at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">5. Cancellations & Refunds</h2>
                <p>Cancellation and refund eligibility depends on the specific event policy. Please review the event details page before booking. Mad Rabbit Racing is not liable for cancellations due to circumstances beyond our control, including weather conditions, venue issues, or force majeure events.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">6. Participant Conduct & Safety</h2>
                <p>All event participants must:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Follow all safety guidelines issued by event organisers and marshals</li>
                  <li>Use appropriate safety equipment as required for the event</li>
                  <li>Comply with all applicable racing rules and regulations</li>
                  <li>Refrain from reckless, dangerous, or unsportsmanlike behaviour</li>
                </ul>
                <p>Mad Rabbit Racing reserves the right to disqualify or remove any participant who poses a safety risk or violates these conduct standards without refund.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">7. Assumption of Risk & Liability Waiver</h2>
                <p>Racing activities involve inherent risks, including but not limited to physical injury, property damage, or death. By registering for any event, you acknowledge these risks and voluntarily assume full responsibility for your participation.</p>
                <p>To the fullest extent permitted by applicable law, Mad Rabbit Racing, its directors, employees, affiliates, and event partners shall not be liable for any direct, indirect, incidental, or consequential damages arising from your participation in events or use of this Site.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">8. Intellectual Property</h2>
                <p>All content on this Site — including the Mad Rabbit Racing name, logo, text, images, event materials, and design — is the property of Mad Rabbit Racing and is protected by applicable intellectual property laws. You may not reproduce, distribute, or use our content without prior written permission.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">9. Third-Party Links</h2>
                <p>Our Site may contain links to third-party websites. These are provided for convenience only. We do not endorse or take responsibility for the content, policies, or practices of any third-party site.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">10. Modifications to Terms</h2>
                <p>Mad Rabbit Racing reserves the right to update these Terms at any time. Changes will be posted on this page with an updated effective date. Continued use of the Site after changes are posted constitutes your acceptance of the revised Terms.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">11. Governing Law</h2>
                <p>These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts located in Karnataka, India.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">12. Contact Us</h2>
                <p>Email: <a href="mailto:info@madrabbitracing.co.in" className="text-electric-cyan hover:underline">info@madrabbitracing.co.in</a></p>
                <p>Website: <a href="https://www.madrabbitracing.com" className="text-electric-cyan hover:underline">www.madrabbitracing.com</a></p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
