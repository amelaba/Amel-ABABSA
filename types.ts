export interface ServiceItem {
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  result: string;
  image: string;
}