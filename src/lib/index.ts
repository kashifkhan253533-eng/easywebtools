export const ROUTE_PATHS = {
  HOME: '/',
  TOOLS: '/tools',
  WORD_COUNTER: '/tools/word-counter',
  PASSWORD_GENERATOR: '/tools/password-generator',
  IMAGE_CONVERTER: '/tools/image-converter',
  BMI_CALCULATOR: '/tools/bmi-calculator',
  LOAN_CALCULATOR: '/tools/loan-calculator',
  BLOG: '/blog',
  BLOG_POST: '/blog/:slug',
  ABOUT: '/about',
  CONTACT: '/contact',
  PRIVACY: '/privacy',
  TERMS: '/terms',
} as const;

export interface Tool {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  iconName: string;
  path: string;
  category: 'Text' | 'Security' | 'Image' | 'Health' | 'Finance';
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  type?: 'website' | 'article';
  ogImage?: string;
}

export const BLOG_CATEGORIES = [
  'Productivity',
  'Web Development',
  'Cybersecurity',
  'Health & Fitness',
  'Financial Planning',
  'Design Tips',
] as const;

export const TOOLS_DATA: Tool[] = [
  {
    id: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, characters, and sentences in real-time with detailed text analysis.',
    longDescription: 'A professional text analysis tool that provides word count, character count (with and without spaces), sentence count, paragraph count, and estimated reading time. Perfect for writers, students, and SEO professionals.',
    iconName: 'FileText',
    path: ROUTE_PATHS.WORD_COUNTER,
    category: 'Text',
    featured: true,
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Generate secure, random passwords with customizable length and character sets.',
    longDescription: 'Create cryptographically secure passwords to protect your online accounts. Customize length, include uppercase, lowercase, numbers, and symbols. Features a real-time strength indicator.',
    iconName: 'ShieldCheck',
    path: ROUTE_PATHS.PASSWORD_GENERATOR,
    category: 'Security',
    featured: true,
  },
  {
    id: 'image-converter',
    name: 'Image to WebP',
    description: 'Convert JPG, PNG, and other formats to high-efficiency WebP images instantly.',
    longDescription: 'Optimize your website performance by converting heavy images to the modern WebP format. Batch processing supported with adjustable quality settings for the perfect balance of size and clarity.',
    iconName: 'ImageIcon',
    path: ROUTE_PATHS.IMAGE_CONVERTER,
    category: 'Image',
    featured: true,
  },
  {
    id: 'bmi-calculator',
    name: 'BMI Calculator',
    description: 'Calculate your Body Mass Index and understand your health category based on weight.',
    longDescription: 'Track your health with our BMI calculator. Supports both Metric (kg/cm) and Imperial (lbs/in) units. Provides clear health category breakdowns and ideal weight range information.',
    iconName: 'Activity',
    path: ROUTE_PATHS.BMI_CALCULATOR,
    category: 'Health',
    featured: true,
  },
  {
    id: 'loan-calculator',
    name: 'Loan EMI Calculator',
    description: 'Calculate monthly loan repayments, total interest, and visualize your payment schedule.',
    longDescription: 'Plan your finances with precision. Enter your principal amount, interest rate, and tenure to see your Equated Monthly Installment (EMI). Includes a detailed breakdown of total interest payable.',
    iconName: 'Calculator',
    path: ROUTE_PATHS.LOAN_CALCULATOR,
    category: 'Finance',
    featured: true,
  },
];

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}
