import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ProgramStudentGalleryProps {
  title?: string;
  subtitle?: string;
  images: string[];
}

const ProgramStudentGallery = ({
  title = "Our Riders. Their Achievement.",
  subtitle = "Moments from the track — students who completed the program and earned their place.",
  images,
}: ProgramStudentGalleryProps) => {
  return (
    <section className="py-16 bg-dark-gray">
      <div className="racing-container">
        <div className="text-center mb-10">
          <h2 className="text-white font-heading font-bold text-2xl md:text-3xl uppercase mb-3">{title}</h2>
          <p className="text-steel-gray text-sm max-w-lg mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[1200px] mx-auto">
          {images.map((img, i) => (
            <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/40 transition-all duration-300">
              <img src={img} alt={`Graduate ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <p className="text-steel-gray mb-4 font-body">Ready to be in this photo?</p>
          <Link to="/programs" className="btn-primary text-sm">
            Enroll Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramStudentGallery;
