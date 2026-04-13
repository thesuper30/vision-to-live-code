const opportunities = [
  { label: "Bike Branding: Fairings, Tank, Visor" },
  { label: "Rider Gear: Helmets, Racing Suits" },
  { label: "Team Presence: Pit Crew Uniforms, Garage Branding" },
  { label: "Trackside: Banners, Standees" },
  { label: "Academy: Infrastructure Branding" },
  { label: "National Race Tracks Exposure" },
  { label: "Track Days & Academy Sessions" },
  { label: "Workshops & Rider Training Events" },
];

const PartnershipOpportunities = () => (
  <section className="py-16 lg:py-20 bg-racing-black">
    <div className="racing-container">
      <div className="text-center mb-12">
        <p className="text-pre-heading mb-3">WHAT WE OFFER</p>
        <h2 className="text-white font-heading font-bold text-2xl md:text-3xl uppercase mb-3">
          Powerful Business <span className="text-racing-gold">Opportunities</span>
        </h2>
        <p className="text-steel-gray text-sm max-w-lg mx-auto">
          Align your brand with speed, passion, and performance.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {opportunities.map((o) => (
          <div
            key={o.label}
            className="bg-light-gray border border-white/[0.06] rounded-xl px-5 py-5 flex flex-col items-center gap-3 w-[140px] sm:w-[155px] text-center"
          >
            <div className="w-11 h-11 rounded-lg overflow-hidden bg-muted">
              <img
                src="/placeholder.svg"
                alt={o.label}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-white text-xs font-medium leading-tight">{o.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PartnershipOpportunities;
