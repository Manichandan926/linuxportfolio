/**
 * MANI CHANDAN // PORTFOLIO DATA CONFIGURATION
 * 
 * Instructions for Future Maintenance:
 * To add new projects, skills, education, or certifications, simply add a new object 
 * to the respective arrays below. The application will automatically render them 
 * using the absolute design system tokens.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Mani Chandan Satya Venkata Sai Namana",
    shortName: "Mani Chandan",
    title: "Computer Science Undergraduate & Full-Stack Developer",
    location: "Visakhapatnam, India",
    email: "2300039055cseh2@gmail.com",
    phone: "+91-81066-37206",
    cgpa: "8.89",
    tagline: "B.TECH CSE (HONORS) @ KL UNIVERSITY // CGPA: 8.89",
    links: {
      portfolio: "https://manichandan-namana.vercel.app",
      linkedin: "https://linkedin.com/in/mani-chandan",
      github: "https://github.com/Manichandan926"
    },
    summary: "Computer Science undergraduate (CGPA: 8.89) with expertise in developing secure, scalable full-stack applications and RESTful APIs using Java, Spring Boot, and MySQL. Skilled in Agile development, MVC architecture, and performance optimization. Possess strong knowledge of computer hardware, system architecture, and low-level troubleshooting, enabling efficient hardware–software integration. AWS Certified with hands-on Docker experience. Solid foundation in Data Structures, Algorithms, SDLC, and system design."
  },

  skills: [
    {
      category: "Languages",
      items: ["Java", "Python", "C++", "C"]
    },
    {
      category: "Backend & Frameworks",
      items: ["Spring Boot", "Spring Data JPA", "Spring Security", "Maven", "RESTful APIs", "MVC Architecture"]
    },
    {
      category: "Databases",
      items: ["MySQL", "PostgreSQL", "MongoDB", "RDBMS"]
    },
    {
      category: "Machine Learning & AI",
      items: ["Pandas", "Scikit-learn", "Matplotlib", "LLM APIs (Groq)", "Prompt Engineering"]
    },
    {
      category: "Tools & Cloud Platforms",
      items: ["Git", "GitHub", "Docker", "AWS", "Netlify", "Vercel", "Jenkins", "VS Code", "Postman", "Linux"]
    }
  ],

  projects: [
    {
      title: "Real Estate Management System",
      techStack: ["Java", "Spring Boot", "MySQL", "React.js", "Docker", "Git"],
      description: "A secure, scalable full-stack application supporting property listings, agent management, and transaction tracking with Role-Based Access Control (RBAC).",
      bullets: [
        "Built using Spring Boot MVC with robust Spring Security authentication, authorization, SQL injection hardening, and XSS prevention.",
        "Engineered RESTful APIs following clean Repository, Service Layer, and DTO design patterns, consumed by a modern React.js frontend.",
        "Containerized with Docker for consistent deployment environments and implemented structured Git branching for agile SDLC workflow."
      ],
      link: "https://github.com/Manichandan926",
      featured: true
    },
    {
      title: "AI Development Productivity Tool",
      techStack: ["Python", "LLM API (Groq)", "Scikit-learn", "REST", "JSON"],
      description: "A GenAI-integrated CLI tool leveraging advanced LLM APIs for automated code review, bug explanation, and boilerplate generation.",
      bullets: [
        "Designed a modular Python backend with clean API integration, advanced prompt engineering, and structured JSON output parsing layers.",
        "Utilized Scikit-learn to classify code snippets and intelligently route them to targeted prompt templates for highly accurate responses.",
        "Applied structured output techniques to convert complex LLM responses into actionable, developer-friendly suggestions."
      ],
      link: "https://github.com/Manichandan926",
      featured: true
    }
  ],

  education: [
    {
      institution: "KL University",
      degree: "B.Tech in Computer Science (Honors Program)",
      duration: "July 2024 – May 2027",
      gpa: "8.89 / 10.0",
      coursework: "Data Structures and Algorithms, Operating Systems, Database Management Systems, Artificial Intelligence, Machine Learning",
      description: "Pursuing an advanced Honors curriculum with specialized focus on scalable software architectures, artificial intelligence, and systems engineering."
    },
    {
      institution: "Sai Ganapathi Engineering College",
      degree: "Diploma in Computer Engineering",
      duration: "Oct 2021 – May 2024",
      gpa: "8.57 / 10.0",
      coursework: "Data Structures and Algorithms, Operating Systems, Database Management Systems",
      description: "Completed a 3-year diploma program building strong fundamentals in computer systems and programming. Actively participated in technical workshops and college-level projects, collaborating with peers and applying concepts to practical problems."
    }
  ],

  certifications: [
    {
      title: "AWS Certified Cloud Practitioner (CLF-C02)",
      issuer: "Amazon Web Services (AWS)",
      date: "Jun 2025",
      description: "Verified knowledge of AWS core services, billing, infrastructure, and security best practices. Demonstrated foundational cloud architecture competencies."
    }
  ]
};
