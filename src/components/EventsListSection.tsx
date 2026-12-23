import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ActivitiesCalendar from "@/components/ActivitiesCalendar";
import { madRidesCalendar, upcomingActivities } from "@/lib/activitiesCalendar";

const EventsListSection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-racing-black">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Don't Miss Out
          </p>
          <h2 className="text-white mb-4">
            Upcoming <span className="text-racing-gold">Events</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Book your spot in our next training sessions. Limited seats available.
          </p>
        </div>

        <ActivitiesCalendar events={upcomingActivities(madRidesCalendar).slice(0, 3)} />

        <div className="text-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold text-sm uppercase hover:underline"
          >
            View All Events & Calendar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventsListSection;
