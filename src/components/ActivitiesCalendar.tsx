import { Link } from "react-router-dom";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { activityEnquiryLink, formatActivityDates, type CalendarActivity } from "@/lib/activitiesCalendar";

const ActivitiesCalendar = ({ events }: { events: CalendarActivity[] }) => (
  <div className="space-y-4 max-w-4xl mx-auto mb-10">
    {events.map((event) => (
      <article key={event.id} className="bg-light-gray rounded-xl p-5 border border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-racing-gold text-racing-black text-xs font-heading font-bold uppercase">{event.program}</span>
              <span className="text-xs text-electric-cyan border border-electric-cyan/30 px-3 py-1 rounded-full">{event.status}</span>
            </div>
            <h3 className="font-heading font-bold text-lg text-white mb-3">{event.title}</h3>
            <div className="flex items-center gap-2 text-racing-gold font-heading font-bold text-xl mb-2"><Calendar className="w-5 h-5" />{formatActivityDates(event.start_date, event.end_date)}</div>
            <div className="flex items-center gap-2 text-sm text-steel-gray"><MapPin className="w-4 h-4 text-electric-cyan shrink-0" />{event.location}</div>
            {event.description && <p className="text-sm text-steel-gray mt-3 max-w-2xl">{event.description}</p>}
          </div>
          <Link to={activityEnquiryLink(event)} className="inline-flex items-center justify-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-5 py-3 rounded-lg">Enquire About Event <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </article>
    ))}
    {events.length === 0 && <p className="text-center text-steel-gray">New dates will be announced soon.</p>}
  </div>
);

export default ActivitiesCalendar;