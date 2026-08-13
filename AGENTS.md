# AGENTS.md

**⚠️ THIS TEMPLATE IS DESIGNED FOR AI DEVELOPER AGENTS, NOT HUMAN DEVELOPERS**

## 📋 What This Is

This is a **Next.js boilerplate template** specifically designed for AI developer agents to use as a starting point when users ask to build web applications or websites.

**Purpose**: Instead of creating everything from scratch, the developer agent should use this template as a foundation and build upon it, saving time and ensuring best practices.

**Pre-Built Features**:
- ✅ Complete authentication system (login, register, sessions) - **USE IT, DON'T REBUILD**
- ✅ User management with role-based access control - **USE IT, DON'T REBUILD**
- ✅ Database setup with Supabase - **USE IT, DON'T REBUILD**
- ℹ️ Auth/database degrade gracefully when Supabase env is absent: pages render with `user=null`, sign-in/up return a descriptive error, middleware skips session checks. Static sites work without any database setup. Check `isSupabaseConfigured()` from `@/utils/supabase/client` before building auth/DB-dependent UI.
- ✅ Standardized API schema with type safety - **FOLLOW THE PATTERNS**
- ✅ Responsive UI components using Tailwind CSS & shadcn/ui - **REUSE THEM**
- ✅ Navigation components (Navbar, Footer) - **CUSTOMIZE THE LINKS**
- ✅ Reusable page sections (Hero, Features, CTA) - **REUSE THEM**
- ✅ Protected vs public route structure - **FOLLOW THE PATTERN**

**Use Cases**: SaaS applications, business websites, web apps (dashboards, kanban boards, booking systems, admin panels, restaurants, agencies, portfolios)

## 🚨 CRITICAL PATTERNS - READ FIRST TO AVOID COMMON BUGS

### 1. API Client URLs (Most Common Bug)
- ✅ **CORRECT**: `api.get("/services")` - No `/api/` prefix
- ❌ **WRONG**: `api.get("/api/services")` - Causes 404 errors
- **Why**: The API client automatically adds `/api/` prefix

### 2. API Response Data Extraction
- ✅ **CORRECT**: `const { data } = useQuery({ queryFn: async () => (await api.get("/services")).data }); const items = data?.services;`
- ❌ **WRONG**: `data?.data?.services` - Double `.data` access
- **Why**: Extract `response.data` in queryFn, then access fields directly

### 3. Database Number Conversion
- ✅ **CORRECT**: `Number(price).toFixed(2)` - Convert string to number first
- ❌ **WRONG**: `price.toFixed(2)` - TypeError on strings
- **Why**: Supabase's JavaScript driver returns numeric database types as numbers or strings depending on precision

**→ See detailed explanations in sections below**

## 🚨🚨🚨 MANDATORY FIRST STEP — CREATE DATABASE TABLES 🚨🚨🚨

**BEFORE writing ANY API routes or components, you MUST create your database tables.**

Tables do NOT exist yet. They do NOT auto-create. You MUST call `exec_sql` RPC to create them FIRST.

