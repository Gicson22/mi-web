export type ProjectCategory = 'Todos' | 'Full Stack' | 'Tiempo Real' | 'Backend & Cloud';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'youtube' | 'live' | 'repo';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  problem: string;
  technicalDecision: string;
  whyItMatters: string;
  architectureNotes: string[];
  stack: string[];
  youtubeId?: string;
  links: ProjectLink[];
  featured: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface StackGroup {
  area: string;
  items: string[];
}