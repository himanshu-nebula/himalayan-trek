# Next.js Template Guide for LLM Code Generation

## Overview
This is a production-ready Next.js 14 fullstack template designed for building modern applications with an integrated database, authentication system, and comprehensive UI components. It follows best practices from Bulletproof React and provides everything needed for a complete application out of the box.

## ⚠️ CRITICAL: Create Database Tables FIRST

**Before writing ANY API routes, you MUST create your database tables using `exec_sql` RPC.**

The database connection is configured but domain tables (boards, products, etc.) do NOT exist yet. Create a setup route and call it before building anything else. See section "1. Creating Tables" below for the full pattern.

### ✅ What's Already Working
- **Full Authentication System**: User registration, login, logout, and session management are fully implemented
- **Database**: Supabase (PostgreSQL) connection configured — **domain tables must be created via `exec_sql` RPC**
- **API Routes**: Complete CRUD operations for users, teams, discussions, and comments
- **Protected Routes**: Authentication middleware and route protection
- **UI Components**: Full component library based on Radix UI and Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **State Management**: React Query setup for API calls

## Architecture

### Single Server Architecture
- **One Next.js server** handles both frontend and API routes
- **No separate backend needed** - API routes are built into Next.js
- **No mock server** - All data is real and persisted
- Run with `npm run dev` - everything starts on port 3000

## Project Structure

```
nextjs-template/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # Backend API routes
│   │   │   ├── auth/           # Authentication endpoints (✅ login, register, logout, me)
│   │   │   ├── users/          # User management (✅ CRUD operations)
│   │   │   ├── discussions/    # Discussion threads (✅ CRUD operations)
│   │   │   └── debug/          # Debug endpoints
│   │   ├── app/                # Protected app routes (dashboard)
│   │   ├── auth/               # Authentication pages
│   │   └── public/             # Public pages
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # Base UI components
│   │   ├── layouts/            # Layout components
│   │   └── errors/             # Error boundaries
│   ├── features/               # Feature-specific modules
│   │   ├── auth/               # Authentication logic
│   │   ├── discussions/        # Discussion features
│   │   ├── comments/           # Comments system
│   │   ├── teams/              # Teams management
│   │   └── users/              # User management
│   ├── lib/                    # Core libraries
│   │   ├── db/                 # Database utilities
│   │   │   ├── index.ts        # Main DB exports
│   │   │   ├── index.server.ts # Server-side DB implementation
│   │   │   └── seed.ts         # Database seeding
│   │   ├── api-client.ts       # Frontend API client
│   │   ├── auth.tsx            # Auth context & hooks
│   │   └── react-query.ts      # React Query config
│   ├── hooks/                  # Custom React hooks
│   ├── styles/                 # Global styles
│   ├── testing/                # Test utilities
│   ├── types/                  # TypeScript types
│   └── utils/                  # Utility functions
├── public/                     # Static assets
├── e2e/                        # End-to-end tests
└── generators/                 # Code generators (Plop)
```

## Key Technologies

### Core Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript (strict mode)
- **Database**: Supabase (Embedded PostgreSQL)
- **Authentication**: JWT tokens with HTTP-only cookies
- **Styling**: Tailwind CSS with CSS variables
- **UI Components**: Custom components built on Radix UI
- **State Management**: Zustand + React Query (Tanstack Query)

### Development Tools
- **Testing**: Vitest (unit), Playwright (E2E)
- **Code Generation**: Plop for scaffolding
- **Linting**: ESLint with Next.js config
- **Formatting**: Prettier
- **Git Hooks**: Husky with lint-staged
- **Documentation**: Storybook

## Database Setup

### Supabase Integration
Supabase provides a fully managed PostgreSQL database, authentication, and storage.

- **Schema pre-provisioned**: Your project's isolated database schema is created automatically by the platform. You must create tables using `exec_sql` RPC (see "Creating Tables" section below)
- **PostgreSQL compatible**: Can migrate to real PostgreSQL for production

