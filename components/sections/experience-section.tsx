"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building } from "lucide-react";

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    period: "2022 - Present",
    type: "Full-time",
    description:
      "Leading development of AI-powered applications and cybersecurity solutions. Architected scalable microservices handling 1M+ daily requests. Mentored junior developers and established best practices for secure coding.",
    achievements: [
      "Reduced system vulnerabilities by 85% through comprehensive security audits",
      "Improved application performance by 60% using advanced optimization techniques",
      "Led a team of 8 developers in delivering critical AI features ahead of schedule",
      "Implemented automated testing pipeline reducing bugs by 40%",
    ],
    technologies: [
      "React",
      "Node.js",
      "Python",
      "AWS",
      "Docker",
      "Kubernetes",
      "TensorFlow",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "InnovateLab",
    location: "Austin, TX",
    period: "2020 - 2022",
    type: "Full-time",
    description:
      "Developed and maintained multiple web applications using modern frameworks. Specialized in creating automated workflows and integrating third-party APIs. Collaborated with cross-functional teams to deliver high-quality products.",
    achievements: [
      "Built 15+ production applications serving 100K+ users",
      "Automated manual processes saving 20+ hours per week",
      "Integrated 25+ third-party APIs and services",
      "Maintained 99.9% uptime across all applications",
    ],
    technologies: [
      "Vue.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "GitHub Actions",
    ],
  },
  {
    title: "Software Developer",
    company: "StartupXYZ",
    location: "Remote",
    period: "2019 - 2020",
    type: "Full-time",
    description:
      "Joined early-stage startup to build MVP from ground up. Worked directly with founders to translate business requirements into technical solutions. Gained experience in rapid prototyping and agile development.",
    achievements: [
      "Built complete MVP in 6 months from concept to launch",
      "Implemented real-time features using WebSocket technology",
      "Optimized database queries improving response time by 70%",
      "Established CI/CD pipeline and deployment processes",
    ],
    technologies: ["React", "Node.js", "Socket.io", "MySQL", "AWS", "Docker"],
  },
  {
    title: "Junior Developer",
    company: "WebDev Agency",
    location: "New York, NY",
    period: "2018 - 2019",
    type: "Full-time",
    description:
      "Started career developing custom websites and web applications for various clients. Learned fundamental web technologies and best practices. Collaborated with designers and project managers to deliver client projects.",
    achievements: [
      "Delivered 30+ client projects on time and within budget",
      "Learned 10+ new technologies and frameworks",
      "Improved code quality through peer reviews and mentorship",
      "Contributed to open-source projects and internal tools",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress", "MySQL"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Work Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            A journey through innovative companies, building scalable solutions
            and leading technical initiatives
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <GlassmorphismCard
              key={`${experience.company}-${experience.period}`}
              hover
              className="relative"
            >
              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-full w-0.5 h-8 bg-gradient-to-b from-primary to-transparent" />
              )}

              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Timeline dot and period */}
                <div className="flex-shrink-0 flex items-center lg:flex-col lg:items-center gap-4 lg:gap-2">
                  <div className="w-4 h-4 rounded-full bg-primary animate-glow" />
                  <div className="text-center">
                    <div className=" font-medium text-primary">
                      {experience.period}
                    </div>
                    <Badge variant="secondary" className="glass-hover mt-1">
                      {experience.type}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="text-xl font-bold">{experience.title}</h3>
                      <div className="flex items-center  text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        {experience.location}
                      </div>
                    </div>
                    <div className="flex items-center text-lg font-semibold text-primary">
                      <Building className="h-5 w-5 mr-2" />
                      {experience.company}
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {experience.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {experience.achievements.map(
                        (achievement, achievementIndex) => (
                          <li
                            key={achievementIndex}
                            className="flex items-start"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                            <span className=" text-muted-foreground">
                              {achievement}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="glass-hover"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </GlassmorphismCard>
          ))}
        </div>
      </div>
    </section>
  );
}
