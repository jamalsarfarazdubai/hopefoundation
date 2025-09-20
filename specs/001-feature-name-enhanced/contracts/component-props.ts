// Component Props Interfaces for Enhanced Charity Platform
// Generated: 2025-01-27
// Phase: 1 - Design & Contracts

export interface HeroSectionProps {
  content: HeroContent;
  onDonateClick: () => void;
  onLearnMoreClick: () => void;
  className?: string;
}

export interface HeaderProps {
  navigationItems: NavigationItem[];
  contactInfo: ContactInfo;
  onDonateClick: () => void;
  className?: string;
}

export interface FooterProps {
  contactInfo: ContactInfo;
  socialMedia: ContactInfo['socialMedia'];
  quickLinks: NavigationItem[];
  programs: Program[];
  onNewsletterSubmit: (email: string) => void;
  className?: string;
}

export interface AppSidebarProps {
  navigationItems: NavigationItem[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  className?: string;
}

export interface ProgramCardProps {
  program: Program;
  onLearnMore: (programId: string) => void;
  onApply: (programId: string) => void;
  className?: string;
}

export interface ProgramCardsProps {
  programs: Program[];
  onProgramClick: (programId: string) => void;
  className?: string;
}

// Event Handler Types
export type DonationEventHandler = () => void;
export type ProgramClickEventHandler = (programId: string) => void;
export type NavigationClickEventHandler = (url: string) => void;
export type NewsletterSubmitEventHandler = (email: string) => void;

// State Management Types
export interface AppState {
  programs: Program[];
  contactInfo: ContactInfo;
  heroContent: HeroContent;
  navigationItems: NavigationItem[];
  isLoading: boolean;
  error: string | null;
}

export interface AppActions {
  loadPrograms: () => Promise<void>;
  loadContactInfo: () => Promise<void>;
  loadHeroContent: () => Promise<void>;
  loadNavigationItems: () => Promise<void>;
  setError: (error: string | null) => void;
  clearError: () => void;
}

// Accessibility Props
export interface AccessibilityProps {
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-hidden'?: boolean;
  role?: string;
  tabIndex?: number;
}

// Responsive Design Props
export interface ResponsiveProps {
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl';
  hideOnMobile?: boolean;
  hideOnDesktop?: boolean;
}

// Performance Props
export interface PerformanceProps {
  lazy?: boolean;
  priority?: boolean;
  preload?: boolean;
}

// Theme Props
export interface ThemeProps {
  variant?: 'default' | 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
