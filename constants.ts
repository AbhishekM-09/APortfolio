import { Project, SkillCategory, Service, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    title: "CoreFit Elite",
    description: "Premium fitness platform tailored for elite athletes and performance tracking.",
    link: "https://abhishekm-09.github.io/corefitness1/",
    icon: "Dumbbell",
    tags: ["React", "Motion", "Tailwind"]
  },
  {
    title: "CoreFit Pro",
    description: "Advanced workout management system with personalized routine generation.",
    link: "https://abhishekm-09.github.io/corefitness2/",
    icon: "Activity",
    tags: ["TypeScript", "UI/UX", "Vite"]
  },
  {
    title: "EduNova",
    description: "Modern educational bridge connecting students with innovative learning resources.",
    link: "https://abhishekm-09.github.io/webAb/",
    icon: "GraduationCap",
    tags: ["Next.js", "Design", "CSS"]
  },
  {
    title: "LensCraft Studio",
    description: "High-end photography portfolio showcasing cinematic visual storytelling.",
    link: "https://abhishekm-09.github.io/abphotography/",
    icon: "Camera",
    tags: ["Photography", "Creative", "Portfolio"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["React js", "HTML", "CSS", "tailwind css"],
    icon: "Monitor"
  },
  {
    title: "Backend",
    skills: ["Java", "Spring boot", "JavaScript", "RestAPI"],
    icon: "Server"
  },
  {
    title: "Database",
    skills: ["MySQL", "PostgresSQL"],
    icon: "Database"
  },
  {
    title: "Tools",
    skills: ["Git", "Docker", "Figma", "Postman"],
    icon: "Wrench"
  }
];

export const SERVICES: Service[] = [
  {
    title: "Landing Pages",
    description: "High-converting, pixel-perfect landing pages that capture attention instantly.",
    icon: "Layout"
  },
  {
    title: "Portfolio Websites",
    description: "Stunning personal brands for creatives and professionals that stand out.",
    icon: "User"
  },
  {
    title: "Full Stack Apps",
    description: "Scalable, robust web applications built with the latest modern technologies.",
    icon: "Code2"
  },
  {
    title: "UI/UX Design",
    description: "Intuitive and beautiful user interfaces designed with optimal user experience in mind.",
    icon: "Palette"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "John Doe",
    role: "Startup Founder",
    content: "Abhishek transformed our vision into a high-performance reality. The attention to detail is unmatched."
  },
  {
    name: "Sarah Smith",
    role: "Marketing Director",
    content: "Breathtaking design and incredibly smooth animations. Our conversion rate increased by 40% after the launch."
  },
  {
    name: "David Chen",
    role: "Product Manager",
    content: "A professional with a true eye for modern aesthetics. Highly recommended for any premium project."
  }
];
