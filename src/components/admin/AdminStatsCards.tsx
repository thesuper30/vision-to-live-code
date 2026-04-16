import { CalendarDays, Users, FileText, IndianRupee, TrendingUp, Clock } from "lucide-react";

interface StatsProps {
  registrations: any[];
  events: any[];
  users: any[];
}

const AdminStatsCards = ({ registrations, events, users }: StatsProps) => {
  const totalRevenue = registrations.reduce((sum, r) => sum + (r.amount_paid || 0), 0);
  const paidCount = registrations.filter((r) => r.payment_status === "paid").length;
  const pendingCount = registrations.filter((r) => r.approval_status === "pending").length;
  const upcomingEvents = events.filter((e) => new Date(e.start_date) > new Date()).length;

  const cards = [
    { label: "Total Registrations", value: registrations.length, icon: FileText, color: "text-racing-gold" },
    { label: "Revenue Collected", value: `₹${totalRevenue.toLocaleString("en-IN")}`, icon: IndianRupee, color: "text-green-400" },
    { label: "Paid", value: paidCount, icon: TrendingUp, color: "text-green-400" },
    { label: "Pending Approval", value: pendingCount, icon: Clock, color: "text-yellow-400" },
    { label: "Upcoming Events", value: upcomingEvents, icon: CalendarDays, color: "text-blue-400" },
    { label: "Total Users", value: users.length, icon: Users, color: "text-purple-400" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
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
