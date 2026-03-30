import { Play } from "lucide-react";

const documentaries = [
  { title: "Mad Rabbit Expert Trainer Diaries", description: "An intimate look at the lives, methods, and philosophies of our expert trainers.", image: "" },
  { title: "Trainer Story: Road to Excellence", description: "From grassroots racing to coaching champions — one trainer's inspiring journey.", image: "" },
  { title: "Behind the Helmet", description: "What it takes to compete at the national level — told by the riders themselves.", image: "" },
  { title: "The Making of a Champion", description: "Following a Level 1 beginner through to their first championship podium.", image: "" },
];

const Documentaries = () => {
  return (
    <section className="py-16 lg:py-20 bg-racing-black">
      <div className="racing-container">
        <div className="mb-10">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase tracking-wide">
            Documentaries
          </h2>
          <div className="w-16 h-1 bg-racing-gold mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {documentaries.map((doc) => (
            <div
              key={doc.title}
              className="relative rounded-xl overflow-hidden group cursor-pointer border border-white/[0.08] hover:border-racing-gold/30 transition-all"
            >
              <div className="aspect-[16/9] bg-dark-gray flex items-center justify-center">
                {doc.image ? (
                  <img src={doc.image} alt={doc.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-steel-gray/20 font-heading font-bold text-xs uppercase tracking-widest">
                    Documentary Thumbnail
                  </span>
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-racing-black/90 via-racing-black/30 to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-racing-gold/90 flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                  <Play className="w-7 h-7 text-racing-black fill-racing-black ml-1" />
                </div>
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading font-bold text-lg md:text-xl text-white uppercase group-hover:text-racing-gold transition-colors">
                  {doc.title}
                </h3>
                <p className="text-steel-gray text-sm mt-1">{doc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Documentaries;
