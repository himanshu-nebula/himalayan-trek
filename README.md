# Next.js Fullstack Application Template

A production-ready Next.js 14 template with integrated Supabase database, authentication, and best practices from Bulletproof React.

## Features

- 🚀 **Next.js 14** with App Router
- 🗄️ **Supabase Database** - Fully managed PostgreSQL database, authentication, and storage
- 🔐 **Authentication** - JWT-based auth with secure sessions
- 🎨 **Tailwind CSS** - Utility-first CSS with custom design system
- 🧩 **Component Library** - Pre-built UI components based on Radix UI
- 📝 **TypeScript** - Full type safety
- 🧪 **Testing** - Vitest for unit tests, Playwright for E2E
- 📖 **Storybook** - Component documentation and development

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm, npm, or yarn

### Installation

```bash
# Clone or use this template
cp .env.example .env.local

# Install dependencies
npm install
# or
pnpm install
# or
yarn install
```

### Development

```bash
# Start the development server
npm run dev
# or
pnpm dev
# or
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Database Setup

The Supabase database migrations should be applied via CLI.

```bash
npm run db:seed
```

Sample credentials after seeding:
- Admin: `admin@example.com` / `password123`
- User: `john.doe@example.com` / `password123`

## Project Structure

- `/src/app` - Next.js App Router pages and API routes
- `/src/components` - Reusable UI components
- `/src/features` - Feature-specific modules
- `/src/lib` - Core libraries (database, auth, API client)
- `/src/types` - TypeScript type definitions
- `/src/utils` - Utility functions

## API Routes

All API endpoints are available at `/api/*`:

- `/api/auth/register` - User registration
- `/api/auth/login` - User login
- `/api/auth/logout` - User logout
- `/api/auth/me` - Get current user
- `/api/users` - User management
- `/api/discussions` - Discussions CRUD
- `/api/discussions/[id]/comments` - Comments

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test-e2e` - Run E2E tests
- `npm run db:seed` - Seed database with sample data
- `npm run db:reset` - Reset and re-seed database
- `npm run storybook` - Start Storybook
- `npm run generate` - Generate new components with Plop

## Environment Variables

See `.env.example` for required environment variables:

```env
# Application
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-instance.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SUPABASE_SCHEMA=public
SUPABASE_SCHEMA=public
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase
- **Authentication**: JWT with HTTP-only cookies
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **State Management**: Zustand + React Query
- **Testing**: Vitest + Playwright
- **Documentation**: Storybook

## License

MITtation**: Storybook

## License

MIT