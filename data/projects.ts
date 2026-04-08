import projectsData from './projects.json';

export type SectionType = 'intro' | 'text' | 'image' | 'video' | 'spacer';

export interface ProjectSection {
  type: SectionType;
  content?: string;
  src?: string[]; 
  videoId?: string;
  videoType?: 'vimeo' | 'local';
  layout?: 'full' | 'split' | 'grid' | 'contained';
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  role: string;
  client: string;
  year: string;
  description: string;
  category: string;
  isHighContrast?: boolean;
  sections: ProjectSection[];
  images?: string[]; 
  content?: string[]; 
}

export interface Illustration {
  id: string;
  src: string;
  title: string;
  focalPoint?: { x: number; y: number };
  isHighContrast?: boolean;
}

export const projects = projectsData.projects as Project[];
export const illustrations = projectsData.illustrations as Illustration[];

export function getProjectBySlug(slug: string) {
  return projects.find(p => p.slug === slug);
}
