import { useState } from "react";
import { Calendar, ArrowRight, Clock, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import heroImage from "@/assets/hero-racing.jpg";
import coachTraining from "@/assets/coach-training.jpg";
import classroomImage from "@/assets/classroom-training.jpg";
import victoryImage from "@/assets/victory-celebration.jpg";
import programLevel1 from "@/assets/program-level1.jpg";

const blogCategories = [
  "All Posts", "Riding Techniques", "Bike Setup & Maintenance", "Safety & Gear",
  "Track Guides", "Racing Psychology", "Student Success Stories", "Industry News",
];

const posts = [
  {
    title: "Mastering the Perfect Racing Line: A Beginner's Guide",
    excerpt: "Learn how to find the fastest and safest line through any corner on the track. Includes detailed diagrams and video examples from our coaches.",
    category: "Riding Techniques",
    date: "Jan 28, 2026",
    readTime: "6 min read",
    author: "Coach Rajesh",
    image: gallery1,
  },
  {
    title: "Threshold Braking vs Trail Braking: When to Use Each",
    excerpt: "Understanding the difference between these two braking techniques can shave seconds off your lap time. Our expert breakdown explains when and how.",
    category: "Riding Techniques",
    date: "Jan 20, 2026",
    readTime: "5 min read",
    author: "Coach Vikram",
    image: gallery2,
  },
  {
    title: "Pre-Track Day Bike Inspection Checklist",
    excerpt: "Don't arrive at the track unprepared. Follow this comprehensive checklist to ensure your bike is ready for peak performance and safety.",
    category: "Bike Setup & Maintenance",
    date: "Jan 15, 2026",
    readTime: "4 min read",
    author: "Technical Team",
    image: gallery3,
  },
  {
    title: "Complete Racing Gear Guide: What You Really Need",
    excerpt: "From helmets to boots, we break down the essential safety gear for track riding. Plus, our recommendations for every budget level.",
    category: "Safety & Gear",
    date: "Jan 10, 2026",
    readTime: "7 min read",
    author: "Safety Officer",
    image: gallery4,
  },
  {
    title: "Kari Motor Speedway Complete Track Guide",
    excerpt: "Corner-by-corner breakdown of one of India's premier racing circuits. Learn the optimal lines, braking points, and throttle application zones.",
    category: "Track Guides",
    date: "Jan 5, 2026",
    readTime: "8 min read",
    author: "Coach Rajesh",
    image: heroImage,
  },
  {
    title: "Overcoming Fear on Your First Track Day",
    excerpt: "It's normal to feel nervous. Learn mental preparation techniques used by professional racers to stay focused, confident, and in control.",
    category: "Racing Psychology",
    date: "Dec 28, 2025",
    readTime: "5 min read",
    author: "Sports Psychologist",
    image: coachTraining,
  },
  {
    title: "From Nervous Beginner to Podium Finisher: Rahul's Journey",
    excerpt: "How one student went from never riding on track to winning the National Rookie Championship in just 18 months of dedicated training.",
    category: "Student Success Stories",
    date: "Dec 20, 2025",
    readTime: "7 min read",
    author: "Editorial Team",
    image: victoryImage,
  },
  {
    title: "Body Positioning Secrets from National Champions",
    excerpt: "Our champion coaches share the body positioning techniques that separate fast riders from truly quick ones. Small changes, big results.",
    category: "Riding Techniques",
    date: "Dec 15, 2025",
    readTime: "6 min read",
    author: "Coach Vikram",
    image: classroomImage,
  },
  {
    title: "Electric Racing: The Future of Motorsport in India",
    excerpt: "As the world shifts towards sustainability, we explore how electric racing is emerging in India and what it means for track enthusiasts.",
    category: "Industry News",
    date: "Dec 10, 2025",
    readTime: "5 min read",
    author: "Editorial Team",
    image: programLevel1,
  },
];

const ResourcesBlog = () => {
  const [activeCategory, setActiveCategory] = useState("All Posts");
  const [visibleCount, setVisibleCount] = useState(6);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = posts.filter(post => {
    const matchesCategory = activeCategory === "All Posts" || post.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog" className="py-16 md:py-24 bg-dark-gray scroll-mt-24">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">Blog & Articles</p>
          <h2 className="text-white mb-4">
            Racing <span className="text-gradient-gold">Blog</span>
          </h2>
          <p className="font-body text-steel-gray max-w-2xl mx-auto">
            Learn from professional coaches and experienced riders. Deep dives into racing techniques, bike setup tips, and mental preparation.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-medium-gray" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="premium-input pl-12"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {blogCategories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setVisibleCount(6); }}
              className={`px-4 py-2 rounded-full font-heading font-semibold text-xs uppercase whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-racing-gold text-racing-black"
                  : "bg-light-gray text-steel-gray hover:text-white border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(0, visibleCount).map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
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
                  <span className="inline-flex items-center gap-1 text-electric-cyan font-semibold text-sm group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-steel-gray">No articles found matching your search.</p>
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="text-center mt-10">
            <button onClick={() => setVisibleCount(prev => prev + 6)} className="btn-secondary text-sm">Load More Articles</button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-steel-gray mb-4">Have a racing story to share?</p>
          <Link to="/contact" className="btn-accent text-sm">Contact Us to Be Featured</Link>
        </div>
      </div>
    </section>
  );
};

export default ResourcesBlog;
