"use client";

import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react";

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/johndoe" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/in/johndoe" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/johndoe" },
  { name: "Email", icon: Mail, href: "mailto:hello@johndoe.dev" },
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlassmorphismCard className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand & Description */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gradient">John Doe</h3>
              <p className="text-muted-foreground leading-relaxed">
                Software Engineer specializing in AI, cybersecurity, and
                automation. Building innovative solutions that make a
                difference.
              </p>
              <div className="flex space-x-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="ghost"
                      size="sm"
                      className="glass-hover rounded-full p-2"
                      asChild
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <IconComponent className="h-4 w-4" />
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => {
                      const element = document.getElementById(
                        link.href.slice(1)
                      );
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="text-left  text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Get In Touch</h4>
              <div className="space-y-2  text-muted-foreground">
                <p>San Francisco, CA</p>
                <p>hello@johndoe.dev</p>
                <p>+1 (555) 123-4567</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
                asChild
              >
                <a href="mailto:hello@johndoe.dev">
                  <Mail className="mr-2 h-4 w-4" />
                  Send Message
                </a>
              </Button>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center  text-muted-foreground">
              <span>Made with</span>
              <Heart className="h-4 w-4 mx-1 text-red-500" />
              <span>using Next.js, TypeScript & Tailwind CSS</span>
            </div>

            <div className="flex items-center gap-4">
              <p className=" text-muted-foreground">
                © 2024 John Doe. All rights reserved.
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                className="glass-hover rounded-full p-2"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </GlassmorphismCard>
      </div>
    </footer>
  );
}
