"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, MapPin } from "lucide-react";
import { education } from "@/utils/constant";

export function EducationSection() {
  return (
    <section id="education" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Education & Certifications</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Academic foundation and professional certifications that drive
            continuous learning and expertise
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center">
            <GraduationCap className="h-6 w-6 mr-3 text-primary" />
            Education
          </h3>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <GlassmorphismCard
                key={`${edu.school}-${edu.period}`}
                hover
                className="relative"
              >
                {/* Timeline connector */}
                {index < education.length - 1 && (
                  <div className="absolute left-8 top-full w-0.5 h-8 bg-gradient-to-b from-primary to-transparent" />
                )}

                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Timeline dot and period */}
                  <div className="flex-shrink-0 flex items-center lg:flex-col lg:items-center gap-4 lg:gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary animate-glow" />
                    <div className="text-center">
                      <div className=" font-medium text-primary">
                        {edu.period}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        GPA: {edu.gpa}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold">{edu.degree}</h4>
                      <div className="flex items-center text-lg font-semibold text-primary">
                        <GraduationCap className="h-5 w-5 mr-2" />
                        {edu.school}
                      </div>
                      <div className="flex items-center  text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        {edu.location}
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>

                    {/* Coursework */}
                    <div className="space-y-3">
                      <h5 className="font-semibold">Relevant Coursework:</h5>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <Badge
                            key={course}
                            variant="outline"
                            className="glass-hover"
                          >
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-3">
                      <h5 className="font-semibold">Achievements:</h5>
                      <div className="flex flex-wrap gap-2">
                        {edu.achievements.map((achievement) => (
                          <Badge
                            key={achievement}
                            variant="secondary"
                            className="glass-hover"
                          >
                            <Award className="h-3 w-3 mr-1" />
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
