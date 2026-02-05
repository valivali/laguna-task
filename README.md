# Laguna Task - Job Processing System

A full-stack job processing system with real-time updates built using modern web technologies. This application demonstrates a scalable architecture for managing asynchronous job processing with live status updates via WebSockets.

## 🚀 Tech Stack

### Backend

- **Node.js** with **TypeScript**
- **Express.js** - REST API framework
- **Prisma** - ORM with PostgreSQL adapter
- **Socket.io** - Real-time bidirectional communication
- **Clerk** - Authentication and user management
- **Zod** - Schema validation
- **Helmet** & **XSS-Clean** - Security middleware

### Frontend

- **React 19** with **TypeScript**
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TanStack Query (React Query)** - Data fetching and caching
- **Socket.io Client** - Real-time updates
- **React Hook Form** - Form management
- **React Hot Toast** - Toast notifications
- **SCSS Modules** - Component-scoped styling

## 📁 Project Structure

```
laguna-task/
├── backend/
│   ├── prisma/
│   │   ├── migrations/          # Database migrations
│   │   └── schema.prisma        # Database schema definition
│   └── src/
│       ├── config/              # Environment configuration
│       ├── controllers/         # Request handlers
│       ├── dto/                 # Data Transfer Objects
│       ├── lib/                 # Shared utilities (Prisma, Socket.io)
│       ├── middlewares/         # Auth and other middleware
│       ├── routes/              # API route definitions
│       ├── services/            # Business logic
│       └── index.ts             # Application entry point
│
└── frontend/
    └── src/
        ├── api/                 # API client functions
        ├── components/
        │   ├── general/         # Reusable components
        │   ├── jobs/            # Job-specific components
        │   └── UI/              # UI component library
        ├── hooks/               # Custom React hooks
        ├── pages/               # Route pages
        ├── providers/           # Context providers
        ├── styles/              # Global styles
        └── types/               # TypeScript type definitions
```

## 🏗️ Architecture Overview

### Monorepo Structure

The project uses npm workspaces to manage a monorepo with two main packages:

- `backend` - Express API server with Socket.io
- `frontend` - React SPA

### Backend Architecture

**Layered Architecture:**

1. **Routes** - Define API endpoints
2. **Controllers** - Handle HTTP requests/responses
3. **Services** - Contain business logic
4. **Prisma** - Database access layer

**Key Components:**

- **Job Processor Service** - Simulates async job processing with progress tracking
- **Socket.io Server** - Broadcasts real-time job updates to connected clients
- **Auth Middleware** - Validates Clerk JWT tokens
- **Webhook Routes** - Handle Clerk user sync webhooks

### Frontend Architecture

**Component Structure:**

- **Providers** - Context providers for Auth, Query, Socket, User
- **Protected Routes** - Authentication guards
- **API Layer** - Centralized API client functions
- **Real-time Updates** - Socket.io client listens for job updates

**Data Flow:**

1. User creates a job via form
2. API request sent to backend
3. Job stored in database with PENDING status
4. Job processor starts asynchronous processing
5. Progress updates broadcast via Socket.io
6. Frontend receives updates and re-renders in real-time

## 📋 Prerequisites

