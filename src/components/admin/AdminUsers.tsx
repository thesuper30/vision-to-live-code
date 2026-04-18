import { useState, useEffect } from "react";
import { Search, Download, Shield, UserCheck, UserX, ChevronDown, ChevronUp, CheckSquare, Square, Clock, Plus, X, MapPin, Monitor } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  is_active: boolean;
  created_at: string | null;
  last_sign_in_at: string | null;
}

interface UserRole {
  user_id: string;
  role: string;
}

interface ActivityLog {
  id: string;
  action: string;
  target_user_id: string | null;
  details: string | null;
  performed_by: string;
  created_at: string;
}

interface LoginRecord {
  id: string;
  ip_address: string | null;
  user_agent: string | null;
  city: string | null;
  country: string | null;
  region: string | null;
  created_at: string;
}

const ROLE_OPTIONS = ["admin", "moderator", "employee", "client", "user"] as const;
type AppRole = (typeof ROLE_OPTIONS)[number];

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-racing-red/15 text-racing-red border-racing-red/30",
  moderator: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  employee: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  client: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  user: "bg-muted text-muted-foreground border-border",
};

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [loginHistory, setLoginHistory] = useState<Record<string, LoginRecord[]>>({});
  const [loadingHistory, setLoadingHistory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [subTab, setSubTab] = useState<"users" | "logs">("users");
  const [bulkAction, setBulkAction] = useState("");
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [addingAdmin, setAddingAdmin] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [profilesRes, rolesRes, logsRes] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id, role"),
      supabase.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(100),
    ]);
    setUsers((profilesRes.data as UserProfile[]) || []);
    setRoles((rolesRes.data as UserRole[]) || []);
    setLogs((logsRes.data as ActivityLog[]) || []);
    setLoading(false);
  };

  const getUserRoles = (userId: string): string[] =>
    roles.filter((r) => r.user_id === userId).map((r) => r.role);

  const fetchLoginHistory = async (userId: string) => {
    if (loginHistory[userId]) return;
    setLoadingHistory(userId);
    const { data } = await supabase
      .from("login_history")
      .select("id, ip_address, user_agent, city, country, region, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10);
    setLoginHistory((prev) => ({ ...prev, [userId]: (data as LoginRecord[]) || [] }));
    setLoadingHistory(null);
  };

  const handleExpand = (profileId: string, userId: string) => {
    const next = expandedUser === profileId ? null : profileId;
    setExpandedUser(next);
    if (next) fetchLoginHistory(userId);
  };

  const parseDevice = (ua: string | null): string => {
    if (!ua) return "Unknown";
    if (/iPhone/i.test(ua)) return "iPhone";
    if (/iPad/i.test(ua)) return "iPad";
    if (/Android/i.test(ua)) return "Android";
    if (/Macintosh/i.test(ua)) return "Mac";
    if (/Windows/i.test(ua)) return "Windows";
    if (/Linux/i.test(ua)) return "Linux";
    return "Unknown";
  };

  const parseBrowser = (ua: string | null): string => {
    if (!ua) return "";
    if (/Edg\//i.test(ua)) return "Edge";
    if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) return "Chrome";
    if (/Firefox\//i.test(ua)) return "Firefox";
    if (/Safari\//i.test(ua)) return "Safari";
    return "";
  };

  const logActivity = async (action: string, targetUserId: string | null, details: string) => {
    if (!currentUser) return;
    await supabase.from("activity_logs").insert({
      action,
      target_user_id: targetUserId,
      details,
      performed_by: currentUser.id,
    });
  };

  const toggleRole = async (userId: string, role: AppRole) => {
    setUpdating(userId);
    const hasRole = getUserRoles(userId).includes(role);
    const targetUser = users.find((u) => u.user_id === userId);
    try {
      if (hasRole) {
        const { error } = await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", role);
        if (error) throw error;
        await logActivity("role_removed", userId, `Removed '${role}' role from ${targetUser?.full_name || userId}`);
        toast.success(`Removed ${role} role`);
      } else {
        const { error } = await supabase.from("user_roles").insert({ user_id: userId, role: role as any });
        if (error) throw error;
        await logActivity("role_assigned", userId, `Assigned '${role}' role to ${targetUser?.full_name || userId}`);
        toast.success(`Assigned ${role} role`);
      }
      await fetchData();
    } catch (err: any) {
      toast.error(err.message || "Failed to update role");
    }
    setUpdating(null);
  };

  const toggleActive = async (user: UserProfile) => {
    setUpdating(user.id);
    const newStatus = !user.is_active;
    try {
      const { error } = await supabase.from("profiles").update({ is_active: newStatus }).eq("id", user.id);
      if (error) throw error;
      await logActivity(newStatus ? "user_activated" : "user_deactivated", user.user_id, `${newStatus ? "Activated" : "Deactivated"} ${user.full_name || user.email || user.user_id}`);
      toast.success(newStatus ? "User activated" : "User deactivated");
      await fetchData();
    } catch (err: any) {
      toast.error(err.message || "Failed to update status");
    }
    setUpdating(null);
  };

  const handleAddAdmin = async () => {
    if (!newAdminEmail.trim()) {
      toast.error("Please enter an email address");
      return;
    }
    setAddingAdmin(true);
    try {
      // Find user by email in profiles
      const { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("user_id, full_name, email")
        .eq("email", newAdminEmail.trim())
        .maybeSingle();

      if (profileErr) throw profileErr;

      if (!profile) {
        toast.error("No user found with that email. They must sign up first.");
        setAddingAdmin(false);
        return;
      }

      // Check if already admin
      const existingRoles = getUserRoles(profile.user_id);
      if (existingRoles.includes("admin")) {
        toast.error("This user is already an admin");
        setAddingAdmin(false);
        return;
      }

      const { error } = await supabase.from("user_roles").insert({ user_id: profile.user_id, role: "admin" as any });
      if (error) throw error;

      await logActivity("role_assigned", profile.user_id, `Assigned 'admin' role to ${profile.full_name || profile.email}`);
      toast.success(`Admin role assigned to ${profile.full_name || profile.email}`);
      setNewAdminEmail("");
      setShowAddAdmin(false);
      await fetchData();
    } catch (err: any) {
      toast.error(err.message || "Failed to add admin");
    }
    setAddingAdmin(false);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((u) => u.id)));
    }
  };

  const executeBulkAction = async () => {
    if (!bulkAction || selected.size === 0) return;
    const targets = users.filter((u) => selected.has(u.id));
    setUpdating("bulk");

    try {
      if (bulkAction === "activate" || bulkAction === "deactivate") {
        const newStatus = bulkAction === "activate";
        for (const u of targets) {
          await supabase.from("profiles").update({ is_active: newStatus }).eq("id", u.id);
        }
        await logActivity(`bulk_${bulkAction}`, null, `${bulkAction === "activate" ? "Activated" : "Deactivated"} ${targets.length} users`);
        toast.success(`${targets.length} users ${bulkAction}d`);
      } else if (ROLE_OPTIONS.includes(bulkAction as any)) {
        for (const u of targets) {
          await supabase.from("user_roles").insert({ user_id: u.user_id, role: bulkAction as any }).select();
        }
        await logActivity("bulk_role_assign", null, `Assigned '${bulkAction}' role to ${targets.length} users`);
        toast.success(`Assigned ${bulkAction} to ${targets.length} users`);
      }
      setSelected(new Set());
      setBulkAction("");
      await fetchData();
    } catch (err: any) {
      toast.error(err.message || "Bulk action failed");
    }
    setUpdating(null);
  };

  const filtered = users.filter((u) => {
    const matchesSearch =
      !search ||
      u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.phone?.includes(search);
    const userRoles = getUserRoles(u.user_id);
    const matchesRole = roleFilter === "all" || userRoles.includes(roleFilter);
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && u.is_active) ||
      (statusFilter === "inactive" && !u.is_active);
    return matchesSearch && matchesRole && matchesStatus;
  });

  const exportCSV = () => {
    const headers = ["Name", "Email", "Phone", "Roles", "Status", "Last Login", "Joined"];
    const rows = filtered.map((u) => [
      u.full_name || "",
      u.email || "",
      u.phone || "",
      getUserRoles(u.user_id).join("; ") || "user",
      u.is_active ? "Active" : "Inactive",
      u.last_sign_in_at ? new Date(u.last_sign_in_at).toLocaleString("en-IN") : "Never",
      u.created_at ? new Date(u.created_at).toLocaleDateString("en-IN") : "",
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `users_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getProfileName = (userId: string) => {
    const p = users.find((u) => u.user_id === userId);
    return p?.full_name || p?.email || userId.slice(0, 8);
  };

  const formatTimeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d ago`;
    return new Date(date).toLocaleDateString("en-IN");
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex gap-4 border-b border-border mb-4">
        <button
          onClick={() => setSubTab("users")}
          className={`pb-2 text-sm font-heading font-semibold border-b-2 -mb-px transition-colors ${subTab === "users" ? "border-racing-gold text-racing-gold" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          User Management
        </button>
        <button
          onClick={() => setSubTab("logs")}
          className={`pb-2 text-sm font-heading font-semibold border-b-2 -mb-px transition-colors flex items-center gap-1.5 ${subTab === "logs" ? "border-racing-gold text-racing-gold" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          <Clock className="w-3.5 h-3.5" /> Activity Log
        </button>
      </div>

      {subTab === "logs" ? (
        <div className="space-y-2">
          {logs.length === 0 ? (
            <p className="text-sm text-muted-foreground py-10 text-center">No activity logged yet.</p>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 py-3 px-4 bg-card border border-border rounded-lg">
                <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                  log.action.includes("activated") ? "bg-green-400" :
                  log.action.includes("deactivated") ? "bg-red-400" :
                  log.action.includes("role") ? "bg-purple-400" :
                  "bg-racing-gold"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{log.details}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    by {getProfileName(log.performed_by)} · {formatTimeAgo(log.created_at)}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded flex-shrink-0">
                  {log.action}
                </span>
              </div>
            ))
          )}
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, email, or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
              />
            </div>
            <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold">
              <option value="all">All Roles</option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
              ))}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-racing-gold/10 text-racing-gold rounded-lg text-sm font-semibold hover:bg-racing-gold/20 transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
            <button onClick={() => setShowAddAdmin(true)} className="flex items-center gap-2 px-4 py-2 bg-racing-gold text-background rounded-lg text-sm font-bold hover:bg-racing-gold/90 transition-colors">
              <Plus className="w-4 h-4" /> Add Admin
            </button>
          </div>

          {/* Add Admin Modal */}
          {showAddAdmin && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-md">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading font-bold text-lg text-foreground">Add Admin</h2>
                  <button onClick={() => { setShowAddAdmin(false); setNewAdminEmail(""); }}><X className="w-5 h-5 text-muted-foreground" /></button>
                </div>
                <p className="text-sm text-muted-foreground mb-4">Enter the email of a registered user to grant admin access.</p>
                <input
                  type="email"
                  placeholder="user@example.com"
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold mb-4"
                  onKeyDown={(e) => e.key === "Enter" && handleAddAdmin()}
                />
                <button
                  onClick={handleAddAdmin}
                  disabled={addingAdmin}
                  className="w-full py-2.5 bg-racing-gold text-background rounded-lg font-bold text-sm hover:bg-racing-gold/90 transition-colors disabled:opacity-50"
                >
                  {addingAdmin ? "Adding..." : "Grant Admin Access"}
                </button>
              </div>
            </div>
          )}

          {/* Bulk actions bar */}
          {selected.size > 0 && (
            <div className="flex items-center gap-3 bg-racing-gold/5 border border-racing-gold/20 rounded-lg px-4 py-2.5">
              <span className="text-sm font-semibold text-racing-gold">{selected.size} selected</span>
              <select value={bulkAction} onChange={(e) => setBulkAction(e.target.value)} className="px-2 py-1.5 bg-card border border-border rounded text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold">
                <option value="">Choose action...</option>
                <optgroup label="Status">
                  <option value="activate">Activate</option>
                  <option value="deactivate">Deactivate</option>
                </optgroup>
                <optgroup label="Assign Role">
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r}>Add {r.charAt(0).toUpperCase() + r.slice(1)} role</option>
                  ))}
                </optgroup>
              </select>
              <button
                onClick={executeBulkAction}
                disabled={!bulkAction || updating === "bulk"}
                className="px-3 py-1.5 bg-racing-gold text-background text-sm font-semibold rounded hover:bg-racing-gold/90 transition-colors disabled:opacity-50"
              >
                Apply
              </button>
              <button onClick={() => setSelected(new Set())} className="text-xs text-muted-foreground hover:text-foreground ml-auto">
                Clear
              </button>
            </div>
          )}

          <p className="text-xs text-muted-foreground">{filtered.length} users</p>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-3 px-2 w-8">
                    <button onClick={toggleSelectAll} className="text-muted-foreground hover:text-foreground">
                      {selected.size === filtered.length && filtered.length > 0 ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                    </button>
                  </th>
                  <th className="py-3 px-3 font-heading">Name</th>
                  <th className="py-3 px-3 font-heading">Email</th>
                  <th className="py-3 px-3 font-heading">Phone</th>
                  <th className="py-3 px-3 font-heading">Roles</th>
                  <th className="py-3 px-3 font-heading">Status</th>
                  <th className="py-3 px-3 font-heading">Last Login</th>
                  <th className="py-3 px-3 font-heading text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => {
                  const userRoles = getUserRoles(u.user_id);
                  const isExpanded = expandedUser === u.id;
                  const isSelected = selected.has(u.id);
                  return (
                    <>
                      <tr
                        key={u.id}
                        className={`border-b border-border/50 hover:bg-muted/20 ${!u.is_active ? "opacity-50" : ""} ${isSelected ? "bg-racing-gold/5" : ""}`}
                      >
                        <td className="py-3 px-2">
                          <button onClick={() => toggleSelect(u.id)} className="text-muted-foreground hover:text-foreground">
                            {isSelected ? <CheckSquare className="w-4 h-4 text-racing-gold" /> : <Square className="w-4 h-4" />}
                          </button>
                        </td>
                        <td className="py-3 px-3 font-semibold text-foreground cursor-pointer" onClick={() => handleExpand(u.id, u.user_id)}>{u.full_name || "—"}</td>
                        <td className="py-3 px-3 text-muted-foreground">{u.email || "—"}</td>
                        <td className="py-3 px-3 text-muted-foreground">{u.phone || "—"}</td>
                        <td className="py-3 px-3">
                          <div className="flex flex-wrap gap-1">
                            {userRoles.length > 0 ? (
                              userRoles.map((r) => (
                                <span key={r} className={`text-xs font-semibold px-2 py-0.5 rounded border ${ROLE_COLORS[r] || ROLE_COLORS.user}`}>
                                  {r}
                                </span>
                              ))
                            ) : (
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${ROLE_COLORS.user}`}>user</span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${u.is_active ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                            {u.is_active ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-muted-foreground text-xs">
                          {u.last_sign_in_at ? formatTimeAgo(u.last_sign_in_at) : "Never"}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleActive(u); }}
                              disabled={updating === u.id}
                              className={`p-1.5 rounded-lg transition-colors ${u.is_active ? "hover:bg-red-500/10 text-red-400" : "hover:bg-green-500/10 text-green-400"}`}
                              title={u.is_active ? "Deactivate" : "Activate"}
                            >
                              {u.is_active ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                            </button>
                            <button onClick={() => handleExpand(u.id, u.user_id)}>
                              {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr key={`${u.id}-expand`} className="border-b border-border/50 bg-muted/10">
                          <td colSpan={8} className="py-4 px-6">
                            <div className="space-y-3">
                              <p className="text-xs font-heading font-semibold text-muted-foreground uppercase tracking-wider">
                                <Shield className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> Manage Roles
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {ROLE_OPTIONS.map((role) => {
                                  const active = userRoles.includes(role);
                                  return (
                                    <button
                                      key={role}
                                      onClick={() => toggleRole(u.user_id, role)}
                                      disabled={updating === u.user_id}
                                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                                        active
                                          ? ROLE_COLORS[role] + " ring-1 ring-current"
                                          : "bg-card border-border text-muted-foreground hover:border-foreground/30"
                                      }`}
                                    >
                                      {active ? "- " : "+ "}
                                      {role.charAt(0).toUpperCase() + role.slice(1)}
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="pt-2">
                                <p className="text-xs font-heading font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                  <Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> Last 10 Logins
                                </p>
                                {loadingHistory === u.user_id ? (
                                  <p className="text-xs text-muted-foreground py-2">Loading...</p>
                                ) : !loginHistory[u.user_id] || loginHistory[u.user_id].length === 0 ? (
                                  <p className="text-xs text-muted-foreground py-2">No login history recorded yet.</p>
                                ) : (
                                  <div className="space-y-1.5">
                                    {loginHistory[u.user_id].map((log) => {
                                      const loc = [log.city, log.region, log.country].filter(Boolean).join(", ");
                                      const device = parseDevice(log.user_agent);
                                      const browser = parseBrowser(log.user_agent);
                                      return (
                                        <div key={log.id} className="flex items-center gap-3 text-xs bg-card border border-border/50 rounded px-3 py-2">
                                          <span className="text-muted-foreground whitespace-nowrap">
                                            {new Date(log.created_at).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                                          </span>
                                          <span className="font-mono text-foreground">{log.ip_address || "—"}</span>
                                          {loc && (
                                            <span className="flex items-center gap-1 text-muted-foreground">
                                              <MapPin className="w-3 h-3" /> {loc}
                                            </span>
                                          )}
                                          <span className="flex items-center gap-1 text-muted-foreground ml-auto">
                                            <Monitor className="w-3 h-3" /> {device}{browser ? ` · ${browser}` : ""}
                                          </span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminUsers;
