import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const posts = [
  {
    title: "5 Essential Tips for Your First Track Day",
    excerpt: "Nervous about your first time on the track? Here's everything you need to know to make the most of your experience.",
    category: "Beginner Tips",
    date: "Feb 5, 2025",
    readTime: "5 min read",
    image: gallery1,
  },
  {
    title: "How to Choose the Right Training Program",
    excerpt: "Level 1, Level 3, or Superbike School? We break down which program is perfect for your skill level and goals.",
    category: "Training Guide",
    date: "Jan 28, 2025",
    readTime: "4 min read",
    image: gallery2,
  },
  {
    title: "From Beginner to National Champion: Amit's Story",
    excerpt: "How one of our students went from never riding on track to winning the National Rookie Championship in 18 months.",
    category: "Success Story",
    date: "Jan 15, 2025",
    readTime: "7 min read",
    image: gallery3,
  },
  {
    title: "Understanding Racing Lines: The Complete Guide",
    excerpt: "Master the art of finding the fastest line through any corner. Includes diagrams and video examples.",
    category: "Technique",
    date: "Jan 8, 2025",
    readTime: "6 min read",
    image: gallery4,
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
          <div className="racing-container relative z-10 text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Blog & Resources
            </p>
            <h1 className="text-racing-black mb-4">Racing Tips & Stories</h1>
            <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto">
              Training tips, technique guides, and inspiring stories from our community
            </p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-20 bg-white">
          <div className="racing-container">
            <div className="grid sm:grid-cols-2 gap-8">
              {posts.map((post) => (
                <article
                  key={post.title}
                  className="group bg-white rounded-xl overflow-hidden border border-steel-gray/20 hover:border-steel-gray/40 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-semibold text-electric-cyan">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-medium-gray mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-racing-black mb-2 group-hover:text-electric-cyan transition-colors">
                      {post.title}
                    </h3>
                    <p className="font-body text-medium-gray text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1 text-electric-cyan font-semibold text-sm group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-medium-gray mb-4">More articles coming soon!</p>
              <Link to="/contact" className="btn-secondary">
                Subscribe to Updates
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
