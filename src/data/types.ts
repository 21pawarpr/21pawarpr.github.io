export interface Role {
  title: string;
  period: string;
  bullets?: string[];
}

export interface TimelineGroup {
  org: string;
  period?: string;
  location?: string;
  roles: Role[];
}

export interface EducationItem {
  school: string;
  degree?: string;
  period: string;
  details?: string[];
}

export interface AwardItem {
  title: string;
  period?: string;
  text?: string;
}

export interface SkillItem {
  name: string;
  percent: number;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  sourceUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  description: string;
  tags: string[];
}

export interface Testimonial {
  name: string;
  org: string;
  avatar: string;
  date: string;
  text: string;
}

export interface ClientOrg {
  name: string;
  logo: string;
  url: string;
}