### Database Schema
```sql
- teams (id, name, description, timestamps)
- users (id, email, names, password_hash, team_id, role, bio, timestamps)  
- sessions (id, user_id, token, expires_at, timestamp)
- discussions (id, title, body, author_id, team_id, is_public, timestamps)
- comments (id, body, author_id, discussion_id, timestamps)
```

### Database Commands
```bash
# Seed database with sample data
npm run db:seed

# Reset database (delete and re-seed)
npm run db:reset
```

### Sample Credentials (after seeding)
- Admin: `admin@example.com` / `password123`
- Users: `john.doe@example.com` / `password123`

## File Conventions

### Page Structure (App Router)
```typescript
// src/app/[route]/page.tsx
export default async function PageName() {
  // Server component by default
  return <div>Page content</div>;
}

// src/app/[route]/layout.tsx
export default function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
```

### API Routes
```typescript
// src/app/api/[endpoint]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data } = await supabase.from('table').select('*');
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const supabase = await createClient();
  const { data: result } = await supabase.from('table').insert({ col: body.value }).select().single();
  return NextResponse.json(result, { status: 201 });
}
```

### Component Structure
```typescript
// src/components/ui/[component]/[component].tsx
import { cn } from '@/utils/cn';

export interface ComponentProps {
  className?: string;
  // other props
}

export const Component = ({ className, ...props }: ComponentProps) => {
  return (
    <div className={cn('base-classes', className)}>
      Content
    </div>
  );
};

// src/components/ui/[component]/index.ts
export * from './component';
```

### Feature Module Structure
```typescript
// src/features/[feature]/api/[action].ts
import { api } from '@/lib/api-client';

export const actionName = async (data: Type) => {
  return api.post<ReturnType>('/endpoint', data);
};

// src/features/[feature]/components/[component].tsx
'use client'; // Only if using hooks/interactivity

import { useMutation } from '@tanstack/react-query';
import { actionName } from '../api/action';

export const FeatureComponent = () => {
  const mutation = useMutation({
    mutationFn: actionName,
  });
  
  return <div>Component</div>;
};
```

## Supabase Platform Guide

Supabase is NOT just a database — it's a full backend platform providing **Auth**, **Database**, **Storage**, and **Realtime**. All of these are pre-configured in this template.

### Supabase Client: Server vs Browser

**CRITICAL: Use the correct client for the context.**

| Context | Import | Why |
|---------|--------|-----|
| API Routes (`route.ts`) | `import { createClient } from '@/utils/supabase/server'` | Needs cookie access for auth session |
| Server Components | `import { createClient } from '@/utils/supabase/server'` | Same — server-side cookie handling |
| Client Components (`'use client'`) | `import { createClient } from '@/utils/supabase/client'` | Uses browser cookies directly |
| Middleware | Uses its own `createServerClient` — **don't touch** `src/utils/supabase/middleware.ts` | Special cookie handling for request/response |

```typescript
// Server-side (API routes, Server Components) — async because it reads cookies
const supabase = await createClient(); // from '@/utils/supabase/server'

// Client-side (Client Components) — synchronous
const supabase = createClient(); // from '@/utils/supabase/client'
```

### Middleware (Auth Session Refresh)

The root `middleware.ts` calls `updateSession()` on every request. This:
1. Refreshes the Supabase auth token (prevents expiry)
2. Redirects unauthenticated users from `/app/*` to `/auth/login`
3. Passes through `/auth/*`, `/api/*`, and public routes

**NEVER remove or modify `middleware.ts`** — auth will break without it.

### 1. Creating Tables

**IMPORTANT: You MUST create tables before using them.** Tables do NOT auto-create on first insert.

Use the `exec_sql` RPC function to run DDL (CREATE TABLE, ALTER TABLE, etc.) from your app code. Call this at app startup or in a setup API route:

```typescript
import { createClient } from '@/utils/supabase/server';

const supabase = await createClient();

// Create tables using exec_sql RPC
await supabase.rpc('exec_sql', {
  query: `
    CREATE TABLE IF NOT EXISTS boards (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_id UUID NOT NULL,
      title TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
});

