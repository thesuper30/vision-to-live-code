import { CalendarDays, FileText, IndianRupee, TrendingUp, Clock, BookOpen } from "lucide-react";

interface StatsProps {
  registrations: any[];
  events: any[];
  users: any[];
  courses: any[];
}

const AdminStatsCards = ({ registrations, events, users, courses }: StatsProps) => {
  const totalRevenue = registrations.reduce((sum, r) => sum + (r.amount_paid || 0), 0);
  const paidCount = registrations.filter((r) => r.payment_status === "paid").length;
  const pendingCount = registrations.filter((r) => r.payment_status === "pending").length;
  const now = new Date();
  const upcomingEvents = events.filter((e) => !e.is_archived && new Date(e.start_date) > now).length;
  const upcomingCourses = courses.filter((c) => !c.is_archived && new Date(c.batch_start_date) > now).length;
  const totalCourses = courses.filter((c) => !c.is_archived).length;

  const cards = [
    { label: "Total Registrations", value: registrations.length, icon: FileText, color: "text-racing-gold" },
    { label: "Revenue Collected", value: `₹${totalRevenue.toLocaleString("en-IN")}`, icon: IndianRupee, color: "text-green-400" },
    { label: "Paid", value: paidCount, icon: TrendingUp, color: "text-green-400" },
    { label: "Pending Transactions", value: pendingCount, icon: Clock, color: "text-yellow-400" },
    { label: "Upcoming Events", value: upcomingEvents, icon: CalendarDays, color: "text-blue-400" },
    { label: "Total Courses", value: totalCourses, icon: BookOpen, color: "text-purple-400" },
    { label: "Upcoming Courses", value: upcomingCourses, icon: BookOpen, color: "text-cyan-400" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
      {cards.map((c) => (
        <div key={c.label} className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <c.icon className={`w-4 h-4 ${c.color}`} />
            <span className="text-xs text-muted-foreground">{c.label}</span>
          </div>
          <p className={`text-xl font-bold font-stat ${c.color}`}>{c.value}</p>
        </div>
      ))}
    </div>
  );
};

export default AdminStatsCards;
