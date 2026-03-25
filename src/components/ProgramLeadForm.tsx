import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const programOptions = [
  "Level 1 & 2 — Riding Foundations",
  "Level 3 & 4 — Advanced Riding",
  "Superbike School",
  "One-on-One Coaching",
  "Corporate Training",
  "Open Track Days",
];

interface ProgramLeadFormProps {
  defaultProgram?: string;
}

const ProgramLeadForm = ({ defaultProgram }: ProgramLeadFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: defaultProgram || "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Enquiry Submitted!",
        description: "A racing coach will get back to you shortly.",
      });
      setFormData({ fullName: "", email: "", phone: "", program: defaultProgram || "" });
      setSubmitting(false);
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border border-steel-gray/20">
      <h3 className="font-heading font-bold text-xl text-racing-black mb-6">
        Speak to a Racing Coach
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Full Name*"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-steel-gray/30 text-racing-black placeholder:text-medium-gray focus:outline-none focus:ring-2 focus:ring-racing-gold/50 focus:border-racing-gold transition-colors text-sm"
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email Address*"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-steel-gray/30 text-racing-black placeholder:text-medium-gray focus:outline-none focus:ring-2 focus:ring-racing-gold/50 focus:border-racing-gold transition-colors text-sm"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-1 px-3 py-3 rounded-lg border border-steel-gray/30 bg-gray-50 text-sm text-racing-black shrink-0">
            <span>+91</span>
            <span className="text-medium-gray">IN</span>
          </div>
          <input
            type="tel"
            placeholder="Mobile Number*"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-steel-gray/30 text-racing-black placeholder:text-medium-gray focus:outline-none focus:ring-2 focus:ring-racing-gold/50 focus:border-racing-gold transition-colors text-sm"
          />
        </div>
        <div>
          <select
            required
            value={formData.program}
            onChange={(e) => setFormData({ ...formData, program: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-steel-gray/30 text-racing-black focus:outline-none focus:ring-2 focus:ring-racing-gold/50 focus:border-racing-gold transition-colors text-sm appearance-none bg-white"
          >
            <option value="">Program Interested In*</option>
            {programOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase tracking-wide py-3.5 rounded-lg hover:bg-racing-gold/90 transition-colors disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Enquire Now"}
        </button>
      </form>
    </div>
  );
};

export default ProgramLeadForm;
