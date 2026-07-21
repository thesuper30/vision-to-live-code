import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const posts = [
  {
    title: "Mastering the Perfect Racing Line: A Beginner's Guide",
    excerpt: "Learn how to find the fastest and safest line through any corner on the track.",
    category: "Riding Techniques",
    date: "Jan 28, 2026",
    readTime: "6 min read",
    author: "Coach Rajesh",
    image: gallery1,
  },
  {
    title: "Threshold Braking vs Trail Braking: When to Use Each",
    excerpt: "Understanding the difference between these two braking techniques can shave seconds off your lap time.",
    category: "Riding Techniques",
    date: "Jan 20, 2026",
    readTime: "5 min read",
    author: "Coach Vikram",
    image: gallery2,
  },
  {
    title: "Pre-Track Day Bike Inspection Checklist",
    excerpt: "Don't arrive at the track unprepared. Follow this comprehensive checklist.",
    category: "Bike Setup",
    date: "Jan 15, 2026",
    readTime: "4 min read",
    author: "Technical Team",
    image: gallery3,
  },
];

interface ProgramBlogPreviewProps {
  hidePreHeading?: boolean;
}

const ProgramBlogPreview = ({ hidePreHeading = false }: ProgramBlogPreviewProps) => {
  return (
    <section className="py-16 bg-dark-gray">
      <div className="racing-container">
        <div className="text-center mb-12">
          {!hidePreHeading && <p className="text-pre-heading mb-4">Blog & Articles</p>}
          <h2 className="text-white mb-4">
            Racing <span className="text-gradient-gold">Blog</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group bg-light-gray rounded-xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={post.image} alt={post.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3">
                  <span className="premium-tag text-[10px]">{post.category}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-4 text-xs text-medium-gray mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-white mb-2 group-hover:text-racing-gold transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="font-body text-steel-gray text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-medium-gray">By {post.author}</span>
                  <span className="inline-flex items-center gap-1 text-electric-cyan font-semibold text-sm">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/resources#blog" className="btn-secondary text-sm">View All Articles</Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramBlogPreview;
