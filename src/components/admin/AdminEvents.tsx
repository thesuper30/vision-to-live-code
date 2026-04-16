import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, X, Search, Download } from "lucide-react";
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

const AdminEvents = ({ events, onRefresh }: Props) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState(emptyEvent);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = events.filter(
    (e) =>
      !search ||
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase())
  );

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

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete: " + error.message);
    } else {
      toast.success("Event deleted");
      onRefresh();
    }
  };

  const exportCSV = () => {
    const headers = ["Title", "Location", "Start", "End", "Price", "Early Bird", "Total Spots", "Spots Left", "Active", "Program"];
    const rows = filtered.map((e) => [e.title, e.location, e.start_date, e.end_date, e.price, e.early_bird_price || "", e.total_spots, e.spots_left, e.is_active, e.program]);
    const csv = [headers, ...rows].map((r) => r.map((v: any) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `events_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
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
        <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-racing-gold/10 text-racing-gold rounded-lg text-sm font-semibold hover:bg-racing-gold/20 transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-racing-gold text-background rounded-lg text-sm font-bold hover:bg-racing-gold/90 transition-colors">
          <Plus className="w-4 h-4" /> New Event
        </button>
      </div>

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
              <Field label="Program" value={form.program} onChange={(v) => setForm({ ...form, program: v })} />
              <Field label="Poster URL" value={form.poster_url} onChange={(v) => setForm({ ...form, poster_url: v })} />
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

      {/* Events Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-3 px-3 font-heading">Title</th>
              <th className="py-3 px-3 font-heading">Location</th>
              <th className="py-3 px-3 font-heading">Dates</th>
              <th className="py-3 px-3 font-heading">Price</th>
              <th className="py-3 px-3 font-heading">Spots</th>
              <th className="py-3 px-3 font-heading">Active</th>
              <th className="py-3 px-3 font-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ev) => (
              <tr key={ev.id} className="border-b border-border/50 hover:bg-muted/20">
                <td className="py-3 px-3 font-semibold text-foreground">{ev.title}</td>
                <td className="py-3 px-3 text-muted-foreground">{ev.location}</td>
                <td className="py-3 px-3 text-muted-foreground">
                  {new Date(ev.start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} –{" "}
                  {new Date(ev.end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td className="py-3 px-3 text-foreground">₹{ev.price?.toLocaleString("en-IN")}</td>
                <td className="py-3 px-3 text-muted-foreground">{ev.spots_left}/{ev.total_spots}</td>
                <td className="py-3 px-3">{ev.is_active ? <span className="text-green-400">Active</span> : <span className="text-destructive">Inactive</span>}</td>
                <td className="py-3 px-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(ev)} className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors" title="Edit">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(ev.id, ev.title)} className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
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
