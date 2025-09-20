# Kindr Nexus Constitution
<!-- Charity platform for community empowerment through education, disaster relief, food assistance, and life-changing programs -->

## Core Principles

### I. Component-First Architecture
<!-- React component-based development with shadcn/ui foundation -->
Every feature starts as a reusable React component; Components must be self-contained, independently testable, and documented; Clear purpose required - no organizational-only components; Use shadcn/ui as the foundation for consistent design system

### II. TypeScript-First Development
<!-- Strong typing and type safety throughout the application -->
All code must be written in TypeScript with strict type checking; Interfaces and types must be defined for all data structures; No any types allowed without explicit justification; Type definitions must be exported and reusable

### III. Accessibility-First (NON-NEGOTIABLE)
<!-- WCAG compliance and inclusive design mandatory -->
All components must meet WCAG 2.1 AA standards; Semantic HTML required; Keyboard navigation support mandatory; Screen reader compatibility verified; Color contrast ratios must meet accessibility guidelines

### IV. Performance-First
<!-- Optimized loading, rendering, and user experience -->
Core Web Vitals must meet Google standards; Lazy loading implemented for non-critical components; Image optimization mandatory; Bundle size monitoring required; React.memo and useMemo used strategically

### V. Charity Mission Alignment
<!-- All features must serve the core mission of community empowerment -->
Every feature must directly support education, disaster relief, food assistance, or community building; User experience optimized for donors, volunteers, and beneficiaries; Transparency and trust built into every interaction; Impact measurement integrated throughout

## Technology Stack Requirements

### Frontend Framework
- React 18+ with TypeScript
- Vite for build tooling and development server
- React Router for client-side routing
- TanStack Query for server state management

### UI & Styling
- shadcn/ui component library as foundation
- Tailwind CSS for styling
- Radix UI primitives for accessibility
- Lucide React for consistent iconography

### Development Tools
- ESLint for code quality
- TypeScript strict mode enabled
- Prettier for code formatting
- Hope foundation platform for collaborative development

## Development Workflow

### Code Review Process
- All PRs require review before merging
- Accessibility compliance verification mandatory
- Performance impact assessment required
- Charity mission alignment validation

### Quality Gates
- TypeScript compilation without errors
- ESLint passes with zero warnings
- Core Web Vitals meet standards
- Accessibility audit passes
- Cross-browser compatibility verified

## Governance
<!-- Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

### Compliance Requirements
- All PRs/reviews must verify constitution compliance
- Accessibility violations are blocking issues
- Performance regressions require immediate attention
- Charity mission misalignment must be addressed

### Amendment Process
- Constitution changes require team consensus
- Breaking changes need migration plan
- Documentation updates mandatory
- Version tracking required for all amendments

**Version**: 1.0.0 | **Ratified**: 2025-01-27 | **Last Amended**: 2025-01-27