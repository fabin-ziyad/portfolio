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
    title: "Software Engineer",
    company: "Maalexi",
    location: "Delaware, USA",
    website: "https://www.maalexi.ai/aboutus",
    linkedIn: "https://www.linkedin.com/company/maalexi",
    period: "Jul 2023 - Present",
    type: "Remote - Contract",
    description:
      "Actively contributing to the organization’s growth by building scalable no-code applications, developing and testing APIs, and enhancing security posture through continuous monitoring, vulnerability management, and AI-driven automation.",
    achievements: [
      "Reduced system vulnerabilities by 85% through comprehensive security audits",
      "Strengthened organizational security through continuous monitoring, threat detection, and vulnerability management",
      "Designed, built, and deployed applications using no-code/low-code platforms (Lovable, Claude Code, Cursor, GPT), while handling bug fixes and feature enhancements",
      "Collaborated with developers to remediate vulnerabilities and improve weak areas",
      "Performed regular network and web application testing, supporting QA with automated security validation",
      "Supported Business Continuity (BCP) and Disaster Recovery (DRP) initiatives, compliance, and endpoint security enforcement",
      "Built AI agents using GPT, Gemini, Claude Code, and Playwright MCP to automate browser tasks and streamline security operations",
    ],
    technologies: [
      "Node.js",
      "Python",
      "AWS",
      "Docker",
      "Nextjs",
      "AI & Automations",
      "Security",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Shoplinky",
    location: "Dubai, AE",
    website: "https://shoplinky.com/",
    linkedIn: "https://www.linkedin.com/company/shoplinky",
    period: "Dec 2024 - May 2025",
    type: "Remote - Full-time",
    description:
      "Developed and deployed a full-stack web applications with secure authentication, cloud integrations, and optimized APIs, improving scalability and performance. Delivered responsive dashboards and dynamic features that enhanced user experience and streamlined company operations",
    achievements: [
      "Built 3+ production full-stack web apps from scratch using Next.js, Redux, Tailwind CSS, Node.js, and MongoDB",
      "Implemented JWT authentication, Firebase integration, and AWS services",
      "Developed responsive user/admin dashboards with optimized APIs and dynamic UI features",
      "Focused on performance, scalability, and continuous feature enhancements",
      "Maintained 99.9% uptime across all applications",
    ],
    technologies: [
      "Netxjs",
      "Express.js",
      "Firebase",
      "MongoDB",
      "Redis",
      "GitHub Actions",
      "AWS",
      "Thrid-party Integrations",
    ],
  },
  {
    title: "Software Development Consultant",
    company: "NullClass",
    location: "Krishnagiri, TN, India",
    period: "Sept 2024 - Dec 2024",
    type: "Remote - Full-time",
    description:
      "Provide strategic guidance to enhance development efficiency, system reliability, and code quality.",
    achievements: [
      "Advised on scalable architecture and high-performance solutions",
      "Led resolution of critical system issues with minimal downtime",
      "Improved development workflows and team collaboration",
      "Mentored developers on modern technologies and best practices",
      "Optimized database queries improving response time by 70%",
      "Established CI/CD pipeline and deployment processes",
    ],
    technologies: [
      "React",
      "Node.js",
      "Socket.io",
      "MongoDB",
      "AWS",
      "Docker",
      "Material UI",
      "Tailwind",
      "RTK",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "NullClass",
    location: "Krishnagiri, TN, India",
    website: "https://nullcalss.com",
    linkedIn: "https://www.linkedin.com/company/nullclass",
    period: "Dec 2023 - Aug 2024",
    type: "Remote - Full-time",
    description:
      "Designed and deployed a scalable mailing and payment system with AWS SES, Razorpay, and automated PDF generation, enhancing reliability and streamlining operations. Improved user experience with dynamic email template management and a responsive Next.js + MUI frontend, enabling faster communication and seamless transactions",
    achievements: [
      "Built a full-stack web app from scratch using Next.js, Redux, Tailwind CSS, Node.js, and MongoDB, improving scalability and maintainability of the company’s platform.",
      "Implemented JWT authentication, Firebase integration, and AWS services like S3 and SES, strengthening security and enabling reliable data storage and communication.",
      "Developed responsive user/admin dashboards with optimized APIs and dynamic UI features, enhancing usability and streamlining internal operations.",
      "Focused on performance, scalability, and continuous feature enhancements, resulting in faster load times, smoother user experience, and long-term system growth.",
      "Improved code quality through peer reviews and mentorship",
      "Implemented real-time features using WebSocket technology",
    ],
    technologies: [
      "React",
      "Tailwind",
      "Material UI",
      "Socket.io",
      "MongoDB",
      "NestJs",
      "AWS",
    ],
  },
  {
    title: "Software Engineer Internship",
    company: "Maalexi",
    location: "Delaware, USA",
    website: "https://www.maalexi.ai/aboutus",
    linkedIn: "https://www.linkedin.com/company/maalexi",
    period: "Nov 2022 - Jun 2023",
    type: "Remote - Part-time",
    description:
      "Gained foundational development experience by building scalable features with Next.js, Redux, and MongoDB, while ensuring reliability through Cypress testing and code quality practices. Supported cloud operations with AWS and contributed to security by performing risk assessments and vulnerability testing, adapting quickly to new tools in an agile environment.",
    achievements: [
      "Developed scalable features using Next.js, Redux, and MongoDB",
      "Performed E2E and component testing using Cypress to ensure reliability",
      "Enforced code quality and consistency with ESLint",
      "Leveraged AWS services for cloud operations",
      "Conducted risk assessments using Scrut and Network vulnerability testing",
      "Adapted quickly to emerging tools and technologies to support agile development",
    ],
    technologies: ["Node.js", "Nextjs", "AWS", "MongoDB", "ESlint", "Cypress"],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Application - Pursuing",
    school: "University of Mysore",
    location: "Distant - Online",
    period: "2024 - 2027",
    description:
      "Pursuing a Bachelor of Computer Applications (BCA) from the University of Mysore through online mode, gaining in-depth knowledge of software development. My professional experience complements my studies, allowing me to learn with ease and gain broader exposure to real-world applications.",
    coursework: [
      "Machine Learning",
      "Artificial Intelligence",
      "Statistics",
      "Distributed Systems",
      "Algorithms & Data Structures",
      "Software Engineering",
    ],
    achievements: [],
  },
  {
    degree: "Vocational Higher Secondary",
    school: "GVHSS Desamangalam",
    location: "Thrissur, Kerala, India",
    period: "2020 - 2022",
    description:
      "Completed Vocational Higher Secondary in Computer Science with a strong focus on real-world software engineering and development practices. Gained hands-on experience in Python and MySQL through extensive lab work, complemented by earning an NSQF Level 4 certification as a Junior Software Developer.",
    coursework: [
      "Python Programming",
      "Operating Systems",
      "Database Systems",
      "Web Development",
      "Software Architecture",
      "Computer Networks",
    ],
    achievements: [
      "Python Programming",
      "SQL Queries",
      "NSQF Level 4 Junior Software Developer Certification",
    ],
  },
];
