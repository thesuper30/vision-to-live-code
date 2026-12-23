export type CalendarActivity = {
  id: string;
  title: string;
  start_date: string;
  end_date: string;
  location: string;
  status: string;
  description: string;
  program: string;
};

const coastt = "CoASTT High Performance Centre, Coimbatore";
const bic = "Buddh International Circuit (BIC), Greater Noida";
const tbc = "To be confirmed";
const academy = (id: string, start_date: string, end_date: string, location: string, status: string, description = ""): CalendarActivity => ({
  id, title: "MadRabbit Racing Academy & Track Day", start_date, end_date, location, status, description, program: "Academy",
});

// Source: BMW MRR 2026–2027 Activities Calendar. Keep distinct from MADRIDES.
export const academyCalendar: CalendarActivity[] = [
  academy("academy-dec-2026", "2026-12-26", "2026-12-27", coastt, "Confirmed"),
  academy("academy-jan-2027", "2027-01-30", "2027-01-31", bic, "Blocked", "BIC is blocked but may change to CoASTT HPC, Coimbatore or Bren Raceway, Bengaluru."),
  academy("academy-feb-2027", "2027-02-27", "2027-02-28", coastt, "Confirmed"),
  { ...academy("bmw-mar-6-2027", "2027-03-06", "2027-03-07", tbc, "Yet to confirm", "Recommended at MIC Chennai, CoASTT HPC Coimbatore or Bren Raceway Bengaluru, subject to availability; executed by MadRabbit Racing."), title: "BMW Exclusive Academy, Track Day & Circuit Experience", program: "BMW Exclusive" },
  { ...academy("bmw-mar-20-2027", "2027-03-20", "2027-03-21", tbc, "Yet to confirm", "Recommended at MIC Chennai, BIC Greater Noida, CoASTT HPC Coimbatore or Bren Raceway Bengaluru, subject to availability; executed by MadRabbit Racing."), title: "BMW Exclusive Academy, Track Day & Circuit Experience", program: "BMW Exclusive" },
  academy("academy-mar-2027", "2027-03-26", "2027-03-28", tbc, "Tentative", "Awaiting circuit management updates. Priority: MIC Chennai; otherwise CoASTT HPC Coimbatore or Bren Raceway Bengaluru."),
  academy("academy-apr-2027", "2027-04-17", "2027-04-18", coastt, "Blocked", "CoASTT HPC is blocked but may change to BIC, Greater Noida."),
  academy("academy-may-2027", "2027-05-15", "2027-05-16", tbc, "Tentative", "Awaiting circuit management updates. Priority: MIC Chennai; otherwise BIC Greater Noida, CoASTT HPC Coimbatore or Bren Raceway Bengaluru."),
];

// Source: separate MADRIDES 2026–2027 tentative calendar poster.
export const madRidesCalendar: CalendarActivity[] = [
  ["2026-12-26", "2026-12-27", coastt],
  ["2027-01-30", "2027-01-31", bic],
  ["2027-02-27", "2027-02-28", coastt],
  ["2027-03-27", "2027-03-28", coastt],
  ["2027-04-17", "2027-04-18", bic],
  ["2027-05-14", "2027-05-15", "Madras International Circuit (MIC), Chennai"],
].map(([start_date, end_date, location]) => ({
  id: `madrides-${start_date}`, title: "MADRIDES — Track Day & Academy", start_date, end_date, location,
  status: "Tentative", description: "MADRIDES 2026–2027 tentative calendar. Dates and venues are subject to confirmation.", program: "MADRIDES",
}));

export function upcomingActivities(activities: CalendarActivity[], today = new Date().toISOString().slice(0, 10)) {
  return activities.filter((event) => event.end_date >= today).sort((a, b) => a.start_date.localeCompare(b.start_date));
}

export function formatActivityDates(start: string, end: string) {
  const s = new Date(`${start}T12:00:00`);
  const e = new Date(`${end}T12:00:00`);
  const month = (d: Date) => d.toLocaleDateString("en-IN", { month: "short" });
  return s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()
    ? `${s.getDate()} – ${e.getDate()} ${month(s)} ${s.getFullYear()}`
    : `${s.getDate()} ${month(s)} ${s.getFullYear()} – ${e.getDate()} ${month(e)} ${e.getFullYear()}`;
}

export function activityEnquiryLink(event: CalendarActivity) {
  return `/contact?event=${encodeURIComponent(`${event.title} · ${formatActivityDates(event.start_date, event.end_date)} · ${event.location}`)}`;
}