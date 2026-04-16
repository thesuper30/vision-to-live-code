import { useState } from "react";
import { Search, Download } from "lucide-react";

interface Props {
  users: any[];
}

const AdminUsers = ({ users }: Props) => {
  const [search, setSearch] = useState("");

  const filtered = users.filter(
    (u) =>
      !search ||
      u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      u.phone?.includes(search)
  );

  const exportCSV = () => {
    const headers = ["Name", "Phone", "Joined"];
    const rows = filtered.map((u) => [u.full_name || "", u.phone || "", new Date(u.created_at).toLocaleDateString("en-IN")]);
    const csv = [headers, ...rows].map((r) => r.map((v: any) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `users_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
          />
        </div>
        <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-racing-gold/10 text-racing-gold rounded-lg text-sm font-semibold hover:bg-racing-gold/20 transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} users</p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-3 px-3 font-heading">Name</th>
              <th className="py-3 px-3 font-heading">Phone</th>
              <th className="py-3 px-3 font-heading">Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-border/50 hover:bg-muted/20">
                <td className="py-3 px-3 font-semibold text-foreground">{u.full_name || "—"}</td>
                <td className="py-3 px-3 text-muted-foreground">{u.phone || "—"}</td>
                <td className="py-3 px-3 text-muted-foreground">{new Date(u.created_at).toLocaleDateString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
