import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const RefundPolicy = () => {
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
              Mad Rabbit Racing — <span className="text-racing-gold">Refund Policy</span>
            </h1>
            <p className="text-medium-gray text-sm mb-10">Effective Date: March 26, 2026 | Website: www.madrabbitracing.com</p>

            <div className="prose prose-lg max-w-none text-racing-black/80 space-y-8">
              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">Overview</h2>
                <p>At Mad Rabbit Racing, we understand that plans can change. This Refund Policy outlines the conditions under which you may request a refund or reschedule for racing event bookings made through www.madrabbitracing.com. Please read this policy carefully before completing your booking.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">Refund Summary</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-racing-black text-white">
                      <tr>
                        <th className="px-4 py-3 text-left font-heading">Cancellation Timing</th>
                        <th className="px-4 py-3 text-left font-heading">Refund Amount</th>
                        <th className="px-4 py-3 text-left font-heading">Processing Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr><td className="px-4 py-3">7 or more days before event</td><td className="px-4 py-3">100% Full Refund</td><td className="px-4 py-3">5–7 business days</td></tr>
                      <tr className="bg-gray-50"><td className="px-4 py-3">3–6 days before event</td><td className="px-4 py-3">50% Refund</td><td className="px-4 py-3">5–7 business days</td></tr>
                      <tr><td className="px-4 py-3">Less than 48 hours before event</td><td className="px-4 py-3">No Refund (Reschedule only)</td><td className="px-4 py-3">N/A</td></tr>
                      <tr className="bg-gray-50"><td className="px-4 py-3">Event cancelled by Mad Rabbit Racing</td><td className="px-4 py-3">100% Full Refund or Free Reschedule</td><td className="px-4 py-3">5–7 business days</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">1. Full Refund — 7 or More Days Before Event</h2>
                <p>If you cancel your booking 7 or more days before the scheduled event date, you are entitled to a full 100% refund of the amount paid. Refunds will be credited back to your original payment method within 5–7 business days.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">2. Partial Refund — 3 to 6 Days Before Event</h2>
                <p>Cancellations made between 3 and 6 days before the event date are eligible for a 50% refund of the booking amount. The remaining 50% is non-refundable to cover operational and administrative costs incurred in preparation for the event.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">3. No Refund — Less Than 48 Hours Before Event</h2>
                <p>Cancellations made within 48 hours of the event start time are not eligible for a monetary refund. However, in this case, you may request a one-time reschedule to a future event of equal or lesser value, subject to availability.</p>
                <p>To request a reschedule, contact us at least 12 hours before the event at support@madrabbitracing.com.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">4. Event Cancelled by Mad Rabbit Racing</h2>
                <p>If Mad Rabbit Racing cancels an event for any reason — including but not limited to weather conditions, venue issues, safety concerns, or force majeure — you will be offered:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>A full 100% refund to your original payment method, OR</li>
                  <li>A free reschedule to a future event of your choice (subject to availability).</li>
                </ul>
                <p>We will notify you as early as possible via the email address registered on your account. Refunds in this case will be processed within 5–7 business days.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">5. No-Show Policy</h2>
                <p>Participants who do not attend the event and have not contacted us in advance will be treated as a no-show. No-shows are not eligible for refunds or rescheduling.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">6. How to Request a Refund</h2>
                <p>To initiate a refund or reschedule request:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Log in to your account at www.madrabbitracing.com</li>
                  <li>Navigate to 'My Bookings' and select the relevant event</li>
                  <li>Click 'Request Cancellation / Refund' and follow the prompts</li>
                  <li>Alternatively, email us at support@madrabbitracing.com with your booking reference number</li>
                </ul>
                <p>Our team will review and respond to your request within 2 business days.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">7. Refund Processing</h2>
                <p>All approved refunds are returned to the original payment method used at the time of booking. We do not issue refunds via cash, cheque, or alternative payment methods. Processing times may vary depending on your bank or card issuer.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">8. Non-Refundable Items</h2>
                <p>The following are non-refundable under all circumstances:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Convenience fees or booking processing fees charged at checkout</li>
                  <li>Any add-on purchases (merchandise, equipment hire, etc.) unless the event is cancelled by Mad Rabbit Racing</li>
                  <li>Bookings made using promotional codes or discounted rates (unless otherwise stated)</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">9. Special Circumstances</h2>
                <p>We understand that exceptional situations can arise (medical emergencies, bereavement, etc.). If you are unable to attend an event due to such circumstances, please contact us at support@madrabbitracing.com with relevant documentation. We will review these on a case-by-case basis and aim to find a fair resolution.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">10. Changes to This Policy</h2>
                <p>Mad Rabbit Racing reserves the right to update this Refund Policy at any time. Changes will be published on this page with an updated effective date. Bookings made prior to any policy change will be honoured under the policy in effect at the time of booking.</p>
              </section>

              <section>
                <h2 className="font-heading font-bold text-xl text-racing-black">11. Contact Us</h2>
                <p>Email: <a href="mailto:support@madrabbitracing.com" className="text-electric-cyan hover:underline">support@madrabbitracing.com</a></p>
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

export default RefundPolicy;
