# Overview

This is a full-stack React application for Trinetra Couture, a traditional saree and suit shop in Pune. The application features a modern single-page design showcasing the shop's collections of traditional sarees and suits for ladies only. It includes sections for hero content, about information, gallery with filterable categories for sarees and suits, Instagram integration, and a contact form for customer inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design tokens for brand colors (burgundy, gold, cream, charcoal)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Typography**: Custom font integration with Playfair Display and Inter fonts

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for contact form submissions
- **Development Server**: Custom Vite integration for development with HMR support
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Custom request logging for API endpoints with response capture

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Data Models**: Users and contacts tables with UUID primary keys and timestamps

## Authentication and Authorization
- **Current State**: Basic user schema defined but no authentication implemented
- **Session Management**: Infrastructure prepared with connect-pg-simple for PostgreSQL sessions
- **Security**: Input validation using Zod schemas for all API endpoints

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Image Hosting**: Unsplash for gallery and content images
- **Social Media**: Instagram integration for brand presence
- **Font Services**: Google Fonts for typography
- **Development Tools**: Replit-specific plugins for development environment integration
- **UI Framework**: Extensive Radix UI component library for accessible interfaces
- **Build Tools**: ESBuild for production builds, TSX for development server