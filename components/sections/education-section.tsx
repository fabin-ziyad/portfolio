"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, MapPin } from "lucide-react";

const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Stanford University",
    location: "Stanford, CA",
    period: "2016 - 2018",
    gpa: "3.9/4.0",
    description:
      "Specialized in Artificial Intelligence and Machine Learning with focus on cybersecurity applications. Completed thesis on 'Advanced Threat Detection Using Deep Learning'.",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Computer Security",
      "Distributed Systems",
      "Algorithms & Data Structures",
      "Software Engineering",
    ],
    achievements: [
      "Summa Cum Laude",
      "Dean's List (4 semesters)",
      "Outstanding Graduate Student Award",
      "Published 2 research papers",
    ],
  },
  {
    degree: "Bachelor of Science in Software Engineering",
    school: "University of California, Berkeley",
    location: "Berkeley, CA",
    period: "2012 - 2016",
    gpa: "3.8/4.0",
    description:
      "Comprehensive foundation in software development, computer systems, and engineering principles. Active in coding competitions and open-source contributions.",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Systems",
      "Web Development",
      "Software Architecture",
      "Computer Networks",
    ],
    achievements: [
      "Magna Cum Laude",
      "ACM Programming Contest Winner",
      "Google Summer of Code Participant",
      "President, Computer Science Club",
    ],
  },
];

const certifications = [
  {
    name: "AWS Certified Solutions Architect - Professional",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-PSA-12345",
    description:
      "Advanced certification demonstrating expertise in designing distributed systems on AWS.",
  },
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "2022",
    credentialId: "CEH-67890",
    description:
      "Comprehensive certification in ethical hacking and penetration testing methodologies.",
  },
  {
    name: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    date: "2022",
    credentialId: "GCP-PCA-11111",
    description:
      "Professional-level certification for designing and managing Google Cloud solutions.",
  },
  {
    name: "Certified Information Systems Security Professional (CISSP)",
    issuer: "ISC2",
    date: "2021",
    credentialId: "CISSP-22222",
    description:
      "Advanced certification in information security and risk management.",
  },
  {
    name: "TensorFlow Developer Certificate",
    issuer: "TensorFlow",
    date: "2021",
    credentialId: "TF-DEV-33333",
    description:
      "Certification demonstrating proficiency in machine learning with TensorFlow.",
  },
  {
    name: "Kubernetes Certified Application Developer (CKAD)",
    issuer: "Cloud Native Computing Foundation",
    date: "2020",
    credentialId: "CKAD-44444",
    description:
      "Certification for designing and building applications for Kubernetes.",
  },
];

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

        {/* Certifications */}
        {/* <div>
          <h3 className="text-2xl font-bold mb-8 flex items-center">
            <Award className="h-6 w-6 mr-3 text-primary" />
            Professional Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <GlassmorphismCard
                key={cert.credentialId}
                hover
                className="space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold  leading-tight mb-2">
                      {cert.name}
                    </h4>
                    <p className=" text-primary font-medium">{cert.issuer}</p>
                  </div>
                  <Badge variant="secondary" className="glass-hover">
                    {cert.date}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {cert.description}
                </p>

                <div className="text-xs text-muted-foreground">
                  <span className="font-medium">Credential ID:</span>{" "}
                  {cert.credentialId}
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
