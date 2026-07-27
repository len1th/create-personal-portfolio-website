export type Language = 'tr' | 'en';

export interface ExperienceItem {
  id: string;
  role: {
    tr: string;
    en: string;
  };
  company: {
    tr: string;
    en: string;
  };
  location: {
    tr: string;
    en: string;
  };
  date: {
    tr: string;
    en: string;
  };
  duration: {
    tr: string;
    en: string;
  };
  type: {
    tr: string;
    en: string;
  };
  description: {
    tr: string[];
    en: string[];
  };
  skills: string[];
  logoText: string;
  badgeColor: string;
}

export interface EducationItem {
  id: string;
  school: string;
  field: {
    tr: string;
    en: string;
  };
  period: string;
  status: {
    tr: string;
    en: string;
  };
  skills: string[];
  iconType: string;
}

export interface SkillCategory {
  id: string;
  name: {
    tr: string;
    en: string;
  };
  iconName: string;
  skills: Array<{
    name: string;
    level: number;
    experience: string;
    description: {
      tr: string;
      en: string;
    };
    category: string;
    featured?: boolean;
  }>;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: {
    tr: string;
    en: string;
  };
  description: {
    tr: string;
    en: string;
  };
  technologies: string[];
  stats: {
    label: string;
    value: string;
  }[];
  architecture: string[];
  status: 'active' | 'deployed' | 'concept';
}

export interface CloudNode {
  id: string;
  name: string;
  region: string;
  status: 'online' | 'maintenance' | 'optimal';
  ip: string;
  load: number;
  memory: number;
  os: 'Linux (Debian/Ubuntu)' | 'Windows Server 2022' | 'Docker Swarm';
  services: Array<{
    name: string;
    port: number;
    state: 'running' | 'idle';
  }>;
}

export interface TerminalCommand {
  cmd: string;
  description: {
    tr: string;
    en: string;
  };
  outputType: 'text' | 'skills' | 'status' | 'bio' | 'contact' | 'clear' | 'easteregg';
}
