
export enum Page {
  Home = 'home',
  About = 'about',
  Academics = 'academics',
  Admissions = 'admissions',
  Events = 'events',
  Contact = 'contact',
  LearningTools = 'learning-tools'
}

export enum DrawingTool {
  Pencil = 'pencil',
  Eraser = 'eraser'
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  image: string;
  category: 'upcoming' | 'past';
  description: string;
}

export interface NavItem {
  label: string;
  page: Page;
}