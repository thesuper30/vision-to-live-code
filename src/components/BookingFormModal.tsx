import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const programs = [
  "Level 1 & 2 Foundation",
  "Level 3 & 4 Advanced",
  "Superbike School",
  "One-on-One Coaching",
  "Open Track",
  "Corporate Training",
];

interface BookingFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BookingFormModal = ({ open, onOpenChange }: BookingFormModalProps) => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Booking Request Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setForm({ name: "", email: "", phone: "", program: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-dark-gray border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-white">
            Book Your <span className="text-racing-gold">Session</span>
          </DialogTitle>
          <DialogDescription className="text-steel-gray">
            Fill in your details and we'll get back to you shortly.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <input
            type="text"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="premium-input"
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="premium-input"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="premium-input"
          />
          <select
            required
            value={form.program}
            onChange={(e) => setForm({ ...form, program: e.target.value })}
            className="premium-input appearance-none"
          >
            <option value="" disabled>
              Program Interested In
            </option>
            {programs.map((p) => (
              <option key={p} value={p} className="bg-dark-gray text-white">
                {p}
              </option>
            ))}
          </select>

          <button type="submit" className="btn-primary w-full">
            Submit Booking Request
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingFormModal;
