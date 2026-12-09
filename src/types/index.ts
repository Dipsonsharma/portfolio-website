export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  github?: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
};

export type SiteConfig = {
  name: string;
  title: string;
  tagline: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  resumeFileName: string;
};
