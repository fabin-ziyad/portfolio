"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { GlassmorphismCard } from "../glassmorphism-card";
import { ChevronDown, Download, Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToNext = () => {
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!mounted) return null;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-8">
          {/* Main Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-balance lens-effect">
                <span className="text-foreground">Software Engineer</span>
                <br />
                <span className="text-gradient">& AI Specialist</span>
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance lens-effect">
                Crafting innovative solutions in software development,
                artificial intelligence, automation, and cybersecurity
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="glass-hover bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="glass-hover border-white/20 hover:bg-white/10 px-8 py-3 bg-transparent"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              <Button
                variant="ghost"
                size="sm"
                className="glass-hover rounded-full p-3"
              >
                <Github className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="glass-hover rounded-full p-3"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="glass-hover rounded-full p-3"
              >
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
            <GlassmorphismCard hover className="text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary lens-effect">
                  5+
                </div>
                <div className=" text-muted-foreground lens-effect">
                  Years Experience
                </div>
              </div>
            </GlassmorphismCard>
            <GlassmorphismCard hover className="text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary lens-effect">
                  50+
                </div>
                <div className=" text-muted-foreground lens-effect">
                  Projects Completed
                </div>
              </div>
            </GlassmorphismCard>
            <GlassmorphismCard hover className="text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary lens-effect">
                  15+
                </div>
                <div className=" text-muted-foreground lens-effect">
                  Technologies Mastered
                </div>
              </div>
            </GlassmorphismCard>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <Button
          variant="ghost"
          size="sm"
          onClick={scrollToNext}
          className="glass-hover rounded-full p-3 animate-bounce"
        >
          <ChevronDown className="h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}
