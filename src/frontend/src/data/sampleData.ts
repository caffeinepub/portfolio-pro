import type {
  FileItem,
  PortfolioDataBundle,
  PortfolioInfo,
  Project,
  Skill,
  SocialLink,
  Video,
} from "../backend.d";

// Sample data used as fallback when backend returns empty arrays

export const samplePortfolioInfo: PortfolioInfo = {
  name: "Cyberz 777",
  tagline: "Full-Stack Developer & Creative Technologist",
  bio: "I build beautiful, fast, and scalable web applications. Passionate about clean code, stunning UIs, and impactful digital experiences. With 5+ years of experience across the stack, I turn complex problems into elegant solutions.",
  profileImage: undefined,
  resume: undefined,
};

export const sampleProjects: Project[] = [
  {
    id: BigInt(1),
    title: "E-Commerce Platform",
    description:
      "A full-featured React + Node.js online store with real-time inventory, Stripe payments, and an admin dashboard. Handles 10k+ daily transactions.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    githubUrl: "#",
    liveUrl: "#",
    displayOrder: BigInt(1),
    image: undefined,
  },
  {
    id: BigInt(2),
    title: "AI Analytics Dashboard",
    description:
      "Real-time analytics dashboard powered by Python & FastAPI. Visualizes ML model outputs with live chart updates, anomaly detection, and intelligent forecasting.",
    tags: ["Python", "FastAPI", "React", "TensorFlow"],
    githubUrl: "#",
    liveUrl: "#",
    displayOrder: BigInt(2),
    image: undefined,
  },
  {
    id: BigInt(3),
    title: "Mobile Banking App",
    description:
      "Secure fintech mobile app with biometric authentication, instant transfers, expense tracking, and real-time notifications. Serving 50k+ active users.",
    tags: ["React Native", "TypeScript", "AWS", "Plaid"],
    githubUrl: "#",
    liveUrl: "#",
    displayOrder: BigInt(3),
    image: undefined,
  },
];

export const sampleVideos: Video[] = [
  {
    id: BigInt(1),
    title: "React Hooks Deep Dive",
    description:
      "Master useState, useEffect, useCallback, useMemo, and custom hooks. Learn best practices and performance optimization patterns used in production apps.",
    category: "Tutorial",
    videoUrl: "https://www.youtube.com/watch?v=dpw9EHDh2bM",
    thumbnail: undefined,
  },
  {
    id: BigInt(2),
    title: "Building REST APIs with Node.js",
    description:
      "Complete guide to building scalable REST APIs with Express, authentication, rate limiting, error handling, and deployment on AWS.",
    category: "Course",
    videoUrl: "https://www.youtube.com/watch?v=pKd0Rpw7O48",
    thumbnail: undefined,
  },
  {
    id: BigInt(3),
    title: "CSS Animation Masterclass",
    description:
      "From keyframes to Framer Motion — learn modern animation techniques that make interfaces feel alive without sacrificing performance.",
    category: "Tutorial",
    videoUrl: "https://www.youtube.com/watch?v=YszONjKpgg4",
    thumbnail: undefined,
  },
];

export const sampleSkills: Skill[] = [
  { id: BigInt(1), name: "React", level: BigInt(95), category: "frontend" },
  {
    id: BigInt(2),
    name: "TypeScript",
    level: BigInt(90),
    category: "frontend",
  },
  {
    id: BigInt(3),
    name: "Tailwind CSS",
    level: BigInt(92),
    category: "frontend",
  },
  { id: BigInt(4), name: "Node.js", level: BigInt(85), category: "backend" },
  { id: BigInt(5), name: "Python", level: BigInt(80), category: "backend" },
  { id: BigInt(6), name: "PostgreSQL", level: BigInt(75), category: "backend" },
  { id: BigInt(7), name: "AWS", level: BigInt(70), category: "other" },
  { id: BigInt(8), name: "Docker", level: BigInt(78), category: "other" },
];

export const sampleSocialLinks: SocialLink[] = [
  {
    id: BigInt(1),
    platform: "GitHub",
    url: "https://github.com",
    iconName: "github",
  },
  {
    id: BigInt(2),
    platform: "LinkedIn",
    url: "https://linkedin.com",
    iconName: "linkedin",
  },
  {
    id: BigInt(3),
    platform: "Twitter",
    url: "https://twitter.com",
    iconName: "twitter",
  },
  {
    id: BigInt(4),
    platform: "YouTube",
    url: "https://youtube.com",
    iconName: "youtube",
  },
];

export const sampleFiles: FileItem[] = [
  {
    id: BigInt(1),
    name: "Resume 2026",
    description:
      "Full-stack developer resume with work experience, education, and skills. PDF format, ATS-optimized.",
    fileType: "PDF",
    fileSize: "245 KB",
    file: undefined as unknown as import("../backend.d").ExternalBlob,
  },
  {
    id: BigInt(2),
    name: "Portfolio Deck",
    description:
      "Visual portfolio presentation with case studies, design process, and project outcomes. Great for interviews.",
    fileType: "PDF",
    fileSize: "1.2 MB",
    file: undefined as unknown as import("../backend.d").ExternalBlob,
  },
];

export const sampleData: PortfolioDataBundle = {
  portfolioInfo: samplePortfolioInfo,
  projects: sampleProjects,
  videos: sampleVideos,
  skills: sampleSkills,
  socialLinks: sampleSocialLinks,
  files: sampleFiles,
};

// Merge backend data with sample data (use backend data if available, else sample)
export function mergeWithSample(
  data: PortfolioDataBundle,
): PortfolioDataBundle {
  return {
    portfolioInfo: data.portfolioInfo ?? samplePortfolioInfo,
    projects: data.projects.length > 0 ? data.projects : sampleProjects,
    videos: data.videos.length > 0 ? data.videos : sampleVideos,
    skills: data.skills.length > 0 ? data.skills : sampleSkills,
    socialLinks:
      data.socialLinks.length > 0 ? data.socialLinks : sampleSocialLinks,
    files: data.files.length > 0 ? data.files : sampleFiles,
  };
}