// Create multiple tables — call exec_sql once per statement
await supabase.rpc('exec_sql', {
  query: `
    CREATE TABLE IF NOT EXISTS cards (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      board_id UUID REFERENCES boards(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      position INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
});
```

**Rules:**
- Use `CREATE TABLE IF NOT EXISTS` (idempotent — safe to run multiple times)
- One statement per `exec_sql` call
- The schema is automatically scoped — tables are created in your project's isolated schema
- Use `gen_random_uuid()` for UUID primary keys
- Add foreign keys with `ON DELETE CASCADE` where appropriate

### 2. Database Operations (CRUD)
Use the Supabase SDK for all database operations.

```typescript
import { createClient } from '@/utils/supabase/server';

const supabase = await createClient();

// Query multiple rows
const { data: users } = await supabase.from('users').select('*').eq('team_id', teamId);

// Query single row
const { data: user } = await supabase.from('users').select('*').eq('id', userId).single();

// Execute command (update)
await supabase.from('users').update({ updated_at: new Date().toISOString() }).eq('id', userId);

// Insert with RETURNING
const { data: newUser } = await supabase.from('users').insert({ email, name }).select().single();
```

### 3. Authentication Pattern (Already Implemented!)

**IMPORTANT**: Authentication is FULLY WORKING. You don't need to implement registration or login - they already exist at:
- `/api/auth/register` - User registration endpoint
- `/api/auth/login` - User login endpoint  
- `/api/auth/logout` - User logout endpoint
- `/api/auth/me` - Get current user endpoint
- `/auth/register` - Registration page
- `/auth/login` - Login page

Just use the existing authentication system for your features:
```typescript
// Check auth in API routes
const supabase = await createClient();
const { data: { user } } = await supabase.auth.getUser();

if (!user) {
  return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
}
```

### 4. Form Handling
```typescript
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export function FormComponent() {
  const form = useForm({
    resolver: zodResolver(schema),
  });
  
  const onSubmit = async (data: z.infer<typeof schema>) => {
    await api.post('/auth/login', data);
  };
  
  return (
    <Form form={form} onSubmit={form.handleSubmit(onSubmit)}>
      <Input {...form.register('email')} />
      <Button type="submit">Submit</Button>
    </Form>
  );
}
```

### 5. Error Handling
```typescript
// In API routes
try {
  const result = await someOperation();
  return NextResponse.json(result);
} catch (error) {
  console.error('Operation failed:', error);
  return NextResponse.json(
    { error: error instanceof Error ? error.message : 'Internal error' },
    { status: 500 }
  );
}
```

### 6. Storage (File Uploads)

A storage bucket is **pre-provisioned** — do NOT create buckets yourself.
Read the bucket name and path prefix from environment variables:

```typescript
// Storage configuration — read from env vars
const BUCKET = process.env.SUPABASE_STORAGE_BUCKET
  || process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET
  || 'uploads';
const PREFIX = process.env.SUPABASE_STORAGE_PREFIX
  || process.env.NEXT_PUBLIC_SUPABASE_STORAGE_PREFIX
  || '';

// Upload a file
const { data, error } = await supabase.storage
  .from(BUCKET)
  .upload(`${PREFIX}folder/${fileName}`, file, {
    contentType: file.type,
    upsert: false,
  });

// Get public URL
const { data: { publicUrl } } = supabase.storage
  .from(BUCKET)
  .getPublicUrl(`${PREFIX}folder/file.jpg`);

// Download / Delete / List — same pattern, always use BUCKET and PREFIX
```

**IMPORTANT:**
- NEVER call `createBucket()` — the bucket is pre-provisioned
- ALWAYS prefix paths with `PREFIX` for proper isolation
- The bucket is public — uploaded files are accessible via public URL

### 7. Realtime (Live Subscriptions)

Use Supabase Realtime for live data updates in Client Components:

```typescript
'use client';
import { createClient } from '@/utils/supabase/client';
import { useEffect } from 'react';

function LiveComponent() {
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase
      .channel('table-changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        (payload) => {
          console.log('Change received:', payload);
          // Handle INSERT, UPDATE, DELETE
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return <div>Live data here</div>;
}
```

**Realtime event types:** `INSERT`, `UPDATE`, `DELETE`, or `*` for all.

## CORS Configuration

The template includes built-in CORS support via middleware:

```typescript
// src/middleware.ts handles CORS for all /api/* routes
// Supports credentials and all common HTTP methods
// Works automatically - no configuration needed
```

## Environment Configuration

### Required Variables (.env.local)
```env
# Application
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_URL=http://localhost:3000

# Supabase (injected automatically in sandbox)
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-instance.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SUPABASE_SCHEMA=public
SUPABASE_SCHEMA=public
```

## Getting Started

### Quick Start
```bash
# 1. Copy environment variables
cp .env.example .env.local

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. (Optional) Seed database
npm run db:seed
```

The app will be available at http://localhost:3000

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

- `npm run storybook` - Start Storybook
- `npm run generate` - Generate component with Plop

## Best Practices for Code Generation

### DO:
1. **Use Server Components by default** - Only add `'use client'` when needed
2. **Use Supabase SDK in API routes** - Import from `@/utils/supabase/server`
3. **Follow existing patterns** - Check similar files for conventions
4. **Use TypeScript strictly** - Define all types
5. **Handle errors properly** - Try/catch in API routes
6. **Use path aliases** - `@/` instead of relative imports
7. **Export from index files** - Clean imports
8. **Validate with Zod** - For API inputs and forms
9. **Use prepared statements** - `$1, $2` in SQL queries
10. **Return proper HTTP status codes** - 201 for created, 404 for not found

### DON'T:
1. **Don't use `any` type** - Define proper types
2. **Don't skip validation** - Always validate inputs
3. **Don't expose sensitive data** - No passwords in responses
4. **Don't use SQL string concatenation** - Use parameterized queries
5. **Don't forget error handling** - Always handle edge cases
6. **Don't create unnecessary files** - Use existing structures
7. **Don't ignore TypeScript errors** - Fix them properly
8. **Don't hardcode secrets** - Use environment variables

## Common Tasks

### Adding a New Page
1. Create folder: `src/app/your-page/`
2. Add `page.tsx` with default export
3. Optionally add `layout.tsx` for custom layout
4. Update navigation if needed

### Adding a New API Endpoint
1. Create folder: `src/app/api/your-endpoint/`
2. Add `route.ts` with HTTP method exports (GET, POST, etc.)
3. Use Supabase client from `@/utils/supabase/server`
4. Add proper error handling and validation

### Adding a New Feature
1. Create folder: `src/features/your-feature/`
2. Add `api/` subfolder for API calls
3. Add `components/` for UI components
4. Export public API from index file

### Adding a UI Component
1. Run `npm run generate` or
2. Create manually in `src/components/ui/your-component/`
3. Include component file, index export, and optionally stories/tests

## Troubleshooting

### Database Issues
- **Supabase connection**: Verify your NEXT_PUBLIC_SUPABASE_URL and ANON_KEY

### CORS Issues
- The middleware handles CORS automatically
- Check that API calls use correct URL from env
- Cookies work on same domain (localhost) across ports

### Build Issues
- Clear `.next` folder and rebuild
- Update dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run check-types`

## Production Deployment

### Preparation
1. Configure Supabase environment variables for production
2. Configure `NEXT_PUBLIC_API_URL` for your domain
3. Ensure your Supabase instance is properly configured for production.

### Build and Deploy
```bash
npm run build
npm start
```

## Security Considerations

1. **Keep Keys Secure** - Never expose Service Role keys
2. **Validate all inputs** - Use Zod schemas
4. **Use HTTPS** - Required for secure cookies
5. **Sanitize outputs** - Prevent XSS attacks
6. **Rate limiting** - Add for production APIs
7. **SQL injection protection** - Always use parameterized queries

## Performance Tips

1. **Use Server Components** - Reduce client bundle
2. **Implement caching** - React Query handles client cache
3. **Add database indexes** - Already configured for common queries
4. **Paginate large lists** - Don't load all data at once
5. **Optimize images** - Use Next.js Image component
6. **Enable streaming** - For slow data fetches

This template provides a complete, production-ready foundation for building Next.js applications with real data persistence, authentication, and modern best practices.