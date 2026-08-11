export type ProjectCategory = "All" | "Frontend" | "Backend" | "AI" | "Java" | "Python" | "React" | "Node" | "MongoDB";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  videoUrl?: string;
  category: ProjectCategory[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  features: string[];
  challenges: string[];
  architecture: string;
  createdAt: string;
}

export type SkillCategory = "Programming Languages" | "Frontend" | "Backend" | "Database" | "AI & Machine Learning" | "AI & ML" | "Developer Tools" | "Cloud";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 0 to 100
  levelText: "Expert" | "Advanced" | "Intermediate" | "Familiar";
  years: number;
  iconName: string;
}

export type CertificateCategory = "Google" | "Coursera" | "NPTEL" | "Infosys" | "Hackathon" | "Internship" | "Programming" | "Others";

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  category: CertificateCategory;
  image: string;
  pdfUrl?: string;
  verifyUrl: string;
  credentialId?: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  type: "School" | "College" | "Internship" | "Full-time" | "Freelance" | "Research" | "SSLC" | "HSC";
  description?: string[];
  skills: string[];
  grade?: string;
  score?: number;
  cgpa?: number;
  deliverables?: string[];
  logo?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  score?: number;
  cgpa?: number;
  type?: "College" | "SSLC" | "HSC" | "School";
  description: string;
  achievements: string[];
  location: string;
  schoolName?: string;
  qualification?: string;
  year?: string;
  collegeName?: string;
}

export interface Profile {
  name: string;
  role: string;
  subRole: string;
  bio: string;
  shortBio: string;
  photoUrl: string;
  resumeUrl: string;
  email: string;
  phone: string;
  location: string;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    twitter: string;
    leetcode?: string;
    kaggle?: string;
  };
  stats: {
    projectsCompleted: number;
    yearsLearning: number;
    certificatesCount: number;
    hackathonsWon: number;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  date: string;
}

export interface Settings {
  themeAccent: string; // default #5850E5
  enableGlow: boolean;
  enableSound: boolean;
  darkMode?: boolean;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  certificates: Certificate[];
  experience: Experience[];
  education: Education[];
  messages: ContactMessage[];
  settings: Settings;
}
