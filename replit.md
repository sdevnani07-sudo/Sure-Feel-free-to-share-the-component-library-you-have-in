# replit.md

## Overview

Memora is a memory preservation application designed for seniors and families to capture, store, and share life stories through video interviews. The platform focuses on creating an accessible, senior-friendly experience for recording personal narratives and converting them into shareable digital memories. The application emphasizes simplicity, accessibility (WCAG AA compliance), and mobile-first design to ensure ease of use for older adults.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React-based frontend built with TypeScript and Vite for optimal development experience and performance. The UI is constructed using shadcn/ui components with Radix UI primitives, providing accessible and customizable interface elements. Tailwind CSS handles styling with a custom design system featuring neutral colors and senior-friendly design tokens.

**Routing**: Uses Wouter for lightweight client-side routing, supporting the main application pages (Dashboard, Interview, Stories, Login).

**State Management**: React Query (@tanstack/react-query) manages server state and API interactions, while local React state handles component-level data.

**Component Structure**: Follows a modular architecture with reusable UI components, page-specific components, and a clear separation between presentation and business logic.

### Backend Architecture
The backend employs Express.js as the web server framework with TypeScript for type safety. The server implements a RESTful API design pattern with routes prefixed under `/api`. 

**Database Layer**: Uses Drizzle ORM with PostgreSQL for data persistence, providing type-safe database operations and schema management.

**Storage Interface**: Implements an abstraction layer (`IStorage`) that supports both in-memory storage for development and PostgreSQL for production, allowing flexible data storage strategies.

**Authentication**: Prepared for session-based authentication using connect-pg-simple for PostgreSQL session storage.

### Data Architecture
The application follows a three-tier data model:
- **Mock Data Layer**: JSON files provide development data for users, interviews, clips, life graphs, and people
- **API Abstraction**: `/lib/api.ts` provides a clean interface for data fetching that can easily switch between mock data and real API endpoints
- **Database Schema**: Drizzle schema defines user entities with plans for expanding to support interviews, stories, and user relationships

### Development Workflow
The build system uses Vite for frontend development with hot module replacement and TypeScript checking. The backend uses tsx for development execution and esbuild for production bundling. Database migrations are managed through Drizzle Kit.

## External Dependencies

### UI and Design System
- **Radix UI**: Provides accessible primitive components for building the user interface
- **shadcn/ui**: Component library built on Radix UI with consistent styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Inter Font**: Typography choice optimized for readability

### Database and ORM
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL for cloud deployment
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries
- **Drizzle Kit**: CLI tool for database migrations and schema generation

### Development and Build Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking for both frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Integration tools for Replit development environment

### Form and Validation
- **React Hook Form**: Form state management with performance optimization
- **Zod**: Schema validation library integrated with database schemas
- **@hookform/resolvers**: Bridge between React Hook Form and Zod validation

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional CSS class composition
- **class-variance-authority**: Type-safe component variant management
- **nanoid**: Unique ID generation

### Media and User Experience
- **Embla Carousel**: Touch-friendly carousel component for media displays
- **CMDK**: Command palette component for enhanced navigation
- **Wouter**: Lightweight React router for single-page application navigation