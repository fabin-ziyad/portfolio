"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";

const blogPosts = [
  {
    title: "The Future of AI in Cybersecurity: Trends and Predictions for 2025",
    excerpt:
      "Exploring how artificial intelligence is revolutionizing threat detection, automated response systems, and the evolving landscape of digital security.",
    image: "/placeholder.svg?key=ai-cyber",
    category: "AI & Security",
    date: "2024-03-15",
    readTime: "8 min read",
    tags: ["AI", "Cybersecurity", "Machine Learning", "Threat Detection"],
    featured: true,
  },
  {
    title: "Building Scalable Microservices with Node.js and Kubernetes",
    excerpt:
      "A comprehensive guide to architecting and deploying microservices that can handle millions of requests while maintaining high availability.",
    image: "/placeholder.svg?key=microservices",
    category: "DevOps",
    date: "2024-03-10",
    readTime: "12 min read",
    tags: ["Node.js", "Kubernetes", "Microservices", "DevOps"],
    featured: true,
  },
  {
    title: "Automating Code Reviews with Machine Learning",
    excerpt:
      "How to leverage ML algorithms to automatically identify code quality issues, security vulnerabilities, and suggest improvements.",
    image: "/placeholder.svg?key=code-review",
    category: "Automation",
    date: "2024-03-05",
    readTime: "10 min read",
    tags: ["Machine Learning", "Code Review", "Automation", "Python"],
    featured: true,
  },
  {
    title: "Zero-Trust Architecture: Implementation Best Practices",
    excerpt:
      "A deep dive into implementing zero-trust security models in modern cloud environments and enterprise systems.",
    image: "/placeholder.svg?key=zero-trust",
    category: "Cybersecurity",
    date: "2024-02-28",
    readTime: "15 min read",
    tags: ["Zero Trust", "Security", "Cloud", "Architecture"],
  },
  {
    title: "React Server Components: The Future of Full-Stack Development",
    excerpt:
      "Understanding the paradigm shift in React development and how server components are changing the way we build applications.",
    image: "/placeholder.svg?key=react-server",
    category: "Web Development",
    date: "2024-02-20",
    readTime: "7 min read",
    tags: ["React", "Next.js", "Server Components", "Full-Stack"],
  },
  {
    title: "Implementing CI/CD Pipelines with Advanced Security Scanning",
    excerpt:
      "Best practices for integrating security scanning, vulnerability assessment, and compliance checks into your deployment pipeline.",
    image: "/placeholder.svg?key=cicd-security",
    category: "DevOps",
    date: "2024-02-15",
    readTime: "11 min read",
    tags: ["CI/CD", "Security", "DevOps", "Automation"],
  },
];

const categories = [
  "All",
  "AI & Security",
  "DevOps",
  "Automation",
  "Cybersecurity",
  "Web Development",
];

export function BlogSection() {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <section id="blog" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Tech Insights & Articles</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Sharing knowledge about cutting-edge technologies, best practices,
            and industry insights
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Articles */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center">
            <TrendingUp className="h-6 w-6 mr-3 text-primary" />
            Featured Articles
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <GlassmorphismCard
                key={post.title}
                hover
                className="space-y-4 group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="glass-hover">
                      {post.category}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center  text-muted-foreground space-x-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </h4>

                  <p className=" text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs glass-hover"
                      >
                        {tag}
                      </Badge>
                    ))}
                    {post.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs glass-hover">
                        +{post.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center text-primary  font-medium group-hover:text-primary/80 transition-colors">
                    Read Article
                    <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center">
            <BookOpen className="h-6 w-6 mr-3 text-primary" />
            Recent Articles
          </h3>

          <div className="space-y-6">
            {regularPosts.map((post) => (
              <GlassmorphismCard
                key={post.title}
                hover
                className="group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="relative overflow-hidden rounded-lg">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={300}
                        height={200}
                        className="w-full h-40 md:h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge
                          variant="secondary"
                          className="glass-hover text-xs"
                        >
                          {post.category}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="md:w-2/3 space-y-3">
                    <div className="flex items-center  text-muted-foreground space-x-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>

                    <h4 className="text-xl font-semibold leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>

                    <p className="text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-xs glass-hover"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center text-primary  font-medium group-hover:text-primary/80 transition-colors">
                      Read Article
                      <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <GlassmorphismCard className="text-center max-w-2xl mx-auto">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Stay Updated</h3>
              <p className="text-muted-foreground">
                Get the latest articles and insights delivered directly to your
                inbox. No spam, just quality content.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg glass-card border border-white/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <Button className="glass-hover bg-primary text-primary-foreground hover:bg-primary/90">
                Subscribe
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              Join 500+ developers and tech professionals who read my weekly
              insights.
            </p>
          </div>
        </GlassmorphismCard>
      </div>
    </section>
  );
}
