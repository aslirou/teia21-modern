// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Newsletter Types
export interface NewsletterData {
  email: string;
}

// Donation Types
export interface DonationData {
  amount: number;
  frequency: 'one-time' | 'monthly';
  donor: {
    name: string;
    email: string;
    phone?: string;
    cpf?: string;
  };
  paymentMethod: 'pix' | 'credit-card' | 'boleto';
}

export interface DonationStats {
  totalDonations: number;
  totalDonors: number;
  monthlyGoal: number;
  monthlyProgress: number;
}

// Program Types
export interface Program {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  image: string;
  schedule: string;
  vacancies: number;
  enrolled: number;
  category: 'education' | 'professional' | 'social' | 'art';
  isActive: boolean;
  createdAt: string;
}

export interface ProgramRegistration {
  programId: string;
  participant: {
    name: string;
    email: string;
    phone?: string;
    birthDate?: string;
    guardian?: {
      name: string;
      phone: string;
      relationship: string;
    };
  };
  observations?: string;
}

// Team Member Types
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    instagram?: string;
    email: string;
  };
}

// Partner Types
export interface Partner {
  id: string;
  name: string;
  logo: string;
  website?: string;
  type: 'sponsor' | 'supporter' | 'institutional';
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image?: string;
  registrationLink?: string;
  isOnline: boolean;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  image?: string;
}

// Blog/News Types
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
