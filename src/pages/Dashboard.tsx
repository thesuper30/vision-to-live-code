import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { CalendarPlus, History, UserCog, HelpCircle, LogOut } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const quickActions = [
  {
    title: "Book Session",
    description: "Pick a date from the 2026–2027 activities calendars",

    icon: CalendarPlus,
    to: "/book-session",
    primary: true,
  },
  {
    title: "View History",
    description: "See your past registrations",
    to: "/booking-history",
    icon: History,
  },
  {
    title: "Update Profile",
    description: "Edit your personal details",
    to: "/profile",
    icon: UserCog,
  },
  {
    title: "Get Help",
    description: "Contact support or FAQ",
    to: "/contact",
    icon: HelpCircle,
  },
];

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const displayName =
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Rider";
  const initials = displayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-racing-gold/20 border-2 border-racing-gold flex items-center justify-center">
                <span className="font-heading font-bold text-racing-gold text-lg">
                  {initials}
                </span>
              </div>
              <div>
                <h1 className="font-heading font-bold text-2xl text-foreground">
                  Welcome back, {displayName}!
                </h1>
                <p className="text-muted-foreground text-sm">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors text-sm font-heading font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.to}
                className={`group rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  action.primary
                    ? "bg-racing-gold/10 border-racing-gold/30 hover:border-racing-gold"
                    : "bg-card border-border hover:border-racing-gold/30"
                }`}
              >
                <action.icon
                  className={`w-8 h-8 mb-4 ${
                    action.primary ? "text-racing-gold" : "text-electric-cyan"
                  }`}
                />
                <h3 className="font-heading font-bold text-foreground mb-1">
                  {action.title}
                </h3>
                <p className="text-muted-foreground text-sm">{action.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
