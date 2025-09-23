import { Code, Database, Shield, Cpu, Cloud, Zap, Hammer } from "lucide-react";

export const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind",
      "Material UI",
      "Redux Toolkit",
      "Zustand",
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    technologies: [
      "Node.js",
      "Express",
      "Python",
      "Django",
      "JWT",
      "MySQL",
      "MongoDB",
      "NestJs",
      "ExpressJs",
    ],
  },
  {
    title: "AI and Automations",
    icon: Cpu,
    technologies: [
      "Claude Code",
      "Gemini",
      "OpenAI",
      "AI Agents",
      "PlayWright MCP",
      "No/Low code Platforms",
      "Lovable",
      "Cypress",
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    technologies: ["Docker", "AWS", "GitHub Actions", "Vercel"],
  },
  {
    title: "Cybersecurity",
    icon: Shield,
    technologies: [
      "OWASP",
      "Burp Suite",
      "Nmap",
      "Metasploit",
      "Kali Linux",
      "SSL/TLS",
    ],
  },
  {
    title: "Tools",
    icon: Hammer,
    technologies: ["Postman", "Ngrok", "Firebase", "GIT"],
  },
];

// Projects
export const projects = [
  {
    title: "AI-Powered Code Review Assistant",
    description:
      "An intelligent code review tool that uses machine learning to identify potential bugs, security vulnerabilities, and suggest improvements. Built with Python, TensorFlow, and integrated with GitHub API.",
    image: "/ai-code-review-dashboard-interface.jpg",
    technologies: [
      "Python",
      "TensorFlow",
      "FastAPI",
      "React",
      "GitHub API",
      "Docker",
    ],
    category: "AI/ML",
    links: {
      github: "https://github.com/username/ai-code-review",
      live: "https://ai-code-review.demo.com",
    },
    featured: true,
  },
  {
    title: "Cybersecurity Threat Detection Platform",
    description:
      "Real-time threat detection system that monitors network traffic and identifies potential security breaches using advanced pattern recognition and anomaly detection algorithms.",
    image: "/cybersecurity-threat-dashboard.png",
    technologies: [
      "Python",
      "Elasticsearch",
      "Kibana",
      "Redis",
      "WebSocket",
      "React",
    ],
    category: "Cybersecurity",
    links: {
      github: "https://github.com/username/threat-detection",
      demo: "https://threat-detection.demo.com",
    },
    featured: true,
  },
  {
    title: "Automated DevOps Pipeline",
    description:
      "Complete CI/CD pipeline automation with infrastructure as code, automated testing, security scanning, and deployment orchestration across multiple cloud providers.",
    image: "/devops-pipeline-dashboard-with-deployment-stages.jpg",
    technologies: [
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "AWS",
      "Docker",
      "Ansible",
    ],
    category: "DevOps",
    links: {
      github: "https://github.com/username/devops-pipeline",
    },
    featured: true,
  },
  {
    title: "Smart Home Automation Hub",
    description:
      "IoT-based home automation system with voice control, mobile app, and AI-driven energy optimization. Integrates with multiple smart device protocols.",
    image: "/smart-home-automation-control-panel.jpg",
    technologies: [
      "Node.js",
      "React Native",
      "MQTT",
      "TensorFlow",
      "AWS IoT",
      "MongoDB",
    ],
    category: "Automation",
    links: {
      github: "https://github.com/username/smart-home",
      live: "https://smart-home.demo.com",
    },
  },
  {
    title: "E-commerce Analytics Platform",
    description:
      "Comprehensive analytics dashboard for e-commerce businesses with real-time sales tracking, customer behavior analysis, and predictive insights.",
    image: "/e-commerce-analytics-dashboard-with-charts.jpg",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "Python",
      "Chart.js",
      "Stripe API",
      "Vercel",
    ],
    category: "Web Development",
    links: {
      github: "https://github.com/username/ecommerce-analytics",
      live: "https://ecommerce-analytics.demo.com",
    },
  },
  {
    title: "Blockchain Voting System",
    description:
      "Secure, transparent voting system built on blockchain technology with cryptographic verification and immutable audit trails.",
    image: "/blockchain-voting-interface-with-security-features.jpg",
    technologies: [
      "Solidity",
      "Web3.js",
      "React",
      "Ethereum",
      "IPFS",
      "MetaMask",
    ],
    category: "Blockchain",
    links: {
      github: "https://github.com/username/blockchain-voting",
      demo: "https://blockchain-voting.demo.com",
    },
  },
];

export const categories = [
  "All",
  "AI/ML",
  "Cybersecurity",
  "DevOps",
  "Automation",
  "Web Development",
  "Blockchain",
];

export const experiences = [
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

export const education = [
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
