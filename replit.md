# AutoFlow - Vehicle Management System

## Overview

AutoFlow is a modern vehicle inventory and operations management system designed for "Capoeiras Automóveis," a car dealership in Brazil. The application provides a comprehensive platform for tracking vehicles through their preparation pipeline, from initial intake to sale-ready status. Built with a focus on operational efficiency, the system features a visual Kanban-style workflow, detailed vehicle tracking, cost management, and AI-powered advertisement generation for social media marketing.

The application is fully localized in Brazilian Portuguese (pt-BR) and follows a modern design philosophy combining Material Design principles with inspiration from Linear and Notion for a clean, professional interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### November 12, 2025 - Vehicles Page Enhancements & Branding

**New Features:**
- **Sale Price Display**: Vehicle cards in the Vehicles page now show the sale price (if configured) in BRL format
- **Status Filter**: Added status filter dropdown to filter vehicles by their pipeline status
  - Works in combination with the existing search functionality
  - Filter includes "Todos os Status" option to view all vehicles
- **Company Branding**: Added Capoeiras Automóveis logo in strategic locations
  - Sidebar header: Larger logo (h-12) for brand visibility
  - Main header: Smaller minimalist logo (h-8) in top-right corner
  - Logo file: `client/public/logo.png`

**Technical Implementation:**
- Updated Vehicles.tsx to display `vehicle.salePrice` formatted in BRL when available
- Added Select component from shadcn/ui to Vehicles.tsx for status filtering
- Created STATUS_OPTIONS array with all 8 vehicle status values
- Enhanced filteredVehicles logic to combine search term + status filter
- Updated vehicle cards to display `vehicle.status` instead of deprecated `vehicle.location`
- Modified app-sidebar.tsx to replace icon with company logo
- Modified App.tsx header to include logo in top-right corner

### November 12, 2025 - History Editing & Complete Location Tracking

**New Features Implemented:**
1. **Editable Vehicle History** - Users can now edit history entries to correct mistakes:
   - Click edit button (✏️) on any history entry
   - Update status, physical location, and location details
   - Edit notes/observations
   - Secure endpoint prevents cross-vehicle tampering
2. **Complete Location Detail Tracking** - Histórico de movimentações now displays full information:
   - Status transitions with before/after states
   - Physical location changes with complete details (e.g., "📍 Outra Loja - giaco")
   - Tracks both base location and custom location details
   - Created "system" user for automated history entries

**Technical Implementation:**
- New component: `EditHistoryDialog.tsx` for editing history entries
- New API endpoint: `PUT /api/vehicles/:vehicleId/history/:historyId` with security validation
- Storage methods: `getHistoryEntry()` and enhanced `updateVehicleHistory()` with atomic vehicleId validation
- Updated VehicleTimeline to show edit button on each entry
- Frontend passes complete location data (toPhysicalLocation, toPhysicalLocationDetail) to timeline
- Enhanced "Últimas Movimentações" section: merges history + costs, shows last 5 activities with detailed descriptions

### November 12, 2025 - Analytics & Reporting Features

**Features Implemented:**
1. **Vehicle History Enhanced** - Histórico de movimentações displays complete information:
   - Status transitions with before/after states
   - Physical location changes with full details
   - Tracks both base location and custom location details
2. **Sale Price Display** - Vehicle cards on Kanban now show sale price when configured (formatted in BRL)
3. **Interactive Cost Analytics** - "Custo Médio" metric is now clickable, opening detailed breakdown modal with:
   - Cost analysis by category (with visual progress bars)
   - Cost breakdown by vehicle
   - Top 10 largest expenses with details
   - Date filtering (current month, last month, last 3/6 months, all periods)
4. **Functional Reports Page** - Complete analytics dashboard with:
   - Summary cards (total vehicles, ready for sale, total costs, average days)
   - Bar chart: Vehicle distribution by status
   - Line chart: Average time per pipeline stage
   - Pie chart: Cost distribution by category
   - Table: Top 10 vehicles with longest time in current status
   - Date range filtering for all visualizations
5. **Improved Metrics** - "Tempo Médio" renamed to "Tempo Médio no Pipeline" for clarity

**Technical Implementation:**
- Created `CostBreakdownDialog.tsx` component with recharts integration
- New API endpoint: `GET /api/costs/all` for global cost analytics
- Updated `GET /api/vehicles` to include `createdAt`, `locationChangedAt`, `salePrice` fields
- Enhanced `Reports.tsx` with full data visualization using recharts (Bar, Line, Pie charts)
- Storage layer: Added `getAllCosts()` method to DatabaseStorage
- **Vehicle History Enhancement:**
  - Added `fromPhysicalLocationDetail` and `toPhysicalLocationDetail` fields to `vehicle_history` table
  - Backend now tracks and saves physical location details in history
  - Frontend displays full location information (e.g., "📍 Outra Loja - giaco")
  - Created "system" user in database for automated history entries

**Status Enum Cleanup:**
- Reduced from 9 to 8 status values (removed "Em Diagnóstico", merged with "Em Reparos")
- Current pipeline: Entrada → Em Reparos → Aguardando Peças → Em Higienização → Em Documentação → Pronto para Venda → Vendido → Arquivado
- Kanban displays 4 active columns: Entrada, Em Reparos, Em Higienização, Pronto para Venda

### November 12, 2025 - Status and Physical Location Separation

**Architectural Change:** Separated vehicle status (pipeline stage) from physical location to support the business requirement where a vehicle can be "Pronto para Venda" (ready for sale) while physically located at "Outra Loja" (another dealership).

**Database Schema Updates:**
- Added `status` field (enum): Tracks the vehicle's position in the operational pipeline (8 states total)
- Added `physicalLocation` field (optional): Tracks where the vehicle physically is
- Added `physicalLocationDetail` field (optional): Allows specifying details for any physical location
- Deprecated `location` field: Now used only for backward compatibility, returns `status` value

**Migration:**
- All 6 existing vehicles migrated from legacy `location` field to new `status` + `physicalLocation` structure
- Migration script: `server/migrate-location-to-status.ts`

**Frontend Changes:**
- ChangeLocationDialog: Two separate selects for Status (required) and Physical Location (optional)
- VehicleDetailsHeader: Badge shows pipeline status, secondary line shows physical location
- KanbanBoard: 6 active columns organized by pipeline status
- VehicleCard: Now displays sale price when available

**Backend Changes:**
- GET /api/vehicles: Returns full vehicle data including timestamps and pricing
- PATCH /api/vehicles: Updates status and/or physical location independently
- Vehicle history: Tracks status and physical location changes separately
- `locationChangedAt` timestamp: Updates only when status changes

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