export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-stack' | 'Creative UI' | 'Developer Tool' | 'Performance';
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
  codeSnippet: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'core' | 'frameworks' | 'styling' | 'tools' | 'concepts';
  iconName: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  points: string[];
  technologies: string[];
  featured: boolean;
}

export interface VisitorMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  timestamp: string;
  isCustom?: boolean;
}

export interface PlaygroundPreset {
  id: string;
  name: string;
  description: string;
  controls: {
    name: string;
    key: string;
    min: number;
    max: number;
    step: number;
    value: number;
    unit?: string;
  }[];
}
