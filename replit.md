# Replit.md

## Overview

This is a full-stack web application for Nurshah Export, an import-export commission agency specializing in cotton and yarn trade. The application is built as a modern, professional static website with a React frontend and Express.js backend, designed to showcase the company's services and facilitate customer contact. The site follows golden ratio design principles with a minimalist, corporate aesthetic using lemon yellow and tea pink as primary brand colors.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessible, modern interface components
- **Styling**: Tailwind CSS with custom CSS variables for theming, using Montserrat/Roboto fonts for body text and Oswald for headings
- **State Management**: TanStack Query for server state management and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: Custom FadeIn component with Intersection Observer API for scroll-triggered animations

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database serverless PostgreSQL
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: Hot module replacement with Vite integration for seamless development experience

### Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon Database
- **ORM**: Drizzle ORM with zod schema validation
- **Schema**: Includes users table and contact_submissions table for form handling
- **Migrations**: Drizzle Kit for database schema migrations

### Authentication and Authorization
- **Current Implementation**: Basic user schema with username/password fields prepared for future authentication features
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development and extensible interface for production database operations

### Page Structure
- **Home**: Hero section with golden ratio layout, trust indicators, and product highlights
- **About**: Company overview with global reach and partnership focus
- **Services**: Import/export brokerage, supplier-buyer matchmaking, negotiation facilitation, and risk reduction
- **Products**: Cotton and yarn product showcase with quality grades and specifications
- **Contact**: Contact form with validation, WhatsApp integration, and business information
- **Portfolio**: Placeholder page for future case studies and success stories

### Design System
- **Color Scheme**: Lemon yellow (primary), tea pink (secondary), with neutral grays and whites
- **Typography**: Font hierarchy using Montserrat (headings), Roboto (body), and Oswald (display)
- **Layout**: Golden ratio-based content flow, mobile-responsive grid system
- **Components**: Reusable UI components with consistent spacing and interaction patterns

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with TypeScript support
- **Express.js**: Backend server framework
- **Vite**: Build tool and development server with HMR

### Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database schema migrations and management
- **connect-pg-simple**: PostgreSQL session store for Express

### UI and Styling
- **@radix-ui/**: Complete suite of accessible UI primitives (dialogs, dropdowns, forms, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional CSS class utility

### Forms and Validation
- **react-hook-form**: Performant form library
- **@hookform/resolvers**: Form validation resolvers
- **zod**: TypeScript-first schema validation

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router

### Development Tools
- **typescript**: Type safety and developer experience
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment

### Fonts and Icons
- **Google Fonts**: Montserrat, Roboto, and Oswald font families
- **Font Awesome**: Icon library for UI elements and branding

### Additional Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **embla-carousel-react**: Carousel/slider functionality for future use