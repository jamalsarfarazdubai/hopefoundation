# Data Model: Enhanced Charity Platform

**Feature**: Enhanced Charity Platform  
**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## Entity Definitions

### Program Entity
Represents charity programs with descriptions, eligibility criteria, and impact metrics.

```typescript
interface Program {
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
```

**Validation Rules**:
- `id` must be unique across all programs
- `title` must be non-empty and under 100 characters
- `description` must be non-empty and under 500 characters
- `category` must be one of the defined enum values
- `eligibilityCriteria` must be non-empty array
- `impactMetrics` must have positive numbers
- `contactInfo.phone` must be valid phone format
- `contactInfo.email` must be valid email format

### ContactInfo Entity
Contains phone numbers, email addresses, physical addresses, and social media links.

```typescript
interface ContactInfo {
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
```

**Validation Rules**:
- `phone` must be valid phone format
- `email` must be valid email format
- `address` must have all required fields
- `socialMedia` URLs must be valid format
- `hours` must have all days defined
- `isActive` must be boolean

### HeroContent Entity
Includes images, headlines, statistics, and call-to-action buttons for the main landing area.

```typescript
interface HeroContent {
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
```

**Validation Rules**:
- `headline` must be non-empty and under 100 characters
- `subheadline` must be non-empty and under 150 characters
- `description` must be non-empty and under 300 characters
- `primaryImage.src` must be valid URL
- `primaryImage.alt` must be descriptive for accessibility
- `statistics` must have positive numbers
- `callToActions` must have valid URLs
- `displayOrder` must be unique positive integer

### NavigationItem Entity
Represents menu items in sidebar with titles, icons, URLs, and accessibility attributes.

```typescript
interface NavigationItem {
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
```

**Validation Rules**:
- `title` must be non-empty and under 50 characters
- `url` must be valid URL or path
- `icon` must be valid Lucide React icon name
- `category` must be one of the defined enum values
- `order` must be unique positive integer within category
- `accessibility.ariaLabel` must be descriptive
- `children` must be valid NavigationItem array if present

## Entity Relationships

### Program ↔ ContactInfo
- **Relationship**: One-to-One (Program has one ContactInfo)
- **Foreign Key**: `Program.contactInfo` references `ContactInfo.id`
- **Business Rule**: Each program must have contact information

### HeroContent ↔ Statistics
- **Relationship**: One-to-One (HeroContent has one Statistics object)
- **Business Rule**: Statistics must be current and accurate

### NavigationItem ↔ NavigationItem (Self-Reference)
- **Relationship**: One-to-Many (Parent-Child hierarchy)
- **Foreign Key**: `NavigationItem.children` references `NavigationItem.id`
- **Business Rule**: Maximum nesting depth of 2 levels

## State Transitions

### Program Status Transitions
```
draft → active → inactive
draft → coming-soon → active
active → inactive (can be reactivated)
```

### ContactInfo Status Transitions
```
inactive → active
active → inactive (soft delete)
```

### HeroContent Status Transitions
```
draft → active
active → inactive (can be reactivated)
```

## Data Integrity Constraints

1. **Program Uniqueness**: No two programs can have the same `id` or `title`
2. **ContactInfo Validation**: All contact information must be valid and reachable
3. **NavigationItem Order**: `order` must be unique within each `category`
4. **HeroContent Uniqueness**: Only one `HeroContent` can be `isActive: true`
5. **Image Optimization**: All images must meet performance requirements (WebP format, optimized sizes)

## Performance Considerations

1. **Lazy Loading**: Non-critical images should be lazy loaded
2. **Image Optimization**: All images should be WebP format with JPEG fallback
3. **Caching**: Static content should be cached appropriately
4. **Bundle Size**: Images should be optimized to minimize bundle impact
5. **Responsive Images**: Images should have multiple sizes for different screen sizes
