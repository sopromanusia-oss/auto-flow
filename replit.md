# AutoFlow - Vehicle Management System

## Overview

AutoFlow is a modern vehicle inventory and operations management system designed for "Capoeiras Automóveis," a car dealership in Brazil. The application provides a comprehensive platform for tracking vehicles through their preparation pipeline, from initial intake to sale-ready status. Built with a focus on operational efficiency, the system features a visual Kanban-style workflow, detailed vehicle tracking, cost management, and AI-powered advertisement generation for social media marketing.

The application is fully localized in Brazilian Portuguese (pt-BR) and follows a modern design philosophy combining Material Design principles with inspiration from Linear and Notion for a clean, professional interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### November 12, 2025 - Status and Physical Location Separation

**Architectural Change:** Separated vehicle status (pipeline stage) from physical location to support the business requirement where a vehicle can be "Pronto para Venda" (ready for sale) while physically located at "Outra Loja" (another dealership).

**Database Schema Updates:**
- Added `status` field (enum): Tracks the vehicle's position in the operational pipeline with 9 states:
  - Entrada (intake)
  - Em Diagnóstico (in diagnostic)
  - Em Reparos (in repairs)
  - Aguardando Peças (awaiting parts)
  - Em Higienização (in cleaning)
  - Em Documentação (in documentation)
  - Pronto para Venda (ready for sale)
  - Vendido (sold)
  - Arquivado (archived)
- Added `physicalLocation` field (optional): Tracks where the vehicle physically is (e.g., "Pátio da Loja", "Casa", "Oficina", "Higienização", "Outra Loja")
- Added `physicalLocationDetail` field (optional): Allows specifying details for any physical location (e.g., "Oficina - Paulo", "Outra Loja - Loja do João")
- Deprecated `location` field: Now used only for backward compatibility, returns `status` value

**Migration:**
- All 6 existing vehicles migrated from legacy `location` field to new `status` + `physicalLocation` structure
- Migration script: `server/migrate-location-to-status.ts`

**Frontend Changes:**
- ChangeLocationDialog: Refactored to use two separate selects for Status (required) and Physical Location (optional with detail)
- VehicleDetailsHeader: Badge shows pipeline status, secondary line shows physical location if set
- KanbanBoard: 7 columns organized by pipeline status (excluding Vendido and Arquivado from main view)
- Dashboard: Status-based filtering

**Backend Changes:**
- GET /api/vehicles: Returns `status`, `physicalLocation`, `physicalLocationDetail` separately (+ deprecated `location` = `status`)
- PATCH /api/vehicles: Updates status and/or physical location independently
- Vehicle history: Tracks status and physical location changes separately
- `locationChangedAt` timestamp: Updates only when status changes (not when physical location changes)

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack React Query for server state management and data fetching
- Tailwind CSS for utility-first styling with custom design system

**UI Component Library:**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui design system (New York variant) for pre-built styled components
- Custom components built on top of Radix primitives

**Design System:**
- Custom color palette featuring black and red brand colors
- Hybrid design approach: Material Design for complex data components, Linear/Notion-inspired aesthetics for overall UI
- Typography: Inter or IBM Plex Sans from Google Fonts
- Consistent spacing system using Tailwind's unit scale (2, 4, 6, 8, 12, 16)
- Fixed 16rem (256px) sidebar with flexible main content area

**State Management:**
- React Query for server state, caching, and optimistic updates
- Local component state with React hooks
- Form state managed by React Hook Form with Zod validation

**Key UI Patterns:**
- Kanban board with drag-and-drop vehicle cards (planned feature)
- Tab-based detail views for vehicle information
- Modal dialogs for forms and actions
- Toast notifications for user feedback
- Real-time updates via WebSocket connections

### Backend Architecture

**Technology Stack:**
- Node.js with Express.js framework
- TypeScript for type safety across the stack
- PostgreSQL database via Neon serverless driver
- Drizzle ORM for database operations and migrations
- WebSocket support via Socket.IO for real-time updates

