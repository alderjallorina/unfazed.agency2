import React from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function BlogPage() {
  const posts = [
    {
      title: "The Future of Web Design: Trends to Watch in 2025",
      excerpt: "Exploring the latest design trends, from AI-powered layouts to immersive 3D experiences that are shaping the future of digital design.",
      author: "Alex Chen",
      date: "January 15, 2025",
      readTime: "5 min read",
      category: "Design",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop&auto=format",
      featured: true
    },
    {
      title: "Video Marketing Statistics That Will Blow Your Mind",
      excerpt: "Data-driven insights into how video content is dominating social media and driving unprecedented engagement rates across all platforms.",
      author: "Jordan Kim",
      date: "January 10, 2025",
      readTime: "4 min read",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&h=400&fit=crop&auto=format"
    },
    {
      title: "Building Responsive Websites: A Complete Guide",
      excerpt: "Step-by-step guide to creating websites that look and perform beautifully on every device, from mobile phones to desktop screens.",
      author: "Maya Rodriguez",
      date: "January 8, 2025",
      readTime: "7 min read",
      category: "Development",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop&auto=format"
    },
    {
      title: "Social Media Content Strategy for 2025",
      excerpt: "How to create engaging content that cuts through the noise and builds authentic connections with your audience in the new year.",
      author: "Sam Taylor",
      date: "January 5, 2025",
      readTime: "6 min read",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&h=400&fit=crop&auto=format"
    },
    {
      title: "The Psychology of Color in Brand Design",
      excerpt: "Understanding how different colors influence consumer behavior and how to choose the perfect palette for your brand identity.",
      author: "Alex Chen",
      date: "December 28, 2024",
      readTime: "5 min read",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=400&fit=crop&auto=format"
    },
    {
      title: "Optimizing Website Performance: Speed Matters",
      excerpt: "Technical guide to improving website loading times and user experience through optimization techniques and best practices.",
      author: "Maya Rodriguez",
      date: "December 25, 2024",
      readTime: "8 min read",
      category: "Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format"
    }
  ];

  const categories = ["All", "Design", "Development", "Marketing", "Social Media", "Branding"];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Blog
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Insights, tips, and trends from the world of digital design, development, and marketing.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Post */}
          <div className="mb-16">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img
                    src={posts[0].image}
                    alt={posts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-medium px-3 py-1 bg-primary/10 text-primary rounded-full">
                      Featured
                    </span>
                    <span className="text-xs font-medium px-3 py-1 bg-accent text-accent-foreground rounded-full">
                      {posts[0].category}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {posts[0].title}
                  </h2>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {posts[0].excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {posts[0].author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {posts[0].date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {posts[0].readTime}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, index) => (
              <article
                key={index}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="aspect-video bg-muted overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium px-3 py-1 bg-accent text-accent-foreground rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {post.author}
                      <Calendar className="w-3 h-3 ml-2" />
                      {post.date}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-0 h-auto text-primary hover:text-primary/80"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}