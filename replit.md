# TrailTherm E-commerce Platform

## Overview

TrailTherm is a modern e-commerce platform specializing in premium thermal bottles designed for outdoor enthusiasts and everyday adventurers. The application features a React-based frontend with a Node.js/Express backend, providing a complete shopping experience with product browsing, cart management, customer reviews, and newsletter subscription functionality.

## Recent Changes (August 17, 2025)

### Cart System Rebuild - COMPLETED ✓
- **Issue**: Cart functionality was not working due to TypeScript context provider errors and import path conflicts
- **Solution**: Created new simplified cart context (`cart-simple.tsx`) with proper TypeScript types and fixed all import references
- **Status**: Cart now working perfectly - users can add items, view cart badge with quantity, and access cart sidebar
- **API Integration**: Backend cart endpoints functioning correctly with proper CRUD operations

### Shopify Theme Integration - COMPLETED ✓
- **Deliverable**: Complete Shopify theme with all required files for deployment
- **Files**: theme.liquid, templates, sections, config files, schema validation
- **Status**: User confirmed successful integration and deployment to trailtherm.com

### Current Status
- Website fully functional at https://trailtherm.com/
- Cart system operational with real-time updates
- All major e-commerce features working (products, cart, reviews, newsletter)
- **404 Errors Fixed**: Created About and Contact page templates, fixed all navigation links
- Ready for production use and further feature enhancements

## User Preferences

- **Language**: Vietnamese for main communication, English for technical terms
- **Communication Style**: Simple, everyday language with clear progress updates
- **Deployment Preference**: Shopify integration with GitHub workflow for professional deployment
- **Design Focus**: Adventure-themed branding with forest green and orange color scheme

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens for brand colors (forest, deep-blue, adventure-orange)
- **State Management**: TanStack React Query for server state, Context API for cart management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript for type-safe API development
- **Storage Pattern**: Interface-based storage abstraction (IStorage) with in-memory implementation for development
- **API Design**: RESTful endpoints for products, cart, reviews, and newsletter subscriptions
- **Schema Validation**: Zod for runtime type checking and input validation
- **Development Server**: Integrated Vite middleware for seamless full-stack development

### Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM with schema-first approach
- **ORM**: Drizzle ORM for type-safe database interactions and migrations
- **Connection**: Neon Database serverless driver for cloud database connectivity
- **Schema Management**: Centralized schema definitions in shared directory with automatic TypeScript type generation

### Authentication and Authorization
- Session-based authentication preparation (connect-pg-simple middleware included)
- User management schema defined but not fully implemented
- Cart operations currently work without user association for guest shopping

### Component Architecture
- **Layout Components**: Header with navigation, Footer with brand information
- **Product Components**: ProductCard, ProductGrid with loading states and filtering
- **Cart System**: CartSidebar with real-time updates and quantity management
- **Content Sections**: Hero, Features, Testimonials, Newsletter subscription
- **UI Library**: Comprehensive shadcn/ui components for consistent design

### Build and Development
- **Development**: Vite dev server with HMR and TypeScript checking
- **Production**: ESBuild for server bundling, Vite for client optimization
- **Type Safety**: Shared TypeScript types between client and server
- **Code Quality**: Strict TypeScript configuration with path aliases

## External Dependencies

### Core Technologies
- **React Ecosystem**: React 18, React DOM, TanStack React Query for data fetching
- **UI Framework**: Radix UI primitives, shadcn/ui components, Tailwind CSS
- **Backend Stack**: Express.js, Node.js with TypeScript compilation
- **Database**: Drizzle ORM, PostgreSQL via Neon serverless driver

### Development Tools
- **Build Tools**: Vite for frontend bundling, ESBuild for backend compilation
- **Type System**: TypeScript with strict configuration, Zod for runtime validation
- **Development**: tsx for TypeScript execution, Replit-specific plugins

### Third-party Services
- **Database Hosting**: Neon Database (serverless PostgreSQL)
- **Image Assets**: Unsplash for product and marketing imagery
- **Fonts**: Google Fonts integration (Inter, custom font families)
- **Icons**: Lucide React for consistent iconography

### UI and Styling
- **Component Library**: Extensive Radix UI components for accessibility
- **Styling**: Tailwind CSS with PostCSS processing and Autoprefixer
- **Design System**: Custom CSS variables for theming and brand colors
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### Form and Validation
- **Form Management**: React Hook Form with Hookform resolvers
- **Validation**: Zod for schema validation and type inference
- **User Experience**: Real-time validation feedback and error handling