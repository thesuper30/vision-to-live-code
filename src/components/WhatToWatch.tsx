import { Play } from "lucide-react";

const videos = [
  { title: "Mad Rabbit Expert Trainer Diaries", description: "Go behind the scenes with our expert trainers as they share insights.", duration: "12:30", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=640&h=360&fit=crop" },
  { title: "Race Day Breakdown", description: "A complete walkthrough of what happens on race day at the track.", duration: "8:45", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=640&h=360&fit=crop" },
  { title: "Cornering Masterclass", description: "Learn advanced cornering techniques from national champions.", duration: "15:20", image: "https://images.unsplash.com/photo-1622185135505-2d795003994a?w=640&h=360&fit=crop" },
  { title: "From Street to Track", description: "A beginner's journey through Level 1 & 2 foundations.", duration: "10:15", image: "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=640&h=360&fit=crop" },
  { title: "Superbike Unleashed", description: "Pushing the limits of high-performance machines on track.", duration: "9:50", image: "https://images.unsplash.com/photo-1590080876351-941da357af6a?w=640&h=360&fit=crop" },
  { title: "The Perfect Lap", description: "Breaking down every corner of a championship-winning lap.", duration: "14:00", image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=640&h=360&fit=crop" },
];

const WhatToWatch = () => {
  return (
    <section className="py-16 lg:py-20 bg-dark-gray overflow-hidden">
      <div className="racing-container mb-8">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-white uppercase tracking-wide">
          What to Watch
        </h2>
        <div className="w-16 h-1 bg-racing-gold mt-3" />
      </div>

      <div className="racing-container">
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide -mr-6">
          {videos.map((video) => (
            <div
              key={video.title}
              className="flex-shrink-0 w-[280px] sm:w-[320px] bg-light-gray rounded-xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all group cursor-pointer"
            >
              <div className="relative aspect-video bg-racing-black">
                <img src={video.image} alt={video.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-racing-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-racing-gold flex items-center justify-center">
                    <Play className="w-5 h-5 text-racing-black fill-racing-black" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 bg-racing-black/80 text-white text-[10px] font-heading font-bold px-2 py-0.5 rounded">
                  {video.duration}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-heading font-bold text-white text-sm mb-1 group-hover:text-racing-gold transition-colors line-clamp-1">
                  {video.title}
                </h4>
                <p className="text-steel-gray text-xs line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatToWatch;
