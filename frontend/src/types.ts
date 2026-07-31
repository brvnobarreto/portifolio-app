export interface Profile {
  id: number;
  name: string;
  headline: string;
  bio: string;
  location: string | null;
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  avatarUrl: string | null;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  imageUrl: string | null;
  featured: boolean;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
}
