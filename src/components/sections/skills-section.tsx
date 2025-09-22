import { GlassmorphismCard } from "../glassmorphism-card";
import { Badge } from "../ui/badge";
import {
  Code,
  Database,
  Shield,
  Cpu,
  Cloud,
  Zap,
  Smartphone,
  Bot,
  TestTube,
  Layers,
  Workflow,
  Lock,
} from "lucide-react";

const skillCategories = [
  {
    title: "Full-Stack Development",
    icon: Code,
    skills: [
      { name: "React/Next.js", icon: Code },
      { name: "TypeScript", icon: Code },
      { name: "Node.js", icon: Database },
      { name: "Python", icon: Database },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Python",
      "Django",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    title: "No-Code/Low-Code Platforms",
    icon: Smartphone,
    skills: [
      { name: "Zapier", icon: Zap },
      { name: "Make (Integromat)", icon: Workflow },
      { name: "Bubble", icon: Layers },
      { name: "Webflow", icon: Code },
    ],
    technologies: [
      "Zapier",
      "Make",
      "Bubble",
      "Webflow",
      "Airtable",
      "Notion",
      "Retool",
      "Supabase",
      "Firebase",
    ],
  },
  {
    title: "AI & Automation",
    icon: Bot,
    skills: [
      { name: "OpenAI APIs", icon: Cpu },
      { name: "LangChain", icon: Bot },
      { name: "Process Automation", icon: Zap },
      { name: "Workflow Design", icon: Workflow },
    ],
    technologies: [
      "OpenAI",
      "LangChain",
      "TensorFlow",
      "PyTorch",
      "Hugging Face",
      "AutoGen",
      "CrewAI",
      "Selenium",
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Docker", icon: Cloud },
      { name: "AWS/Azure", icon: Cloud },
      { name: "Kubernetes", icon: Layers },
      { name: "CI/CD Pipelines", icon: Workflow },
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
      "Netlify",
    ],
  },
  {
    title: "Automated Testing",
    icon: TestTube,
    skills: [
      { name: "Playwright", icon: TestTube },
      { name: "Cypress", icon: TestTube },
      { name: "Jest/Vitest", icon: TestTube },
      { name: "API Testing", icon: Database },
    ],
    technologies: [
      "Playwright",
      "Cypress",
      "Jest",
      "Vitest",
      "Selenium",
      "Postman",
      "Insomnia",
      "K6",
      "Artillery",
    ],
  },
  {
    title: "Cybersecurity",
    icon: Shield,
    skills: [
      { name: "Penetration Testing", icon: Shield },
      { name: "Security Auditing", icon: Lock },
      { name: "OWASP Standards", icon: Shield },
      { name: "Threat Analysis", icon: Shield },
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
      "JWT",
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
            A comprehensive toolkit spanning full-stack development, no-code
            platforms, AI automation, DevOps, testing, and cybersecurity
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

                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center space-x-3 p-3 rounded-lg glass-hover transition-all duration-200"
                      >
                        <div className="p-1.5 rounded-md bg-primary/10">
                          <SkillIcon className="h-4 w-4 text-primary" />
                        </div>
                        <span className=" font-medium">{skill.name}</span>
                      </div>
                    );
                  })}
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
                "GraphQL",
                "Microservices",
                "System Design",
                "Database Design",
                "Performance Optimization",
                "Code Review",
                "Technical Leadership",
                "Problem Solving",
                "Team Collaboration",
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
