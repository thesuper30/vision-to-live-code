import { useState, useEffect } from "react";
import { Search, Download, Shield, UserCheck, UserX, ChevronDown, ChevronUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  is_active: boolean;
  created_at: string | null;
}

interface UserRole {
  user_id: string;
  role: string;
}

const ROLE_OPTIONS = ["admin", "moderator", "employee", "client", "user"] as const;
type AppRole = typeof ROLE_OPTIONS[number];

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-racing-red/15 text-racing-red border-racing-red/30",
  moderator: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  employee: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  client: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  user: "bg-muted text-muted-foreground border-border",
};

const AdminUsers = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [profilesRes, rolesRes] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id, role"),
    ]);
    setUsers((profilesRes.data as UserProfile[]) || []);
    setRoles((rolesRes.data as UserRole[]) || []);
    setLoading(false);
  };

  const getUserRoles = (userId: string): string[] =>
    roles.filter((r) => r.user_id === userId).map((r) => r.role);

  const toggleRole = async (userId: string, role: AppRole) => {
    setUpdating(userId);
    const hasRole = getUserRoles(userId).includes(role);
    try {
      if (hasRole) {
        const { error } = await supabase
          .from("user_roles")
          .delete()
          .eq("user_id", userId)
          .eq("role", role);
        if (error) throw error;
        toast.success(`Removed ${role} role`);
      } else {
        const { error } = await supabase
          .from("user_roles")
          .insert({ user_id: userId, role: role as any });
        if (error) throw error;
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
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ is_active: !user.is_active })
        .eq("id", user.id);
      if (error) throw error;
      toast.success(user.is_active ? "User deactivated" : "User activated");
      await fetchData();
    } catch (err: any) {
      toast.error(err.message || "Failed to update status");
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
    const headers = ["Name", "Email", "Phone", "Roles", "Status", "Joined"];
    const rows = filtered.map((u) => [
      u.full_name || "",
      u.email || "",
      u.phone || "",
      getUserRoles(u.user_id).join("; ") || "user",
      u.is_active ? "Active" : "Inactive",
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

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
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
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
        >
          <option value="all">All Roles</option>
          {ROLE_OPTIONS.map((r) => (
            <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-racing-gold/10 text-racing-gold rounded-lg text-sm font-semibold hover:bg-racing-gold/20 transition-colors"
        >
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} users</p>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-3 px-3 font-heading">Name</th>
              <th className="py-3 px-3 font-heading">Email</th>
              <th className="py-3 px-3 font-heading">Phone</th>
              <th className="py-3 px-3 font-heading">Roles</th>
              <th className="py-3 px-3 font-heading">Status</th>
              <th className="py-3 px-3 font-heading">Joined</th>
              <th className="py-3 px-3 font-heading text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => {
              const userRoles = getUserRoles(u.user_id);
              const isExpanded = expandedUser === u.id;
              return (
                <>
                  <tr
                    key={u.id}
                    className={`border-b border-border/50 hover:bg-muted/20 cursor-pointer ${!u.is_active ? "opacity-50" : ""}`}
                    onClick={() => setExpandedUser(isExpanded ? null : u.id)}
                  >
                    <td className="py-3 px-3 font-semibold text-foreground">{u.full_name || "—"}</td>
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
                    <td className="py-3 px-3 text-muted-foreground">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString("en-IN") : "—"}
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
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr key={`${u.id}-expand`} className="border-b border-border/50 bg-muted/10">
                      <td colSpan={7} className="py-4 px-6">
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
                                  {active ? "✓ " : "+ "}
                                  {role.charAt(0).toUpperCase() + role.slice(1)}
                                </button>
                              );
                            })}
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
    </div>
  );
};

export default AdminUsers;
