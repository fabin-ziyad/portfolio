"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Database, Shield, Cpu, Cloud, Zap } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    skills: [
      { name: "React/Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Vue.js", level: 80 },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind",
      "Vue.js",
      "Nuxt.js",
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Python", level: 85 },
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 82 },
    ],
    technologies: [
      "Node.js",
      "Express",
      "Python",
      "Django",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "GraphQL",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: Cpu,
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "PyTorch", level: 80 },
      { name: "OpenAI APIs", level: 90 },
      { name: "LangChain", level: 85 },
    ],
    technologies: [
      "TensorFlow",
      "PyTorch",
      "OpenAI",
      "LangChain",
      "Hugging Face",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Docker", level: 88 },
      { name: "AWS", level: 85 },
      { name: "Kubernetes", level: 75 },
      { name: "CI/CD", level: 90 },
    ],
    technologies: [
      "Docker",
      "AWS",
      "Azure",
      "GCP",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
      "Vercel",
    ],
  },
  {
    title: "Cybersecurity",
    icon: Shield,
    skills: [
      { name: "Penetration Testing", level: 80 },
      { name: "Security Auditing", level: 85 },
      { name: "OWASP", level: 88 },
      { name: "Cryptography", level: 75 },
    ],
    technologies: [
      "OWASP",
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "Metasploit",
      "Kali Linux",
      "SSL/TLS",
      "OAuth",
    ],
  },
  {
    title: "Automation",
    icon: Zap,
    skills: [
      { name: "Process Automation", level: 90 },
      { name: "API Integration", level: 95 },
      { name: "Workflow Design", level: 88 },
      { name: "Testing Automation", level: 85 },
    ],
    technologies: [
      "Zapier",
      "Make",
      "Selenium",
      "Playwright",
      "Jest",
      "Cypress",
      "GitHub Actions",
      "Webhooks",
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Skills & Technologies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            A comprehensive toolkit spanning modern web development, AI/ML,
            cybersecurity, and automation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <GlassmorphismCard
                key={category.title}
                hover
                className="space-y-6"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                {/* Skill Levels */}
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className=" font-medium">{skill.name}</span>
                        <span className=" text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="glass-hover"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </GlassmorphismCard>
            );
          })}
        </div>

        {/* Additional Skills */}
        <div className="mt-16">
          <GlassmorphismCard className="text-center">
            <h3 className="text-xl font-semibold mb-4">Additional Expertise</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Agile/Scrum",
                "Git/GitHub",
                "REST APIs",
                "Microservices",
                "System Design",
                "Database Design",
                "Performance Optimization",
                "Code Review",
                "Technical Leadership",
                "Problem Solving",
                "Team Collaboration",
                "Continuous Learning",
              ].map((skill) => (
                <Badge key={skill} variant="outline" className="glass-hover">
                  {skill}
                </Badge>
              ))}
            </div>
          </GlassmorphismCard>
        </div>
      </div>
    </section>
  );
}
