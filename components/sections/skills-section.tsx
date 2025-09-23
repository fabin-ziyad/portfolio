"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/utils/constant";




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


                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="glass-hover-dark transition-duration-500 text-[16px]"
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
                "Database Design",
                "Performance Optimization",
                "Code Review",
                "Problem Solving",
                "Team Collaboration",
                "Continuous Learning",
              ].map((skill) => (
                <Badge key={skill} variant="outline" className="glass-hover-dark text-[16px]">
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
