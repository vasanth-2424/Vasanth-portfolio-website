import { PortfolioData } from "../types";

export const initialPortfolioData: PortfolioData = {
  profile: {
    name: "VASANTH A",
    role: "Artificial Intelligence & Data Science Student",
    subRole: "Full Stack Developer",
    shortBio: "Building modern web applications and AI solutions.",
    bio: "I am Vasanth A, a B.Tech Artificial Intelligence and Data Science student at KPR Institute of Engineering and Technology with a strong passion for Full Stack Development, Artificial Intelligence, and modern web technologies. I enjoy building clean, responsive, and user-friendly applications while continuously learning new technologies. My goal is to become a skilled Full Stack Developer and AI Engineer by creating real-world solutions that combine creativity, performance, and innovation.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    resumeUrl: "https://drive.google.com/file/d/1nMwDfyJLXCV35Le_57KYd9vfv3n1ETOb/view?usp=sharing",
    email: "vasanthx24@gmail.com",
    phone: "+91 9865124586",
    location: "Tirupur / Coimbatore, India",
    socials: {
      github: "https://github.com/vasanth-2424",
      linkedin: "https://www.linkedin.com/in/vasanth-a-052b6a412/",
      instagram: "https://www.instagram.com/__vasanthhh__/",
      twitter: "https://twitter.com/example",
      leetcode: "https://leetcode.com",
      kaggle: "https://kaggle.com"
    },
    stats: {
      projectsCompleted: 5,
      yearsLearning: 3,
      certificatesCount: 6,
    }
  },
  projects: [
    {
      id: "proj-1",
      title: "Ai Face Detector",
      description: "AI Face Detector is a computer vision project that detects human faces from images or camera input.",
      longDescription: "Built with Python and modern large language models, this AI Chatbot provides instant contextual responses, summarizes complex documents, and integrates smoothly into enterprise customer support pipelines with sub-second response times.",
      image: "/projects/ai-face-detector.png",
      gallery: [
        "/projects/ai-face-detector.png"
      ],
      category: ["All", "AI", "Python", "React", "Node", "Frontend", "Backend"],
      technologies: ["Python", "OpenAI API", "React", "Node.js", "Tailwind CSS"],
      githubUrl: "https://github.com/vasanth-2424/AI-Door-Lock-Agent",
      liveUrl: "https://github.com/vasanth-2424/AI-Door-Lock-Agent",
      featured: false,
      features: [
        "Real-time natural language processing and intent recognition",
        "Contextual memory retaining multi-turn chat history",
        "Clean glassmorphism UI with responsive message bubbles"
      ],
      challenges: [
        "Optimizing WebSocket streaming latency for instantaneous text rendering."
      ],
      architecture: "React Frontend -> Node.js API Gateway -> Python LLM Microservice -> Vector Database",
      createdAt: "2025-05-15"
    },
    {
      id: "proj-2",
      title: "Portfolio Website",
      description: "A modern personal portfolio website showcasing my skills, projects, achievements, education, and professional profile.",
      longDescription: "Designed for high conversion and seamless user experience, this platform supports dynamic product filtering, real-time stock management, secure Stripe payment processing, and an intuitive seller administration panel.",
      image: "/projects/portfolio-website.png",
      gallery: [
        "/projects/portfolio-website.png"
      ],
      category: ["All", "Frontend", "Backend", "React", "Node", "MongoDB"],
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      githubUrl: "https://github.com/vasanth-2424/vasanth-portfolio",
      liveUrl: "https://github.com/vasanth-2424/vasanth-portfolio",
      featured: false,
      features: [
        "Interactive product catalog with category filters and search",
        "Persistent shopping cart with instant checkout calculations",
        "Comprehensive seller admin dashboard for inventory tracking"
      ],
      challenges: [
        "Handling concurrent inventory reservation during flash sales."
      ],
      architecture: "React Client -> Express REST API -> MongoDB Atlas -> Redis Cache",
      createdAt: "2025-03-20"
    },
    {
      id: "proj-3",
      title: "Student Record Management System",
      description: "An administrative web application to streamline student enrollments, track attendance, manage grades, and generate academic reports.",
      longDescription: "A robust Java Spring Boot and MySQL backend integrated with a responsive React frontend that allows educational institutions to manage student lifecycle data, automate attendance logs, and generate detailed PDF transcripts.",
      image: "/projects/student-record-management.png",
      gallery: [
        "/projects/student-record-management.png"
      ],
      category: ["All", "Java", "Backend", "Frontend", "React"],
      technologies: ["Java", "Spring Boot", "MySQL", "React", "Bootstrap"],
      githubUrl: "https://github.com/vasanth-2424/Student-Record-Management-System",
      liveUrl: "https://github.com/vasanth-2424/Student-Record-Management-System",
      featured: false,
      features: [
        "Role-based access control for Administrators, Teachers, and Students",
        "Automated attendance computation and grade book generation",
        "Exportable academic performance summaries and transcripts"
      ],
      challenges: [
        "Designing complex relational database schemas for multi-department academic structures."
      ],
      architecture: "React Frontend -> Java Spring Boot REST API -> MySQL Relational Database",
      createdAt: "2025-01-10"
    },
    {
      id: "proj-4",
      title: "Email spam detection",
      description: "A rule-based email spam detection system that analyzes email content and identifies potential spam using predefined keywords and filtering rules",
      longDescription: "Crafted with React and Tailwind CSS, this portfolio website showcases engineering qualifications, technical skill sets, and interactive project cards with full CRUD capabilities inside a secure, beginner-friendly Admin OS.",
      image: "/projects/email-spam-detection.png",
      gallery: [
        "/projects/email-spam-detection.png"
      ],
      category: ["All", "Frontend", "React"],
      technologies: ["React", "Tailwind CSS", "TypeScript", "Vite", "Lucide Icons"],
      githubUrl: "https://github.com/vasanth-2424/Email-spam-detection-system-",
      liveUrl: "https://github.com/vasanth-2424/Email-spam-detection-system-",
      featured: false,
      features: [
        "Clean white background with subtle grid pattern and electric indigo accent",
        "Interactive Showcase dashboard with tabbed Project, Skill, and Certificate views",
        "Integrated Admin panel supporting real-time local storage state management"
      ],
      challenges: [
        "Achieving smooth 60fps animations across mobile and desktop breakpoints."
      ],
      architecture: "React Single Page Application -> Local Storage Store -> Lucide Icons",
      createdAt: "2024-11-05"
    },
    {
      id: "proj-5",
      title: "Placement data analysis",
      description: "A data analysis project that explores student placement data to identify trends, insights, and factors influencing placement outcomes.",
      longDescription: "Empowering users to take control of their financial wellness, this expense tracking application features visual breakdowns of monthly spending, customizable budget alert thresholds, and CSV data export capabilities.",
      image: "/projects/placement-data-analysis.png",
      gallery: [
        "/projects/placement-data-analysis.png"
      ],
      category: ["All", "Frontend", "Backend", "React", "Node", "MongoDB"],
      technologies: ["JavaScript", "React", "Chart.js", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/vasanth-2424/Placement-Data-Analysis",
      liveUrl: "https://github.com/vasanth-2424/Placement-Data-Analysis",
      featured: false,
      features: [
        "Interactive pie and bar charts illustrating expenditure distribution",
        "Custom category tagging and recurring bill reminders",
        "Instant CSV financial report export"
      ],
      challenges: [
        "Building responsive data visualizations that adapt seamlessly to mobile screens."
      ],
      architecture: "React + Chart.js -> Express API -> MongoDB",
      createdAt: "2024-08-14"
    }
  ],
  skills: [
    // Programming Languages
    { id: "s-1", name: "Java", category: "Programming Languages", level: 85, levelText: "Advanced", years: 2, iconName: "Cpu" },
    { id: "s-2", name: "Python", category: "Programming Languages", level: 95, levelText: "Expert", years: 3, iconName: "Terminal" },
    { id: "s-3", name: "JavaScript", category: "Programming Languages", level: 92, levelText: "Expert", years: 3, iconName: "FileCode" },
    
    // Frontend
    { id: "s-4", name: "HTML", category: "Frontend", level: 95, levelText: "Expert", years: 3, iconName: "Globe" },
    { id: "s-5", name: "CSS", category: "Frontend", level: 90, levelText: "Expert", years: 3, iconName: "Palette" },
    { id: "s-6", name: "React", category: "Frontend", level: 95, levelText: "Expert", years: 3, iconName: "Atom" },
    { id: "s-7", name: "Bootstrap", category: "Frontend", level: 85, levelText: "Advanced", years: 2, iconName: "Layout" },
    { id: "s-8", name: "Tailwind CSS", category: "Frontend", level: 95, levelText: "Expert", years: 3, iconName: "Sparkles" },
    
    // Backend
    { id: "s-9", name: "Node.js", category: "Backend", level: 90, levelText: "Expert", years: 3, iconName: "Server" },
    { id: "s-10", name: "Express.js", category: "Backend", level: 88, levelText: "Advanced", years: 2, iconName: "Zap" },
    
    // AI & Machine Learning
    { id: "s-16", name: "OpenCV", category: "AI & Machine Learning", level: 82, levelText: "Advanced", years: 1, iconName: "Eye" },
    
    // Database
    { id: "s-17", name: "MySQL", category: "Database", level: 88, levelText: "Advanced", years: 2, iconName: "Database" },
    { id: "s-18", name: "MongoDB", category: "Database", level: 90, levelText: "Expert", years: 2, iconName: "HardDrive" },
    { id: "s-19", name: "PostgreSQL", category: "Database", level: 85, levelText: "Advanced", years: 2, iconName: "Database" },
    { id: "s-20", name: "Supabase", category: "Database", level: 90, levelText: "Expert", years: 2, iconName: "Cloud" },
    
    // Developer Tools
    { id: "s-21", name: "VS Code", category: "Developer Tools", level: 98, levelText: "Expert", years: 3, iconName: "Code" },
    { id: "s-22", name: "Git", category: "Developer Tools", level: 92, levelText: "Expert", years: 3, iconName: "GitBranch" },
    { id: "s-23", name: "GitHub", category: "Developer Tools", level: 95, levelText: "Expert", years: 3, iconName: "Github" },
    { id: "s-24", name: "Vercel", category: "Developer Tools", level: 90, levelText: "Expert", years: 2, iconName: "Cloud" },
    { id: "s-25", name: "Figma", category: "Developer Tools", level: 85, levelText: "Advanced", years: 2, iconName: "Figma" }
  ],
  certificates: [
    {
      id: "cert-1",
      title: "Data Analytics With Python",
      organization: "NPTEL (IIT Madras)",
      issueDate: "2024-11-10",
      category: "NPTEL",
      image: "/certificates/Nptl.jpg",
      pdfUrl: "/certificates/Nptl.jpg",
      verifyUrl: "https://nptel.ac.in",
      credentialId: "NPTEL24CS55-GOLD"
    },
    {
      id: "cert-2",
      title: "Gemini",
      organization: "Google",
      issueDate: "2024-08-15",
      category: "Programming",
      image: "/certificates/gemini.png",
      pdfUrl: "/certificates/gemini.png",
      verifyUrl: "https://grow.google",
      credentialId: "GGL-PYTHON-2024"
    },
    {
      id: "cert-3",
      title: "MongoDB",
      organization: "MongoDB Student",
      issueDate: "2024-09-01",
      category: "Internship",
      image: "/certificates/mongo-db.png",
      pdfUrl: "/certificates/mongo-db.png",
      verifyUrl: "https://learn.mongodb.com",
      credentialId: "INT-TVL-2024-VAS"
    },
    {
      id: "cert-4",
      title: "Fullstack Internship",
      organization: "Onedot communication",
      issueDate: "2024-04-20",
      category: "Programming",
      image: "/certificates/intern.png",
      pdfUrl: "/certificates/intern.png",
      verifyUrl: "https://onedotcommunication.com",
      credentialId: "META-FS-8821"
    },
    {
      id: "cert-5",
      title: "Technical Quiz",
      organization: "Hindustan institue of engineering and technology",
      issueDate: "2024-11-28",
      category: "Others",
      image: "/certificates/hind-quiz.jpg",
      pdfUrl: "/certificates/hind-quiz.jpg",
      verifyUrl: "https://hindustan.edu",
      credentialId: "SIH-2024-WINNER"
    },
    {
      id: "cert-6",
      title: "Paper Presentation",
      organization: "Kit institue of engineering and technology",
      issueDate: "2024-02-14",
      category: "NPTEL",
      image: "/certificates/kit-pap.jpg",
      pdfUrl: "/certificates/kit-pap.jpg",
      verifyUrl: "https://kpriet.ac.in",
      credentialId: "NPTEL-CLOUD-2024"
    },
    {
      id: "cert-7",
      title: "Technical Quiz",
      organization: "Kit institue of engineering and technology",
      issueDate: "2024-02-14",
      category: "NPTEL",
      image: "/certificates/kit-quiz.jpg",
      pdfUrl: "/certificates/kit-quiz.jpg",
      verifyUrl: "https://kpriet.ac.in",
      credentialId: "NPTEL-CLOUD-2024"
    }
  ],
  experience: [
    {
      id: "exp-3",
      role: "Full Stack Developer Intern",
      organization: "One Dot Communication",
      location: "Coimbatore, India",
      duration: "December 2025 – January 2026",
      type: "Internship",
      skills: []
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology (B.Tech) in Artificial Intelligence & Data Science",
      institution: "KPR Institute of Engineering and Technology",
      duration: "2024 – 2028",
      grade: "CGPA: 7.5 / 10.0",
      cgpa: 7.5,
      type: "College",
      collegeName: "KPR Institute of Engineering and Technology",
      location: "Coimbatore, Tamil Nadu, India",
      description: "Core coursework focused on Deep Learning, Design & Analysis of Algorithms, Data Structures, Cloud Computing Architecture, Natural Language Processing, and Distributed Database Systems.",
      achievements: [
        "Active member of the AI & Robotics Club",
        "Participant in inter-college hackathons"
      ]
    },
    {
      id: "edu-2",
      degree: "Higher Secondary Certificate (HSC - 12th Grade)",
      institution: "Kids Club Matriculation Higher Secondary School",
      duration: "2023-24",
      grade: "Score: 88.5%",
      score: 88.5,
      type: "HSC",
      schoolName: "Kids Club Matriculation Higher Secondary School",
      qualification: "Higher Secondary Certificate (HSC - 12th Grade)",
      year: "2023-24",
      location: "Tirupur, Tamil Nadu, India",
      description: "Specialized in Computer Science, Advanced Mathematics, and Physics.",
      achievements: [
        "Secured 88.5% in HSC Board Examinations"
      ]
    },
    {
      id: "edu-3",
      degree: "Secondary School Leaving Certificate (SSLC - 10th Grade)",
      institution: "Kids Club Matriculation Higher Secondary School",
      duration: "2021 – 2022",
      grade: "Score: 85%",
      score: 85,
      type: "SSLC",
      schoolName: "Kids Club Matriculation Higher Secondary School",
      qualification: "Secondary School Leaving Certificate (SSLC - 10th Grade)",
      year: "2021 – 2022",
      location: "Tirupur, Tamil Nadu, India",
      description: "Completed general secondary education with distinction.",
      achievements: [
        "Secured 85% in SSLC Board Examinations"
      ]
    }
  ],
  messages: [
    {
      id: "msg-1",
      name: "Alex Rivera",
      email: "example@example.com",
      subject: "Project Collaboration Inquiry",
      message: "Hi Vasanth, came across your portfolio and loved your work on the AI Chatbot and E-Commerce website. Would love to discuss a consulting opportunity.",
      date: "2026-07-25"
    }
  ],
  settings: {
    themeAccent: "#5850E5",
    enableGlow: true,
    enableSound: true,
    darkMode: true
  }
};
