import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ChevronDown, ChevronUp, CheckCircle, XCircle, Download, Search } from "lucide-react";
import { toast } from "sonner";

interface Props {
  registrations: any[];
  onRefresh: () => void;
}

type TransactionFilter = "all" | "recent" | "new_payment" | "pending_payment" | "new_course" | "failed";

const AdminRegistrations = ({ registrations, onRefresh }: Props) => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [txFilter, setTxFilter] = useState<TransactionFilter>("all");

  const filtered = registrations.filter((r) => {
    const matchSearch =
      !search ||
      r.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      r.email?.toLowerCase().includes(search.toLowerCase()) ||
      r.phone?.includes(search);

    let matchFilter = true;
    const now = new Date();
    const created = new Date(r.created_at);
    const daysDiff = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);

    switch (txFilter) {
      case "recent":
        matchFilter = daysDiff <= 7;
        break;
      case "new_payment":
        matchFilter = r.payment_status === "paid" && daysDiff <= 7;
        break;
      case "pending_payment":
        matchFilter = r.payment_status === "pending";
        break;
      case "new_course":
        matchFilter = r.session_type?.toLowerCase().includes("course") && daysDiff <= 7;
        break;
      case "failed":
        matchFilter = r.payment_status === "failed";
        break;
    }

    return matchSearch && matchFilter;
  });

  const handleApproval = async (id: string, status: "approved" | "rejected") => {
    const { error } = await supabase.from("registrations").update({ approval_status: status }).eq("id", id);
    if (error) {
      toast.error("Failed to update status");
    } else {
      toast.success(`Registration ${status}`);
      onRefresh();
    }
  };

  const exportCSV = () => {
    const headers = ["Name", "Email", "Phone", "City", "Event", "Payment Status", "Approval", "Amount Paid", "Total Price", "Date"];
    const rows = filtered.map((r) => [
      r.full_name, r.email, r.phone, r.city, r.events?.title || "", r.payment_status, r.approval_status, r.amount_paid || 0, r.total_price, new Date(r.created_at).toLocaleDateString("en-IN"),
    ]);
    const csv = [headers, ...rows].map((row) => row.map((v: any) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  };

  const statusBadge = (status: string | null, kind: "payment" | "approval") => {
    const colors: Record<string, string> = {
      paid: "bg-green-500/10 text-green-400",
      pending: "bg-racing-gold/10 text-racing-gold",
      failed: "bg-destructive/10 text-destructive",
      approved: "bg-green-500/10 text-green-400",
      rejected: "bg-destructive/10 text-destructive",
    };
    const s = status || "pending";
    const label =
      s === "pending"
        ? kind === "payment"
          ? "Transaction Pending"
          : "Approval Pending"
        : s;
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${colors[s] || "bg-muted text-muted-foreground"}`}>
        {label}
      </span>
    );
  };

  const filterOptions: { key: TransactionFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "recent", label: "Recent Registrations" },
    { key: "new_payment", label: "New Payments" },
    { key: "pending_payment", label: "Pending Payments" },
    { key: "new_course", label: "New Course Registrations" },
    { key: "failed", label: "Failed Payments" },
  ];

  return (
    <div className="space-y-4">
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((f) => (
          <button
            key={f.key}
            onClick={() => setTxFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${txFilter === f.key ? "bg-racing-gold text-background" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Search & Export */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
          />
        </div>
        <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-racing-gold/10 text-racing-gold rounded-lg text-sm font-semibold hover:bg-racing-gold/20 transition-colors">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} of {registrations.length} transactions</p>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground text-center py-12">No transactions found.</p>
      ) : (
        filtered.map((reg) => (
          <div key={reg.id} className="bg-card border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setExpandedRow(expandedRow === reg.id ? null : reg.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-heading font-bold text-foreground">{reg.full_name}</span>
                  {statusBadge(reg.payment_status, "payment")}
                  {statusBadge(reg.approval_status, "approval")}
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span>{reg.events?.title || "—"}</span>
                  <span>•</span>
                  <span>{reg.email}</span>
                  <span>•</span>
                  <span>{new Date(reg.created_at).toLocaleDateString("en-IN")}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="font-stat text-foreground">₹{reg.total_price?.toLocaleString("en-IN")}</span>
                {expandedRow === reg.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>
            {expandedRow === reg.id && (
              <div className="border-t border-border px-4 py-4 space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  <Detail label="Phone" value={reg.phone} />
                  <Detail label="City" value={reg.city} />
                  <Detail label="Pincode" value={reg.pincode} />
                  <Detail label="DOB" value={reg.dob} />
                  <Detail label="Blood Group" value={reg.blood_group} />
                  <Detail label="Session Type" value={reg.session_type} />
                  <Detail label="Training Level" value={reg.training_level} />
                  <Detail label="T-shirt" value={reg.tshirt_size} />
                  <Detail label="Food" value={reg.food_preference} />
                  <Detail label="GP Group" value={reg.gp_group} />
                  <Detail label="Payment ID" value={reg.payment_id || "—"} />
                  <Detail label="Amount Paid" value={reg.amount_paid ? `₹${reg.amount_paid}` : "—"} />
                  <Detail label="Payment Method" value={reg.payment_method || "—"} />
                </div>

                {/* Add-ons */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Add-ons</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: "one_to_one_training", label: "1-on-1 Training" },
                      { key: "safety_gears", label: "Safety Gears" },
                      { key: "full_leather_suit", label: "Leather Suit" },
                      { key: "racing_boots", label: "Racing Boots" },
                      { key: "gloves", label: "Gloves" },
                      { key: "helmet", label: "Helmet" },
                      { key: "video_photography", label: "Video/Photo" },
                      { key: "motorcycle_support", label: "Motorcycle Support" },
                      { key: "basic_support", label: "Basic Support" },
                      { key: "suspension_setup", label: "Suspension Setup" },
                      { key: "fuel_supply", label: "Fuel Supply" },
                      { key: "data_analysis", label: "Data Analysis" },
                      { key: "motorcycle_transport", label: "Moto Transport" },
                      { key: "dedicated_pits", label: "Dedicated Pits" },
                    ]
                      .filter((addon) => reg[addon.key])
                      .map((addon) => (
                        <span key={addon.key} className="px-2 py-0.5 bg-racing-gold/10 text-racing-gold text-xs rounded">
                          {addon.label}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Source / Attribution */}
                <div className="pt-3 border-t border-border">
                  <p className="text-xs font-heading font-bold text-foreground uppercase tracking-wider mb-3">Source</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                    <Detail label="UTM Source" value={reg.utm_source} />
                    <Detail label="UTM Medium" value={reg.utm_medium} />
                    <Detail label="UTM Campaign" value={reg.utm_campaign} />
                    <Detail label="UTM Term" value={reg.utm_term} />
                    <Detail label="UTM Content" value={reg.utm_content} />
                    <Detail label="Capture Form" value={reg.capture_form} />
                    <Detail label="IP" value={reg.ip_address} />
                    <Detail label="Lead City" value={reg.lead_city} />
                    <Detail label="Lead State" value={reg.lead_state} />
                    <Detail label="Lead Country" value={reg.lead_country} />
                  </div>
                  <div className="mt-3 space-y-2 text-sm">
                    <SourceLink label="First URL" value={reg.first_url} />
                    <SourceLink label="Final URL" value={reg.final_url} />
                    <SourceLink label="Source URL" value={reg.source_url} />
                  </div>
                </div>

                {/* Approve/Reject Actions */}
                {reg.approval_status === "pending" && (
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <button
                      onClick={() => handleApproval(reg.id, "approved")}
                      className="flex items-center gap-1.5 px-4 py-2 bg-green-500/10 text-green-400 rounded-lg text-sm font-semibold hover:bg-green-500/20 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                    <button
                      onClick={() => handleApproval(reg.id, "rejected")}
                      className="flex items-center gap-1.5 px-4 py-2 bg-destructive/10 text-destructive rounded-lg text-sm font-semibold hover:bg-destructive/20 transition-colors"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

const Detail = ({ label, value }: { label: string; value: string | null }) => (
  <div>
    <span className="text-muted-foreground text-xs">{label}</span>
    <p className="text-foreground font-medium break-words">{value || "—"}</p>
  </div>
);

const SourceLink = ({ label, value }: { label: string; value: string | null }) => (
  <div>
    <span className="text-muted-foreground text-xs">{label}</span>
    {value ? (
      <a
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-electric-cyan hover:underline break-all text-xs mt-0.5"
      >
        {value}
      </a>
    ) : (
      <p className="text-foreground font-medium">—</p>
    )}
  </div>
);

export default AdminRegistrations;
