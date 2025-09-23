"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building, Linkedin, Link } from "lucide-react";
import { experiences } from "@/utils/constant";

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

                      <div className="flex gap-x-6">
                        <a href={experience?.website}>
                          <Link size={20} />
                        </a>
                        <a href={experience?.linkedIn}>
                          <Linkedin size={20} />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center  text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      {experience.location}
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
