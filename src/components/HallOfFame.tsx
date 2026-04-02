import { motion } from "framer-motion";

const hallOfFameRiders = [
  { name: "Akhil Rabindra", achievement: "5x National Champion", image: "" },
  { name: "Sarthak Chavan", achievement: "Junior GP Finalist 2024", image: "" },
  { name: "Vivek Pillai", achievement: "Kari Track Record Holder", image: "" },
  { name: "Meera Krishnan", achievement: "Women's Racing Champion", image: "" },
  { name: "Rohit Nair", achievement: "Superbike Category Winner", image: "" },
  { name: "Arun Prakash", achievement: "Asia Road Racing Contender", image: "" },
];

const HallOfFame = () => {
  return (
    <section className="py-16 lg:py-24 bg-racing-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(42_98%_55%/0.03)_0%,_transparent_70%)]" />

      <div className="racing-container relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white uppercase tracking-wide mb-2">
            Hall of <span className="text-racing-gold">Fame</span>
          </h2>
          <p className="text-steel-gray text-sm uppercase tracking-widest">Our Best Riders</p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
          {hallOfFameRiders.map((rider, i) => (
            <motion.div
              key={rider.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative flex-shrink-0 w-48 sm:w-56 md:w-64 aspect-[9/16] rounded-xl overflow-hidden group cursor-pointer snap-start hover:scale-[1.03] transition-transform duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-dark-gray to-racing-black">
                {rider.image ? (
                  <img src={rider.image} alt={rider.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-steel-gray/20 font-heading font-bold text-xs uppercase tracking-widest">Rider Photo</span>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-racing-black via-racing-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-heading font-bold text-lg md:text-xl text-white uppercase group-hover:text-racing-gold transition-colors">
                  {rider.name}
                </h3>
                <p className="text-racing-gold text-xs font-heading font-semibold uppercase tracking-wide mt-1">
                  {rider.achievement}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HallOfFame;