**API Design:**
- RESTful API endpoints with conventional HTTP methods
- JSON request/response format
- Session-based authentication (infrastructure present)
- Multer middleware for file upload handling
- Express middleware for request logging and error handling

**Database Schema:**
- Users table with role-based access (DONO/owner, EQUIPE/team)
- Vehicles table with comprehensive vehicle information
- Vehicle images table for photo storage
- Vehicle history table for status change tracking
- Vehicle costs table for expense tracking

**Key Entities:**
- Vehicle locations (status pipeline): Entrada → Higienização/Funilaria → Mecânica → Documentação → Pronto para Venda
- Cost categories: Mecânica, Estética, Documentação
- User roles: DONO (owner), EQUIPE (team)

**API Endpoints:**
- `/api/vehicles` - CRUD operations for vehicles
- `/api/vehicles/:id/images` - Image upload and management
- `/api/vehicles/:id/history` - Status change history
- `/api/vehicles/:id/costs` - Cost tracking
- `/api/vehicles/:id/generate-ad` - AI-powered advertisement generation
- `/api/metrics` - Dashboard analytics

### Data Flow

1. Client makes requests through TanStack Query hooks
2. Query hooks fetch from Express API endpoints
3. Express routes interact with Drizzle ORM
4. Drizzle executes SQL queries against PostgreSQL
5. Response flows back through the chain
6. React Query caches and manages the data
7. WebSocket pushes real-time updates for concurrent users

### File Upload Strategy

- Multer configured for in-memory storage with 10MB file size limit
- Images stored as base64 or binary in database
- Support for multiple images per vehicle (up to 5)
- Client-side preview generation using FileReader API

### Build and Deployment

**Development:**
- Vite dev server on port 5173 with HMR
- Express backend with auto-reload via tsx
- Concurrent development mode running both servers

**Production:**
- Vite builds optimized client bundle to `dist/public`
- esbuild bundles server code to `dist`
- Single Node.js process serves both API and static files
- Static files served from `dist/public` directory

**Configuration:**
- Path aliases configured in TypeScript and Vite for clean imports
- `@/` maps to `client/src`
- `@shared/` maps to `shared` directory
- `@assets/` maps to `attached_assets` directory

## External Dependencies

### Database
- **Neon PostgreSQL**: Serverless PostgreSQL database accessed via `@neondatabase/serverless` driver
- **Drizzle ORM**: Type-safe ORM with schema-first approach, migrations stored in `/migrations`
- **Connection**: Via `DATABASE_URL` environment variable

### AI Integration
- **OpenAI API**: Powers the advertisement generator feature
- **Usage**: Generates marketing copy for vehicles using GPT models (gpt-3.5-turbo or gpt-4o recommended)
- **Authentication**: API key stored in `OPENAI_API_KEY` environment variable (Replit Secrets)
- **Prompt Engineering**: Custom Portuguese-language prompts tailored for automotive sales at "Capoeiras Automóveis"

### Third-Party Services
- **Google Fonts**: Loads Inter, IBM Plex Sans, DM Sans, Fira Code, and Geist Mono font families
- **Socket.IO**: Real-time bidirectional communication for live updates across connected clients

### Storage
- **Session Storage**: PostgreSQL-backed sessions via `connect-pg-simple` package
- **File Storage**: Vehicle images stored directly in database (future cloud storage integration possible)

### Development Tools
- **Replit-specific plugins**: Runtime error modal, cartographer, and dev banner for Replit environment
- **TypeScript**: Full type coverage across client, server, and shared code
- **ESLint/Prettier**: Code quality and formatting (configuration implicit)

### Key Libraries
- **Form Management**: React Hook Form with Zod resolver for validation
- **Date Handling**: date-fns for date formatting and manipulation
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **UI Utilities**: class-variance-authority and clsx for conditional styling
- **Icons**: Lucide React for consistent iconography

### Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string (Neon)
- `OPENAI_API_KEY` - OpenAI API key for advertisement generation
- `NODE_ENV` - Environment indicator (development/production)