"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Play } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "AI-Powered Code Review Assistant",
    description:
      "An intelligent code review tool that uses machine learning to identify potential bugs, security vulnerabilities, and suggest improvements. Built with Python, TensorFlow, and integrated with GitHub API.",
    image: "/ai-code-review-dashboard-interface.jpg",
    technologies: [
      "Python",
      "TensorFlow",
      "FastAPI",
      "React",
      "GitHub API",
      "Docker",
    ],
    category: "AI/ML",
    links: {
      github: "https://github.com/username/ai-code-review",
      live: "https://ai-code-review.demo.com",
    },
    featured: true,
  },
  {
    title: "Cybersecurity Threat Detection Platform",
    description:
      "Real-time threat detection system that monitors network traffic and identifies potential security breaches using advanced pattern recognition and anomaly detection algorithms.",
    image: "/cybersecurity-threat-dashboard.png",
    technologies: [
      "Python",
      "Elasticsearch",
      "Kibana",
      "Redis",
      "WebSocket",
      "React",
    ],
    category: "Cybersecurity",
    links: {
      github: "https://github.com/username/threat-detection",
      demo: "https://threat-detection.demo.com",
    },
    featured: true,
  },
  {
    title: "Automated DevOps Pipeline",
    description:
      "Complete CI/CD pipeline automation with infrastructure as code, automated testing, security scanning, and deployment orchestration across multiple cloud providers.",
    image: "/devops-pipeline-dashboard-with-deployment-stages.jpg",
    technologies: [
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "AWS",
      "Docker",
      "Ansible",
    ],
    category: "DevOps",
    links: {
      github: "https://github.com/username/devops-pipeline",
    },
    featured: true,
  },
  {
    title: "Smart Home Automation Hub",
    description:
      "IoT-based home automation system with voice control, mobile app, and AI-driven energy optimization. Integrates with multiple smart device protocols.",
    image: "/smart-home-automation-control-panel.jpg",
    technologies: [
      "Node.js",
      "React Native",
      "MQTT",
      "TensorFlow",
      "AWS IoT",
      "MongoDB",
    ],
    category: "Automation",
    links: {
      github: "https://github.com/username/smart-home",
      live: "https://smart-home.demo.com",
    },
  },
  {
    title: "E-commerce Analytics Platform",
    description:
      "Comprehensive analytics dashboard for e-commerce businesses with real-time sales tracking, customer behavior analysis, and predictive insights.",
    image: "/e-commerce-analytics-dashboard-with-charts.jpg",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "Python",
      "Chart.js",
      "Stripe API",
      "Vercel",
    ],
    category: "Web Development",
    links: {
      github: "https://github.com/username/ecommerce-analytics",
      live: "https://ecommerce-analytics.demo.com",
    },
  },
  {
    title: "Blockchain Voting System",
    description:
      "Secure, transparent voting system built on blockchain technology with cryptographic verification and immutable audit trails.",
    image: "/blockchain-voting-interface-with-security-features.jpg",
    technologies: [
      "Solidity",
      "Web3.js",
      "React",
      "Ethereum",
      "IPFS",
      "MetaMask",
    ],
    category: "Blockchain",
    links: {
      github: "https://github.com/username/blockchain-voting",
      demo: "https://blockchain-voting.demo.com",
    },
  },
];

const categories = [
  "All",
  "AI/ML",
  "Cybersecurity",
  "DevOps",
  "Automation",
  "Web Development",
  "Blockchain",
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            A showcase of innovative solutions across AI, cybersecurity,
            automation, and modern web development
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

        {/* Featured Projects */}
        <div className="space-y-12 mb-16">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <GlassmorphismCard
                key={project.title}
                hover
                className="overflow-hidden"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  <div
                    className={`space-y-6 ${
                      index % 2 === 1 ? "lg:col-start-2" : ""
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="glass-hover">
                          {project.category}
                        </Badge>
                        <div className="flex space-x-2">
                          {project.links.github && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="glass-hover p-2"
                            >
                              <Github className="h-4 w-4" />
                            </Button>
                          )}
                          {project.links.live && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="glass-hover p-2"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          )}
                          {project.links.demo && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="glass-hover p-2"
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="glass-hover"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex space-x-4">
                      {project.links.live && (
                        <Button className="glass-hover bg-primary text-primary-foreground hover:bg-primary/90">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Live
                        </Button>
                      )}
                      {project.links.github && (
                        <Button
                          variant="outline"
                          className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          Source Code
                        </Button>
                      )}
                      {project.links.demo && (
                        <Button
                          variant="outline"
                          className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Demo
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300" />
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={500}
                        height={300}
                        className="relative rounded-lg w-full h-auto glass-card"
                      />
                    </div>
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
        </div>

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects
            .filter((project) => !project.featured)
            .map((project) => (
              <GlassmorphismCard
                key={project.title}
                hover
                className="space-y-4"
              >
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg blur-lg group-hover:blur-xl transition-all duration-300" />
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="relative rounded-lg w-full h-48 object-cover glass-card"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="glass-hover">
                      {project.category}
                    </Badge>
                    <div className="flex space-x-1">
                      {project.links.github && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="glass-hover p-2"
                        >
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                      {project.links.live && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="glass-hover p-2"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                      {project.links.demo && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="glass-hover p-2"
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className=" text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-xs glass-hover"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" className="text-xs glass-hover">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
          >
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}
