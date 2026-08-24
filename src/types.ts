export type ThemeMode = 'crimson' | 'purple' | 'gold';

export interface UserProfile {
  name: string;
  fullName: string;
  title: string;
  slogan: string;
  subSlogan: string;
  bio: string;
  age: number;
  experienceYear: number;
  hobbies: string[];
  favoriteMusic: string[];
  favoriteMoviesAnime: string[];
  skills: string[];
  stats: {
    experience: string;
    projectsCount: string;
    studentsCount: string;
    satisfactionRate: string;
  };
  contact: {
    email: string;
    phone: string;
    location: string;
    github: string;
    facebook: string;
    linkedin: string;
    telegram: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  highlightTag?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Landing Page' | 'App' | 'Game' | 'Design';
  description: string;
  image: string;
  tags: string[];
  isPremium?: boolean;
  demoUrl?: string;
  metrics?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  comment: string;
  avatar: string;
  rating: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  category: 'Anime' | 'Tech' | 'Gaming';
}

export interface AnimeGuesserQuestion {
  id: number;
  emojis: string;
  answer: string;
  options: string[] | string;
  image?: string;
}
