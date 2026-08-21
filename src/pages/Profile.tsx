import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Profile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast({ title: "Password too short", description: "Use at least 8 characters.", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Passwords don't match", variant: "destructive" });
      return;
    }
    setPwLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPwLoading(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setNewPassword("");
      setConfirmPassword("");
      toast({ title: "Password updated!" });
    }
  };


  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setFullName(data.full_name || "");
          setPhone(data.phone || "");
        }
      });
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName, phone })
      .eq("user_id", user.id);
    setLoading(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Profile updated!" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24 px-4">
        <div className="max-w-lg mx-auto">
          <h1 className="font-heading font-bold text-3xl text-foreground mb-8">
            Your <span className="text-racing-gold">Profile</span>
          </h1>
          <form onSubmit={handleSave} className="space-y-5 bg-card border border-border rounded-xl p-8">
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Email</label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-muted-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50"
                placeholder="10-digit mobile number"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3 rounded-xl hover:bg-racing-gold/90 transition-colors disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </form>

          <form
            onSubmit={handleChangePassword}
            className="space-y-5 bg-card border border-border rounded-xl p-8 mt-6"
          >
            <h2 className="font-heading font-bold text-foreground uppercase text-sm">Change Password</h2>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-foreground mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-racing-gold/50"
                placeholder="Confirm new password"
              />
            </div>
            <button
              type="submit"
              disabled={pwLoading}
              className="w-full bg-racing-gold text-racing-black font-heading font-bold uppercase py-3 rounded-xl hover:bg-racing-gold/90 transition-colors disabled:opacity-50"
            >
              {pwLoading ? "Updating..." : "Change Password"}
            </button>
          </form>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default Profile;
