export interface Project {
  title: string;
  description: string;
  link: string;
  icon: string;
  tags: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar?: string;
}
