// Data Model Interfaces for Enhanced Charity Platform
// Generated: 2025-01-27
// Phase: 1 - Design & Contracts

export interface Program {
  id: string;
  title: string;
  description: string;
  category: 'education' | 'food' | 'disaster' | 'marriage';
  eligibilityCriteria: string[];
  impactMetrics: {
    livesImpacted: number;
    communitiesServed: number;
    yearsActive: number;
  };
  contactInfo: {
    phone: string;
    email: string;
    applicationUrl?: string;
  };
  status: 'active' | 'inactive' | 'coming-soon';
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactInfo {
  id: string;
  type: 'main' | 'program' | 'emergency';
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  isActive: boolean;
}

export interface HeroContent {
  id: string;
  headline: string;
  subheadline: string;
  description: string;
  primaryImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  statistics: {
    livesImpacted: number;
    communitiesServed: number;
    yearsActive: number;
    activeVolunteers: number;
  };
  callToActions: {
    primary: {
      text: string;
      url: string;
      variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    };
    secondary: {
      text: string;
      url: string;
      variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    };
  };
  isActive: boolean;
  displayOrder: number;
}

export interface NavigationItem {
  id: string;
  title: string;
  url: string;
  icon: string; // Lucide React icon name
  category: 'main' | 'programs' | 'actions';
  order: number;
  isActive: boolean;
  isExternal: boolean;
  accessibility: {
    ariaLabel: string;
    ariaDescription?: string;
    keyboardShortcut?: string;
  };
  children?: NavigationItem[]; // For nested navigation
}

// Utility Types
export type ProgramCategory = Program['category'];
export type ProgramStatus = Program['status'];
export type ContactType = ContactInfo['type'];
export type NavigationCategory = NavigationItem['category'];
export type ButtonVariant = HeroContent['callToActions']['primary']['variant'];

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface NewsletterFormData {
  email: string;
  consent: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  programInterest?: ProgramCategory;
}

// Error Types
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ApiError {
  message: string;
  code: string;
  details?: ValidationError[];
}