- **Node.js** >= 18.0.0 (check `.nvmrc`)
- **PostgreSQL** database
- **Clerk Account** - For authentication ([clerk.com](https://clerk.com))

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd laguna-task
```

### 2. Install Dependencies

Install all dependencies for both backend and frontend:

```bash
npm install
```

### 3. Environment Configuration

#### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/laguna_task?schema=public"

# Clerk Authentication
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
```

**Important:**

- Get `CLERK_SECRET_KEY` from your Clerk Dashboard → API Keys
- Generate `CLERK_WEBHOOK_SECRET` when setting up Clerk webhooks

#### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory (use `env.example` as template):

```env
VITE_APP_TITLE=Job Processing System
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=http://localhost:4000/api
VITE_API_TIMEOUT=10000
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
NODE_ENV=development
```

### 4. Database Setup

```bash
# Navigate to backend directory
cd backend

# Run Prisma migrations
npx prisma migrate deploy

# (Optional) Generate Prisma Client if not already generated
npx prisma generate
```

### 5. Configure Clerk Webhooks

Set up a webhook endpoint in your Clerk Dashboard:

- **Endpoint URL:** `http://your-domain/api/webhooks/clerk`
- **Events:** Subscribe to `user.created`, `user.updated`, `user.deleted`
- **Copy the webhook secret** and add it to your backend `.env`

## 🚀 Running the Application

### Development Mode

**Run both frontend and backend concurrently:**

```bash
npm run dev
```

**Or run individually:**

```bash
# Backend only (runs on port 4000)
npm run dev:backend

# Frontend only (runs on port 5173)
npm run dev:frontend
```

### Production Build

```bash
# Build both packages
npm run build

# Start backend production server
cd backend
npm start
```

### Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:4000/api
- **Socket.io:** ws://localhost:4000

## 🔑 Key Features

### Authentication

- User registration and login via Clerk
- JWT-based authentication middleware
- Protected routes on frontend
- Webhook sync for user data

### Job Management

- Create jobs (authenticated users only)
- View all jobs with real-time status
- Progress tracking (0-100%)
- Job states: PENDING → RUNNING → COMPLETED/FAILED

### Real-time Updates

- Socket.io bidirectional communication
- Live job progress updates
- Team-based job filtering (if teamId present)
- Automatic reconnection handling

### Database

- PostgreSQL with Prisma ORM
- User, Job, and Team models
- Foreign key relationships
- Automatic timestamps

## ⚠️ Important Points

### 1. Prisma Client Generation Path

The Prisma client is generated to `backend/src/generated/prisma/` instead of the default `node_modules/@prisma/client`. Ensure imports reference the correct path:

```typescript
import { PrismaClient } from "../generated/prisma/index.js"
```

### 2. Module System

Both backend and frontend use **ES Modules** (`"type": "module"`). Always use `.js` extensions in imports:

```typescript
import { jobService } from "./services/job.service.js"
```

### 3. Clerk Authentication

- Backend validates JWT tokens using `@clerk/backend`
- Frontend uses `@clerk/clerk-react` with provider wrapper
- Webhook secret is **required** for production user sync

### 4. Socket.io Connection

- Socket connection established when user accesses dashboard
- Automatically reconnects on connection loss
- Events emitted: `job:updated`, `team:{teamId}:job:updated`

### 5. Job Processing Simulation

The current job processor **simulates** async work with random delays (10-60 seconds) and 20% failure rate. Replace `JobProcessor.processJob()` with actual business logic.

### 6. CORS Configuration

Backend CORS is open by default. For production, restrict origins:

```typescript
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
  })
)
```

### 7. Database Migrations

Always run migrations before starting the backend:

```bash
cd backend
npx prisma migrate deploy
```

### 8. Port Configuration

- Backend default: **4000** (configurable via `PORT` env var)
- Frontend default: **5173** (Vite default)
- Ensure frontend `VITE_API_BASE_URL` matches backend port

### 9. Security Headers

The backend uses Helmet for security headers. CSP is configured for development. Adjust for production:

```typescript
contentSecurityPolicy: {
  directives: {
    defaultSrc: ["'self'"],
    connectSrc: ["'self'", "https://your-api-domain.com"]
  }
}
```

### 10. TypeScript Configuration

Both packages use TypeScript with strict mode. Generated files are excluded from version control but must be generated locally.

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm test
```

## 📝 Available Scripts

### Root Level

- `npm run dev` - Run both frontend and backend
- `npm run build` - Build both packages
- `npm run dev:frontend` - Frontend only
- `npm run dev:backend` - Backend only

### Backend

- `npm run dev` - Watch mode with tsx
- `npm run build` - Compile TypeScript
- `npm start` - Run compiled code

### Frontend

- `npm run dev` - Vite dev server
- `npm run build` - Production build
- `npm run lint` - Run ESLint
- `npm run test` - Run Jest tests
- `npm run preview` - Preview production build

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and tests
4. Submit a pull request

## 📄 License

[Add your license here]

---

**Need Help?** Check the code comments or review the Prisma schema for database structure details.
