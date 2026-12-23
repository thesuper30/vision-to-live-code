import { useState } from "react";
import { Users, Newspaper, Send, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const crew = [
  { name: "Abhishek Vasudev", role: "Chief Trainer", initials: "AV", hue: 45 },
  { name: "Savion Sabu", role: "Trainer", initials: "SS", hue: 200 },
  { name: "Mohamed Mikail", role: "Trainer", initials: "MM", hue: 160 },
  { name: "Sachin Jothees", role: "Trainer", initials: "SJ", hue: 280 },
  { name: "AS James", role: "Trainer", initials: "AJ", hue: 20 },
  { name: "Vishwadev Muraleedharan", role: "Classroom Instructor", initials: "VM", hue: 90 },
  { name: "Ajay Ramanan", role: "Classroom Instructor", initials: "AR", hue: 340 },
  { name: "Bernard Mascarenhas", role: "Classroom Instructor", initials: "BM", hue: 120 },
];

const mediaSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  organization: z.string().trim().max(150, "Organisation name is too long").optional(),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  phone: z.string().trim().max(15, "Phone number is too long").optional(),
  preferred_trainer: z.string().optional(),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(150, "Subject is too long"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

type MediaFormData = z.infer<typeof mediaSchema>;

const inputClass =
  "w-full rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-steel-gray/60 focus:outline-none focus:border-racing-gold/60 transition-colors";

const TheCrewSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MediaFormData>({
    resolver: zodResolver(mediaSchema),
  });

  const onSubmit = async (data: MediaFormData) => {
    setIsSubmitting(true);
    const { error } = await supabase.from("media_enquiries").insert({
      name: data.name,
      organization: data.organization || null,
      email: data.email,
      phone: data.phone || null,
      preferred_trainer: data.preferred_trainer || null,
      subject: data.subject,
      message: data.message,
    });
    setIsSubmitting(false);

    if (error) {
      toast({
        title: "Something went wrong",
        description: "Your enquiry could not be sent. Please try again.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitted(true);
    reset();
    toast({
      title: "Enquiry sent",
      description: "Our team will get back to you shortly.",
    });
  };

  return (
    <section className="py-16 lg:py-24 bg-dark-gray">
      <div className="racing-container">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
          <div>
            <p className="text-pre-heading mb-3">BEHIND THE SCENES</p>
            <h2 className="text-white font-heading font-bold text-2xl md:text-3xl uppercase">
              The <span className="text-racing-gold">Trainers</span>
            </h2>
          </div>
          <div className="w-16 h-16 rounded-full bg-racing-gold/10 flex items-center justify-center">
            <Users className="w-8 h-8 text-racing-gold" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {crew.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-4 bg-light-gray rounded-2xl px-5 py-4 border border-white/[0.06]"
            >
              <Avatar className="h-12 w-12 shrink-0">
                <AvatarImage src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(member.name)}&backgroundColor=${member.hue.toString(16).padStart(2, "0")}4030`} alt={member.name} />
                <AvatarFallback
                  className="text-sm font-bold text-white"
                  style={{ backgroundColor: `hsl(${member.hue}, 50%, 35%)` }}
                >
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-white font-semibold text-sm leading-tight truncate">{member.name}</p>
                <p className="text-steel-gray text-xs mt-0.5 truncate">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Media Enquiries */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <p className="text-pre-heading mb-3">MEDIA & PRESS</p>
            <h3 className="text-white font-heading font-bold text-xl md:text-2xl uppercase mb-4">
              Reach Our <span className="text-racing-gold">Trainers</span>
            </h3>
            <p className="font-body text-steel-gray leading-relaxed mb-4">
              Are you a journalist, content creator, or media house looking to interview or feature our trainers? Send us a media enquiry and our team will connect you with the right person.
            </p>
            <div className="flex items-center gap-3 text-steel-gray text-sm">
              <div className="w-10 h-10 rounded-lg bg-racing-gold/10 flex items-center justify-center shrink-0">
                <Newspaper className="w-5 h-5 text-racing-gold" />
              </div>
              <span>Interviews, features, race coverage and press passes.</span>
            </div>
          </div>

          <div className="bg-light-gray rounded-2xl border border-white/[0.06] p-6 sm:p-8">
            {isSubmitted ? (
              <div className="flex flex-col items-center text-center py-8 gap-4">
                <div className="w-14 h-14 rounded-full bg-racing-gold/10 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-racing-gold" />
                </div>
                <h4 className="text-white font-heading font-bold text-lg">Enquiry Received</h4>
                <p className="text-steel-gray text-sm max-w-sm">
                  Thank you for reaching out. Our team will review your media enquiry and respond shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-racing-gold text-sm font-semibold hover:underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input {...register("name")} placeholder="Your name *" className={inputClass} />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <input {...register("organization")} placeholder="Media outlet / organisation" className={inputClass} />
                    {errors.organization && <p className="text-red-400 text-xs mt-1">{errors.organization.message}</p>}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input {...register("email")} type="email" placeholder="Email *" className={inputClass} />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <input {...register("phone")} placeholder="Phone" className={inputClass} />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>
                <div>
                  <select {...register("preferred_trainer")} className={`${inputClass} appearance-none`} defaultValue="">
                    <option value="" className="bg-racing-black">Trainer you'd like to reach (optional)</option>
                    {crew.map((member) => (
                      <option key={member.name} value={member.name} className="bg-racing-black">
                        {member.name} — {member.role}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <input {...register("subject")} placeholder="Subject *" className={inputClass} />
                  {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
                </div>
                <div>
                  <textarea {...register("message")} rows={4} placeholder="Your message *" className={`${inputClass} resize-none`} />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-60">
                  {isSubmitting ? "Sending..." : "Send Media Enquiry"}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheCrewSection;
