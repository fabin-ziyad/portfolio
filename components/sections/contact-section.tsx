"use client";

import type React from "react";

import { useState } from "react";
import { GlassmorphismCard } from "@/components/glassmorphism-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  Globe,
  Calendar,
  MessageSquare,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@johndoe.dev",
    href: "mailto:hello@johndoe.dev",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "https://maps.google.com/?q=San+Francisco,+CA",
  },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/johndoe",
    username: "@johndoe",
    description: "Open source projects and contributions",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/johndoe",
    username: "John Doe",
    description: "Professional network and career updates",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://twitter.com/johndoe",
    username: "@johndoe",
    description: "Tech insights and industry thoughts",
  },
  {
    name: "Website",
    icon: Globe,
    href: "https://johndoe.dev",
    username: "johndoe.dev",
    description: "Personal blog and portfolio",
  },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);

    // In a real app, you would send the data to your backend
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Ready to collaborate on your next project? Let's discuss how we can
            bring your ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <GlassmorphismCard className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold flex items-center">
                <MessageSquare className="h-6 w-6 mr-3 text-primary" />
                Send a Message
              </h3>
              <p className="text-muted-foreground">
                Fill out the form below and I'll get back to you within 24
                hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                    className="glass-card border-white/20 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    className="glass-card border-white/20 focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What's this about?"
                  required
                  className="glass-card border-white/20 focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or idea..."
                  rows={6}
                  required
                  className="glass-card border-white/20 focus:border-primary resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full glass-hover bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </GlassmorphismCard>

          {/* Contact Info & Social Links */}
          <div className="space-y-8">
            {/* Contact Information */}
            <GlassmorphismCard className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold flex items-center">
                  <Mail className="h-6 w-6 mr-3 text-primary" />
                  Contact Information
                </h3>
                <p className="text-muted-foreground">
                  Prefer direct contact? Reach out through any of these
                  channels.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info) => {
                  const IconComponent = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.href}
                      className="flex items-center space-x-4 p-3 rounded-lg glass-hover transition-all duration-200"
                    >
                      <div className="p-2 rounded-lg bg-primary/20">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{info.label}</div>
                        <div className=" text-muted-foreground">
                          {info.value}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Call
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Quick Email
                </Button>
              </div>
            </GlassmorphismCard>

            {/* Social Links */}
            <GlassmorphismCard className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Connect With Me</h3>
                <p className="text-muted-foreground">
                  Follow my work and connect on social platforms.
                </p>
              </div>

              <div className="space-y-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 p-3 rounded-lg glass-hover transition-all duration-200 group"
                    >
                      <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{social.name}</div>
                        <div className=" text-primary">{social.username}</div>
                        <div className="text-xs text-muted-foreground">
                          {social.description}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </GlassmorphismCard>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <GlassmorphismCard className="max-w-2xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">
                Ready to Start Your Project?
              </h3>
              <p className="text-muted-foreground">
                Whether you need a full-stack application, AI integration, or
                cybersecurity consultation, I'm here to help bring your vision
                to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="glass-hover bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Start a Conversation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="glass-hover border-white/20 hover:bg-white/10 bg-transparent"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Book a Consultation
                </Button>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
      </div>
    </section>
  );
}
