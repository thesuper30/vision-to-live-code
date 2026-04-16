import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Archive, ArchiveRestore, X, Search, Download, Filter, Upload, Users, Eye } from "lucide-react";
import { toast } from "sonner";

interface Props {
  events: any[];
  onRefresh: () => void;
}

const emptyEvent = {
  title: "",
  location: "",
  start_date: "",
  end_date: "",
  price: 0,
  early_bird_price: null as number | null,
  total_spots: 0,
  spots_left: 0,
  program: "",
  description: "",
  is_active: true,
  poster_url: "",
};

const PROGRAM_OPTIONS = [
  "All Programs",
  "Level 1 & 2 Riding Foundations",
  "Level 3 & 4 Advanced Riding",
  "Open Track Days",
  "1-on-1 Coaching",
  "Corporate Training",
  "Street Riding Foundation",
];

const AdminEvents = ({ events, onRefresh }: Props) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState(emptyEvent);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [subTab, setSubTab] = useState<"active" | "archived">("active");
  const [programFilter, setProgramFilter] = useState("All Programs");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [viewingRegistrations, setViewingRegistrations] = useState<any | null>(null);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [loadingRegs, setLoadingRegs] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeEvents = events.filter((e) => !e.is_archived);
  const archivedEvents = events.filter((e) => e.is_archived);

  const currentList = subTab === "active" ? activeEvents : archivedEvents;

  const filtered = currentList.filter((e) => {
    const matchesSearch =
      !search ||
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase());
    const matchesProgram = programFilter === "All Programs" || e.program === programFilter;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && e.is_active) ||
      (statusFilter === "inactive" && !e.is_active);
    return matchesSearch && matchesProgram && matchesStatus;
  });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyEvent);
    setShowForm(true);
  };

  const openEdit = (ev: any) => {
    setEditing(ev);
    setForm({
      title: ev.title || "",
      location: ev.location || "",
      start_date: ev.start_date || "",
      end_date: ev.end_date || "",
      price: ev.price || 0,
      early_bird_price: ev.early_bird_price,
      total_spots: ev.total_spots || 0,
      spots_left: ev.spots_left || 0,
      program: ev.program || "",
      description: ev.description || "",
      is_active: ev.is_active ?? true,
      poster_url: ev.poster_url || "",
    });
    setShowForm(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `posters/${Date.now()}.${ext}`;
    const { data, error } = await supabase.storage.from("event-images").upload(path, file);
    if (error) {
      toast.error("Image upload failed: " + error.message);
      setUploading(false);
      return;
    }
    const { data: urlData } = supabase.storage.from("event-images").getPublicUrl(data.path);
    setForm({ ...form, poster_url: urlData.publicUrl });
    toast.success("Image uploaded");
    setUploading(false);
  };

  const handleSave = async () => {
    if (!form.title || !form.location || !form.start_date || !form.end_date) {
      toast.error("Please fill required fields (title, location, dates)");
      return;
    }
    setSaving(true);
    const payload = {
      title: form.title,
      location: form.location,
      start_date: form.start_date,
      end_date: form.end_date,
      price: Number(form.price),
      early_bird_price: form.early_bird_price ? Number(form.early_bird_price) : null,
      total_spots: Number(form.total_spots),
      spots_left: Number(form.spots_left),
      program: form.program,
      description: form.description,
      is_active: form.is_active,
      poster_url: form.poster_url || null,
    };

    let error;
    if (editing) {
      ({ error } = await supabase.from("events").update(payload).eq("id", editing.id));
    } else {
      ({ error } = await supabase.from("events").insert(payload));
    }

    if (error) {
      toast.error("Failed to save event: " + error.message);
    } else {
      toast.success(editing ? "Event updated" : "Event created");
      setShowForm(false);
      onRefresh();
    }
    setSaving(false);
  };

  const handleArchive = async (id: string, title: string) => {
    if (!confirm(`Archive "${title}"? You can restore it later.`)) return;
    const { error } = await supabase.from("events").update({ is_archived: true, is_active: false }).eq("id", id);
    if (error) {
      toast.error("Failed to archive: " + error.message);
    } else {
      toast.success("Event archived");
      onRefresh();
    }
  };

  const handleRestore = async (id: string, title: string) => {
    const { error } = await supabase.from("events").update({ is_archived: false, is_active: true }).eq("id", id);
    if (error) {
      toast.error("Failed to restore: " + error.message);
    } else {
      toast.success(`"${title}" restored`);
      onRefresh();
    }
  };

  const viewRegistrations = async (ev: any) => {
    setViewingRegistrations(ev);
    setLoadingRegs(true);
    const { data } = await supabase
      .from("registrations")
      .select("*")
      .eq("event_id", ev.id)
      .order("created_at", { ascending: false });
    setRegistrations(data || []);
    setLoadingRegs(false);
  };

  const exportCSV = () => {
    const headers = ["Title", "Location", "Start", "End", "Price", "Early Bird", "Total Spots", "Spots Left", "Active", "Program"];
    const rows = filtered.map((e) => [e.title, e.location, e.start_date, e.end_date, e.price, e.early_bird_price || "", e.total_spots, e.spots_left, e.is_active, e.program]);
    const csv = [headers, ...rows].map((r) => r.map((v: any) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `events_${subTab}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getRegistrationCount = (eventId: string) => {
    // We don't have this data pre-fetched, so show a button to view
    return null;
  };

  return (
    <div className="space-y-4">
      {/* Sub-tabs: Active / Archived */}
      <div className="flex gap-4 border-b border-border mb-4">
        <button
          onClick={() => setSubTab("active")}
          className={`pb-2 text-sm font-heading font-semibold border-b-2 -mb-px transition-colors ${subTab === "active" ? "border-racing-gold text-racing-gold" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          Active Events ({activeEvents.length})
        </button>
        <button
          onClick={() => setSubTab("archived")}
          className={`pb-2 text-sm font-heading font-semibold border-b-2 -mb-px transition-colors flex items-center gap-1.5 ${subTab === "archived" ? "border-racing-gold text-racing-gold" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          <Archive className="w-3.5 h-3.5" /> Archived ({archivedEvents.length})
        </button>
      </div>

      {/* Top bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
          />
        </div>
        <select
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value)}
          className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
        >
          {PROGRAM_OPTIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-racing-gold/10 text-racing-gold rounded-lg text-sm font-semibold hover:bg-racing-gold/20 transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
        {subTab === "active" && (
          <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-racing-gold text-background rounded-lg text-sm font-bold hover:bg-racing-gold/90 transition-colors">
            <Plus className="w-4 h-4" /> New Event
          </button>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} events</p>

      {/* Event Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-lg text-foreground">{editing ? "Edit Event" : "Create Event"}</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <div className="space-y-3">
              <Field label="Title *" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
              <Field label="Location *" value={form.location} onChange={(v) => setForm({ ...form, location: v })} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Start Date *" value={form.start_date} onChange={(v) => setForm({ ...form, start_date: v })} type="date" />
                <Field label="End Date *" value={form.end_date} onChange={(v) => setForm({ ...form, end_date: v })} type="date" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Price" value={String(form.price)} onChange={(v) => setForm({ ...form, price: Number(v) })} type="number" />
                <Field label="Early Bird Price" value={form.early_bird_price !== null ? String(form.early_bird_price) : ""} onChange={(v) => setForm({ ...form, early_bird_price: v ? Number(v) : null })} type="number" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Total Spots" value={String(form.total_spots)} onChange={(v) => setForm({ ...form, total_spots: Number(v) })} type="number" />
                <Field label="Spots Left" value={String(form.spots_left)} onChange={(v) => setForm({ ...form, spots_left: Number(v) })} type="number" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Program</label>
                <select
                  value={form.program}
                  onChange={(e) => setForm({ ...form, program: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
                >
                  <option value="">Select program...</option>
                  {PROGRAM_OPTIONS.filter((p) => p !== "All Programs").map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Image upload */}
              <div>
                <label className="text-xs text-muted-foreground">Event Poster</label>
                <div className="mt-1 space-y-2">
                  {form.poster_url && (
                    <div className="relative w-full h-32 rounded-lg overflow-hidden border border-border">
                      <img src={form.poster_url} alt="Poster" className="w-full h-full object-cover" />
                      <button
                        onClick={() => setForm({ ...form, poster_url: "" })}
                        className="absolute top-1 right-1 p-1 bg-background/80 rounded-full"
                      >
                        <X className="w-3 h-3 text-foreground" />
                      </button>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageUpload(file);
                    }}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-2 px-3 py-2 bg-muted border border-border rounded-lg text-sm text-foreground hover:bg-muted/80 transition-colors disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4" />
                    {uploading ? "Uploading..." : "Upload Image"}
                  </button>
                  <Field label="Or paste URL" value={form.poster_url} onChange={(v) => setForm({ ...form, poster_url: v })} />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full mt-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground resize-none h-20 focus:outline-none focus:ring-1 focus:ring-racing-gold"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="rounded" />
                Active
              </label>
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 bg-racing-gold text-background rounded-lg font-bold text-sm hover:bg-racing-gold/90 transition-colors disabled:opacity-50">
                {saving ? "Saving..." : editing ? "Update Event" : "Create Event"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Registrations Modal */}
      {viewingRegistrations && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-heading font-bold text-lg text-foreground">Registrations</h2>
                <p className="text-sm text-muted-foreground">{viewingRegistrations.title}</p>
              </div>
              <button onClick={() => setViewingRegistrations(null)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            {loadingRegs ? (
              <div className="flex justify-center py-10">
                <div className="w-6 h-6 border-2 border-racing-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : registrations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-10">No registrations yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 px-3 font-heading">Name</th>
                      <th className="py-2 px-3 font-heading">Email</th>
                      <th className="py-2 px-3 font-heading">Phone</th>
                      <th className="py-2 px-3 font-heading">Payment</th>
                      <th className="py-2 px-3 font-heading">Approval</th>
                      <th className="py-2 px-3 font-heading">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((r) => (
                      <tr key={r.id} className="border-b border-border/50">
                        <td className="py-2 px-3 font-semibold text-foreground">{r.full_name}</td>
                        <td className="py-2 px-3 text-muted-foreground">{r.email}</td>
                        <td className="py-2 px-3 text-muted-foreground">{r.phone}</td>
                        <td className="py-2 px-3">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${r.payment_status === "paid" ? "bg-green-500/10 text-green-400" : "bg-racing-gold/10 text-racing-gold"}`}>
                            {r.payment_status || "pending"}
                          </span>
                        </td>
                        <td className="py-2 px-3">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                            r.approval_status === "approved" ? "bg-green-500/10 text-green-400" :
                            r.approval_status === "rejected" ? "bg-red-500/10 text-red-400" :
                            "bg-racing-gold/10 text-racing-gold"
                          }`}>
                            {r.approval_status || "pending"}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-muted-foreground text-xs">
                          {r.created_at ? new Date(r.created_at).toLocaleDateString("en-IN") : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Events Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-3 px-3 font-heading">Title</th>
              <th className="py-3 px-3 font-heading">Program</th>
              <th className="py-3 px-3 font-heading">Location</th>
              <th className="py-3 px-3 font-heading">Dates</th>
              <th className="py-3 px-3 font-heading">Price</th>
              <th className="py-3 px-3 font-heading">Spots</th>
              <th className="py-3 px-3 font-heading">Status</th>
              <th className="py-3 px-3 font-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-muted-foreground text-sm">
                  {subTab === "archived" ? "No archived events." : "No events found."}
                </td>
              </tr>
            ) : (
              filtered.map((ev) => (
                <tr key={ev.id} className="border-b border-border/50 hover:bg-muted/20">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      {ev.poster_url && (
                        <img src={ev.poster_url} alt="" className="w-8 h-8 rounded object-cover flex-shrink-0" />
                      )}
                      <span className="font-semibold text-foreground">{ev.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground text-xs">{ev.program || "—"}</td>
                  <td className="py-3 px-3 text-muted-foreground">{ev.location}</td>
                  <td className="py-3 px-3 text-muted-foreground">
                    {new Date(ev.start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} –{" "}
                    {new Date(ev.end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="py-3 px-3 text-foreground">{ev.price?.toLocaleString("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 })}</td>
                  <td className="py-3 px-3 text-muted-foreground">{ev.spots_left}/{ev.total_spots}</td>
                  <td className="py-3 px-3">
                    {ev.is_active ? <span className="text-green-400 text-xs font-bold">Active</span> : <span className="text-destructive text-xs font-bold">Inactive</span>}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex gap-1.5">
                      <button onClick={() => viewRegistrations(ev)} className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors" title="View Registrations">
                        <Users className="w-4 h-4" />
                      </button>
                      {subTab === "active" ? (
                        <>
                          <button onClick={() => openEdit(ev)} className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors" title="Edit">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleArchive(ev.id, ev.title)} className="p-1.5 rounded-lg hover:bg-racing-gold/10 text-muted-foreground hover:text-racing-gold transition-colors" title="Archive">
                            <Archive className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <button onClick={() => handleRestore(ev.id, ev.title)} className="p-1.5 rounded-lg hover:bg-green-500/10 text-muted-foreground hover:text-green-400 transition-colors" title="Restore">
                          <ArchiveRestore className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
  <div>
    <label className="text-xs text-muted-foreground">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full mt-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-racing-gold"
    />
  </div>
);

export default AdminEvents;