```typescript
import { createClient } from '@/utils/supabase/server';
const supabase = await createClient();

// Create EACH table with a SEPARATE exec_sql call
await supabase.rpc('exec_sql', {
  query: `CREATE TABLE IF NOT EXISTS your_table (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL,
    title TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`
});
```

**How to do this:**
1. Create an API route at `/api/setup-db/route.ts` that calls `exec_sql` for each table
2. Call that route ONCE (via curl or browser) before doing anything else
3. Only THEN proceed to build API routes and components

**Rules:**
- One `exec_sql` call per CREATE TABLE statement
- Always use `CREATE TABLE IF NOT EXISTS` (idempotent)
- Use `gen_random_uuid()` for UUID primary keys
- Add `ON DELETE CASCADE` on foreign keys
- See LLM_GUIDE.md "Creating Tables" section for full details

**DO NOT skip this step. Every API route will fail with "relation does not exist" if tables are not created first.**

---

## ⚡ Quick Start for Claude Code

1. **CREATE TABLES FIRST**: Use `exec_sql` RPC to create all domain tables (see above)
2. **IDENTIFY**: Is it a website or application?
3. **CLEAN**: Remove unnecessary pages based on project type
4. **BUILD**: Add features on top of existing infrastructure
5. **NEVER**: Rebuild auth, database, or user management

## 🧹 ARCHITECTURE DECISION TREE

### Is it a WEBSITE or APPLICATION?

#### 🌐 WEBSITES (Restaurant, Portfolio, Agency, Company Sites)
**Structure**: Multi-page with public content
- **KEEP**: `/app/about/`, `/app/services/`, `/app/contact/`
- **CREATE**: Separate `page.tsx` for each route (homepage, about, services, etc.)
- **AUTH**: Optional (keep for admin panel, or remove)
- **PATTERN**: Use `HeroSection`, `FeaturesSection`, `CTASection` components

```
src/app/
├── page.tsx                 # Homepage with sections
├── about/page.tsx          # About page
├── services/page.tsx       # Services page
└── contact/page.tsx        # Contact page
```

#### 📊 APPLICATIONS (Dashboard, SaaS, Kanban, Admin Panels)
**Structure**: Protected app with landing page
- **DELETE**: `/app/about/`, `/app/services/`, `/app/contact/` (not needed)
- **USE**: `/app/app/` directory for main functionality (requires login)
- **ADAPT**: `/app/page.tsx` to be a simple landing page explaining the app's specific purpose
- **ORGANIZE**: Features in `/features/[feature-name]/`

```
src/app/
├── page.tsx                 # Landing page (marketing)
├── auth/                    # Login/Register
└── app/                     # 🔒 PROTECTED APP AREA
    ├── page.tsx            # Main dashboard
    ├── [feature]/          # App features (boards, tasks, etc.)
    └── settings/           # User settings

src/features/
└── [feature-name]/         # Feature modules (kanban, tasks, etc.)
```

### 🎯 Key Routing Rules
- **`/`** → Public homepage
- **`/auth/*`** → Login/Register pages
- **`/app/*`** → Protected routes (require login)
- **`/app/admin/*`** → Admin-only routes
- **`/api/*`** → API endpoints

## Commands

### Development
```bash
npm run dev          # Start dev server (auto-assigns available port)
npm run build        # Build for production
npm start            # Start production server (auto-assigns available port)
```

**🔥 Port-Agnostic Architecture**: This template automatically handles port allocation. Each instance running `npm run dev` will automatically pick an available port (e.g., 3000, 3001, 3002). No configuration needed - API calls use relative URLs (`/api`) on the client side, so multiple instances work seamlessly without conflicts.

### ⚠️ CRITICAL: API Client URL Pattern

**The `api-client.ts` automatically prepends `/api` to all URLs on the client-side.**

**CORRECT Pattern:**
```typescript
// ✅ CORRECT - Don't include /api prefix
api.get("/services")           // Becomes /api/services
api.post("/appointments", data) // Becomes /api/appointments
api.get("/users", { params })   // Becomes /api/users?params
```

**WRONG Pattern:**
```typescript
// ❌ WRONG - Double /api/ prefix causes 404
api.get("/api/services")        // Becomes /api/api/services (404!)
api.post("/api/appointments")   // Becomes /api/api/appointments (404!)
```

**When using the API client from frontend code:**
- ✅ Always use paths WITHOUT `/api/` prefix: `api.get("/services")`
- ✅ Use the `params` option instead of query strings: `api.get("/staff", { params: { is_active: true } })`
- ❌ Never manually add `/api/` prefix to URLs
- ❌ Never use query strings directly: `api.get("/staff?is_active=true")`

**Location of API client logic:** `src/lib/api-client.ts` lines 72-81

### Testing & Quality
```bash
npm run lint        # Run ESLint
npm run check-types # TypeScript type checking
npm test           # Run Vitest tests
npm run test-e2e   # Run Playwright E2E tests
```

### Database
```bash
npm run db:seed    # Seed database with sample data
npm run db:reset   # Delete and re-seed database
```

### Tools
```bash
npm run storybook      # Start Storybook on port 6006
npm run generate       # Generate component with Plop
npm run build-storybook # Build Storybook for production
```

## 🔗 API Schema & Response Standards

### **CRITICAL for Claude Code**: All APIs MUST follow standardized schema

This template includes a **complete type-safe API system** that Claude Code must follow:

#### ✅ Base Response Structure
All API responses follow this standardized format:

```typescript
// SUCCESS Response
{
  "success": true,
  "data": { /* your actual data */ },
  "message": "Operation successful", // optional
  "timestamp": "2024-01-01T00:00:00.000Z",
  "requestId": "abc123"
}

// ERROR Response
{
  "success": false,
  "error": "Error message",
  "errorCode": "VALIDATION_ERROR", // programmatic error code
  "validationErrors": [            // for validation failures
    {
      "field": "email",
      "message": "Invalid email format",
      "code": "invalid_email"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "requestId": "abc123"
}

// PAGINATED Response
{
  "success": true,
  "data": [/* array of items */],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10,
    "hasNext": true,
    "hasPrev": false
  },
  "timestamp": "2024-01-01T00:00:00.000Z",
  "requestId": "abc123"
}
```

#### 🏗️ Required API Development Pattern

**1. Import Base Types & Utilities**
```typescript
import { ApiResponses, handleApiError } from '@/lib/api-responses';
import { LoginRequest, LoginResponse } from '@/types/api/auth';
```

**2. Use Standardized Response Builders**
```typescript
// SUCCESS responses
return ApiResponses.success(data, "Success message");
return ApiResponses.created(data, "Created successfully");
return ApiResponses.paginated(items, paginationMeta);

// ERROR responses
return ApiResponses.error("Error message", 400);
return ApiResponses.unauthorized("Access denied");
return ApiResponses.forbidden("Insufficient permissions");
return ApiResponses.notFound("User");
return ApiResponses.conflict("Email already exists");
return ApiResponses.validationError(zodError);

// GENERIC error handling
return handleApiError(error); // Auto-handles Zod, DB, auth errors
```

**3. Type All Requests & Responses**
```typescript
// Define request/response types in src/types/api/[module].ts
export interface CreateUserRequest extends BaseRequest {
  email: string;
  firstName: string;
  // ...
}

export interface CreateUserResponse {
  user: BaseUser;
}

// Use in API route
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const userData = createUserSchema.parse(body); // Zod validation

    const user = await createUser(userData);

    const responseData: CreateUserResponse = { user };
    return ApiResponses.created(responseData, "User created successfully");

  } catch (error) {
    return handleApiError(error); // Handles all error types automatically
  }
}
```

#### 📁 Type Organization Structure
```
src/types/api/
├── base.ts           # Base interfaces (BaseRequest, BaseResponse, etc.)
├── auth.ts           # Authentication API types
├── users.ts          # User management API types
├── [feature].ts      # Feature-specific API types
└── index.ts          # Export all types + API endpoint registry
```

#### 🎯 Guidelines for Claude Code

**ALWAYS DO:**
- ✅ Import and use `ApiResponses` for consistent API responses
- ✅ Import request/response types from `@/types/api/*`
- ✅ Use `handleApiError(error)` in catch blocks
- ✅ Use Zod schemas for request validation
- ✅ Use Server Components by default
- ✅ Use parameterized queries ($1, $2) for SQL
- ✅ Follow existing file patterns and template structure
- ✅ Build on top of existing auth/user/database infrastructure

**NEVER DO:**
- ❌ Rebuild auth, user management, or database setup
- ❌ Create custom response formats - use `ApiResponses` only
- ❌ Use `NextResponse.json()` directly - use response builders
- ❌ Use `any` types - define proper interfaces
- ❌ Skip type definitions for requests/responses
- ❌ Concatenate SQL strings or skip validation
- ❌ Create unnecessary client components

#### 📖 API Type Registry
The template includes `API_ENDPOINTS` registry in `src/types/api/index.ts` that documents all available endpoints with their methods, paths, and auth requirements.

This standardized approach ensures:
- **Consistency** across all API endpoints
- **Type Safety** for frontend integration
- **Better Error Handling** with proper status codes
- **Easier Debugging** with request IDs and timestamps
- **Documentation** through TypeScript interfaces

### 🎯 Frontend Error Handling Pattern

**CRITICAL**: When building forms, always handle validation errors from API responses:

```typescript
import { getValidationErrors, hasValidationErrors } from '@/lib/form-utils';

// In your form component
{({ register, formState, setError }) => {
  React.useEffect(() => {
    if (mutation.error && hasValidationErrors(mutation.error)) {
      const validationErrors = getValidationErrors(mutation.error);
      Object.entries(validationErrors).forEach(([field, error]) => {
        setError(field as any, error);
      });
    }
  }, [mutation.error, setError]);

  return (
    // Your form JSX
  );
}}
```

**Key Frontend Utilities**:
- `getValidationErrors(error)` - Extract field-specific errors from API response
- `hasValidationErrors(error)` - Check if error contains validation errors
- `getErrorMessage(error)` - Get main error message for display
- API client automatically shows notifications for non-validation errors

## Architecture

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Database**: Supabase
- **Authentication**: Supabase Auth
- **State**: React Query (server state) + Zustand (client state)
- **Styling**: Tailwind CSS with shadcn/ui patterns
- **Validation**: Zod schemas
- **Forms**: React Hook Form with Zod resolver

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage (with sections, not entire site!)
│   ├── about/page.tsx     # About page (separate route)
│   ├── services/page.tsx  # Services page (separate route)
│   ├── contact/page.tsx   # Contact page (separate route)
│   ├── api/               # API Routes (backend)
│   │   ├── auth/         # Auth endpoints (login/register/logout/me)
│   │   └── users/        # User CRUD
│   ├── app/              # Protected dashboard routes
│   ├── auth/             # Auth pages (login/register)
│   └── public/           # Public routes
├── components/
│   ├── navigation/       # Navigation components
│   │   ├── navbar.tsx   # Main navigation bar
│   │   └── footer.tsx   # Site footer
│   ├── sections/        # Reusable page sections
│   │   ├── hero-section.tsx      # Hero/landing section
│   │   ├── features-section.tsx  # Features grid section
│   │   └── cta-section.tsx       # Call-to-action section
│   └── ui/              # Reusable UI components (Radix-based)
├── features/            # Feature modules with api/ and components/
├── lib/                 # Core utilities
│   ├── db/             # Database client and queries
│   ├── api-client.ts   # Frontend API client
│   └── auth.tsx        # Auth context & hooks
└── hooks/              # Custom React hooks
```

### Database Schema
- `users` - User accounts with role-based access
- `sessions` - Auth sessions with tokens

### Authentication Flow
Authentication is fully implemented:
- Registration: `POST /api/auth/register` → Creates user + session
- Login: `POST /api/auth/login` → Returns auth cookie
- Protected routes check session via middleware
- Sample users after seeding:
  - Admin: `admin@example.com` / `password123`
  - User: `john.doe@example.com` / `password123`

## Essential Development Patterns

**Components**: Use provided `HeroSection`, `FeaturesSection`, `CTASection` for pages
**Navigation**: Customize existing `Navbar` links for your domain
**Domain Logic**: Create specific components in `/components/[domain]/`

### 🔢 Type Conversion for Database Values

**Database values may need type conversion. Always convert before using number methods:**

```typescript
// ✅ CORRECT - Convert string to number
<span>${Number(service.price).toFixed(2)}</span>
<span>{Number(rating).toFixed(1)} stars</span>
<p>Duration: {Number(duration)} minutes</p>

// ❌ WRONG - Calling number methods on strings
<span>${service.price.toFixed(2)}</span>  // TypeError!
<span>{rating.toFixed(1)} stars</span>    // TypeError!
```

**Common conversions needed:**
- `Number(price)` for currency values (DECIMAL columns)
- `Number(quantity)` for counts (INTEGER columns)
- `Number(rating)` for ratings (DECIMAL columns)
- `parseInt(id)` for integer IDs when needed
- `parseFloat(value)` for floating point values

**Why this happens:** Supabase's JavaScript driver returns numeric database types as numbers or strings depending on precision. Always ensure numeric types are correct before using number methods.

## Important Notes

### File Conventions
- **Components**: PascalCase files in kebab-case folders
- **API Routes**: Always in `route.ts` files
- **Pages**: Always in `page.tsx` files
- **Exports**: Named exports with index.ts barrels
- **Client Directive**: Only add `'use client'` when using hooks/browser APIs

### 🚨 CRITICAL: Button `asChild` Pattern

**When using `<Button asChild>`, Radix Slot requires EXACTLY one child element:**

```typescript
// ✅ CORRECT - Single child element
<Button asChild variant="outline">
  <Link href="/dashboard">Back to Dashboard</Link>
</Button>

// ❌ WRONG - Multiple children or wrapped children
<Button asChild>
  <span>icon</span>
  <Link href="/">Home</Link>
</Button>
```

**Rules:**
- `asChild` merges Button styles onto the single child element (e.g., `<Link>`, `<a>`)
- Never pass `isLoading` or `icon` props when using `asChild` — they add extra children internally
- The Button component already handles this correctly — just pass a single child

### 🚨 CRITICAL: React Hooks Rules

**NEVER call React hooks inside callbacks, render functions, or nested functions:**

```typescript
// ❌ WRONG - useEffect inside form render function
<Form>
  {({ register, formState }) => {
    useEffect(() => {  // ERROR: Hook inside callback!
      // validation logic
    }, []);
    return <div>...</div>;
  }}
</Form>

// ✅ CORRECT - useEffect at component level
const MyForm = () => {
  useEffect(() => {  // ✅ Hook at component level
    // validation logic
  }, []);

  return (
    <Form>
      {({ register, formState }) => (
        <div>...</div>  // No hooks inside render function
      )}
    </Form>
  );
};
```

**Key Rules:**
- All hooks (useState, useEffect, etc.) must be at the **top level** of components
- Never call hooks inside: callbacks, loops, conditions, or nested functions
- Form validation should use **Zod schemas** instead of manual useEffect patterns
- API error handling is **already configured** in the api-client

### Common Imports
```typescript
// Database
import { createClient } from '@/utils/supabase/client';

// API Client
import { api } from '@/lib/api-client';

// Auth
import { useAuth } from '@/lib/auth';

// Form Error Handling
import { getValidationErrors, hasValidationErrors, getErrorMessage } from '@/lib/form-utils';

// API Response Builders
import { ApiResponses, handleApiError } from '@/lib/api-responses';

// UI Components
import { Button } from '@/components/ui/button';
import { Form, Input } from '@/components/ui/form';
import { useNotifications } from '@/components/ui/notifications';

// Utils
import { cn } from '@/utils/cn';

// Navigation
import Link from 'next/link';
import { useRouter } from 'next/navigation';
```

### Environment Variables
```env
NODE_ENV=development
# PORT is auto-assigned when running npm run dev (no need to set manually)
# Supabase (injected automatically in sandbox, set manually for local dev)
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-instance.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SUPABASE_SCHEMA=public
SUPABASE_SCHEMA=public
```

**Note**: URLs are dynamically handled - client-side API calls use relative paths (`/api`) which automatically work with any assigned port. Override `NEXT_PUBLIC_API_URL` only if using a reverse proxy or custom domain.

## Template Manifest Summary

### Structure Patterns
- Pages: `src/app/{name}/page.tsx`
- API Routes: `src/app/api/{name}/route.ts`
- UI Components: `src/components/ui/{name}/{name}.tsx`
- Features: `src/features/{name}/` with api/ and components/
- Database: Supabase

### Conventions
- File naming: kebab-case
- Component naming: PascalCase
- Async pattern: async/await
- Error handling: try/catch blocks
- Client components: Use `'use client'` directive when needed

## Converting to Production Project

### ⚠️ What's Already Built (DO NOT REBUILD)
The following features are **fully functional** and should NOT be reimplemented:

#### ✅ Authentication System (COMPLETE)
- User registration (`/api/auth/register`, `/auth/register`)
- User login (`/api/auth/login`, `/auth/login`) 
- Logout (`/api/auth/logout`)
- Session management with JWT cookies
- Protected route middleware
- User profile endpoints
- Authentication handled by Supabase

#### ✅ User Management (COMPLETE)
- User table with all fields (id, email, name, role, bio, etc.)
- CRUD operations for users
- Role-based access (admin/user roles)
- User profile updates

#### ✅ Database Connection (COMPLETE) — ⚠️ Tables Are NOT Pre-Created
- Supabase (PostgreSQL)
- Migration system
- Seeding functionality
- Connection pooling

#### ✅ Core Infrastructure (COMPLETE)
- API routing system
- CORS configuration
- Error handling
- Form validation with Zod
- State management (React Query + Zustand)
- UI component library

### 🔨 What to Add for Your Project

When converting to a production app (e.g., Hair Salon website), focus on:

#### 1. Domain-Specific Tables
```sql
-- Example for Hair Salon
CREATE TABLE services (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  description TEXT,
  price DECIMAL(10,2),
  duration_minutes INTEGER
);

CREATE TABLE appointments (
  id UUID PRIMARY KEY,
  customer_id UUID REFERENCES users(id),
  service_id UUID REFERENCES services(id),
  stylist_id UUID REFERENCES users(id),
  appointment_date TIMESTAMP,
  status VARCHAR(50)
);

CREATE TABLE stylist_schedules (
  id UUID PRIMARY KEY,
  stylist_id UUID REFERENCES users(id),
  day_of_week INTEGER,
  start_time TIME,
  end_time TIME
);
```

#### 2. Business Logic Features
- Add feature modules in `src/features/`:
  - `src/features/appointments/` - Booking system
  - `src/features/services/` - Service management
  - `src/features/stylists/` - Staff management
  - `src/features/reviews/` - Customer feedback

#### 3. Route Structure & Authentication

**IMPORTANT: Understand Next.js App Router folder structure for auth:**

##### 🌐 PUBLIC Routes (No Auth Required)
Location: `src/app/(root level)` or `src/app/public/`
- Marketing/Landing pages
- Service listings
- About, Contact pages
- Pricing information
- Public blog/articles

```
src/app/
├── page.tsx                 # Homepage (/)
├── about/page.tsx          # /about
├── services/page.tsx       # /services
├── pricing/page.tsx        # /pricing
├── contact/page.tsx        # /contact
└── public/                 # Alternative grouping
    └── discussions/        # Public discussions (example exists)
```

##### 🔒 PROTECTED Routes (Auth Required)
Location: `src/app/app/` (this folder has auth middleware)
- User dashboard
- Booking management
- Profile settings
- Order history

```
src/app/app/                # ALL routes here require login
├── layout.tsx              # Protected layout wrapper
├── page.tsx                # Dashboard (/app)
├── bookings/page.tsx       # User bookings (/app/bookings)
├── profile/page.tsx        # User profile (/app/profile)
└── settings/page.tsx       # User settings (/app/settings)
```

##### 👨‍💼 ADMIN Routes (Admin Role Required)
Location: `src/app/app/admin/` or `src/app/app/users/` (with role check)
- Admin dashboard
- User management
- Business analytics
- System settings

```
src/app/app/
├── admin/                  # Admin-only section
│   ├── dashboard/page.tsx # Admin dashboard
│   ├── staff/page.tsx     # Staff management
│   └── reports/page.tsx   # Business reports
└── users/page.tsx         # Existing user management (admin only)

#### 4. API Endpoints
Add domain-specific endpoints:
```typescript
// src/app/api/appointments/route.ts
// src/app/api/services/route.ts
// src/app/api/stylists/route.ts
// src/app/api/availability/route.ts
```

#### 5. Production Considerations
- **Database**: Configure Supabase for production
- **File Storage**: Add image uploads for services/stylists
- **Payments**: Integrate Stripe/payment gateway
- **Email**: Add transactional emails for bookings
- **Analytics**: Add tracking for business metrics
- **SEO**: Optimize public pages for search

### 📝 Implementation Checklist

When building your production app:

1. **DON'T touch these existing features:**
   - [ ] Authentication system
   - [ ] User table structure
   - [ ] Session management
   - [ ] Basic user CRUD operations
   - [ ] Database connection setup

2. **DO add these for your domain:**
   - [ ] Domain-specific database tables
   - [ ] Business logic in new feature modules
   - [ ] Custom API endpoints for your features
   - [ ] Role-based UI components
   - [ ] Public landing pages
   - [ ] Admin dashboard views

3. **Extend existing features:**
   - [ ] Add fields to user profiles if needed (e.g., phone, address)
   - [ ] Customize the existing dashboard layout
   - [ ] Add domain-specific notifications
   - [ ] Extend the navigation menu


#### Key Routing Rules:
1. **`/` (root)** → Public homepage, no auth needed
2. **`/services`, `/about`, etc.** → Public pages, no auth needed  
3. **`/auth/*`** → Login/Register pages (redirects if already logged in)
4. **`/app/*`** → ALL pages here require authentication
5. **`/app/admin/*`** → Requires authentication + admin role
6. **`/api/*`** → API endpoints (auth handled per endpoint)


## 🤖 Claude Code Instructions

### Code Formatting (Essential Only):
- Use double quotes (") for strings
- Break long JSX into multiple lines
- Use `size-{n}` instead of `h-{n} w-{n}` classes
- Remove unused imports

### ES Module Rules (CRITICAL):
- **NEVER use `require()` or `require.main`** - This project uses ES modules
- Use `import` statements instead of `require()`
- For direct script execution check, use: `if (import.meta.url === \`file://\${process.argv[1]}\`) {}`
- **DO NOT** mix CommonJS and ES module syntax

### Data Flow Analysis (CRITICAL):
**BEFORE making ANY changes to data handling:**
1. **Trace the complete data flow**: API → API client → React Query → Component
2. **Verify actual response structure**: Check what `ApiResponses.success()` actually returns
3. **Check TypeScript types**: Ensure return types match actual API responses
4. **Test with real data**: Don't assume data structure - verify it

**⚠️ CRITICAL: API Response Data Extraction Pattern**

**Understanding the complete data flow:**

```typescript
// BACKEND (API Route):
const responseData = { services: [...] };
return ApiResponses.success(responseData);
// Returns: { success: true, data: { services: [...] }, timestamp, requestId }

// FRONTEND (Component with React Query):
const { data } = useQuery({
  queryFn: async () => {
    const response = await api.get<BaseResponse<GetServicesResponse>>("/services");
    return response.data;  // Extract .data from BaseResponse
  }
});

// `data` now contains: { services: [...] }
// Access services with: data?.services (NOT data?.data?.services)
```

**CORRECT Pattern:**
```typescript
// ✅ CORRECT
const { data } = useQuery({
  queryFn: async () => {
    const response = await api.get<BaseResponse<GetServicesResponse>>("/services");
    return response.data;  // Return the .data property
  }
});

const services = data?.services || [];  // Direct access
```

**WRONG Pattern:**
```typescript
// ❌ WRONG - Double .data access
const services = data?.data?.services || [];  // Incorrect!

// ❌ WRONG - Not extracting .data in queryFn
const { data } = useQuery({
  queryFn: async () => {
    const response = await api.get("/services");
    return response;  // Missing .data extraction
  }
});
```

**Rule:** Always extract `response.data` in the `queryFn`, then access fields directly on the `data` object.

**Never assume data structure - always verify the complete chain.**

### Component Interface Verification (CRITICAL):
**BEFORE using ANY component:**
1. **Read the component file** to understand its props interface
2. **Check required vs optional properties**
3. **Verify types match exactly** - no assumptions about what types are accepted
4. **Test with TypeScript** - if there's a type error, the interface is wrong

**MANDATORY PROCESS:**
1. Read component → Understand interface → Use correctly
2. Never assume prop types or optional properties
3. Always check existing usage patterns in the codebase

### HOW TO USE THIS TEMPLATE

When a user asks you to build something with Next.js:
1. **START** with this template as your foundation
2. **DETERMINE** if it's a website or application (see decision tree below)
3. **BUILD** on top of the existing structure - DO NOT rebuild auth, users, or database
4. **FOLLOW** the patterns demonstrated in the template

### 🎯 DECISION TREE: Website vs Application

When user asks you to build something, determine which type:

**It's an APPLICATION if:**
- It's a dashboard, admin panel, or SaaS tool
- Users need to log in to use main features
- It involves complex state management
- Examples: Kanban board, project manager, CRM, analytics dashboard

**It's a WEBSITE if:**
- It's primarily informational/marketing
- Most content is publicly accessible
- Login is optional or for small sections
- Examples: Company site, portfolio, restaurant, hair salon

### For APPLICATIONS:
- Main functionality goes in `/app/app/` (protected)
- Homepage (`/app/page.tsx`) becomes a landing page for the app
- **REMOVE or REPURPOSE** `/about`, `/services`, `/contact` pages
- Create feature modules in `/features/`
- Use complex state management (React Query, Zustand)

### For WEBSITES:
- Create separate public pages (`/about`, `/services`, etc.)
- DO NOT put everything in one page.tsx
- USE the section components provided
- Keep it simple and SEO-friendly

