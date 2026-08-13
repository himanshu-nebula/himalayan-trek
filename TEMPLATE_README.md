# Next.js Fullstack Template

This is a production-ready Next.js fullstack template based on Bulletproof React architecture.

## Features

- ✅ **Next.js 14** with App Router
- ✅ **API Routes** for backend functionality
- ✅ **Supabase** for database, authentication, and storage
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **React Query** for data fetching
- ✅ **Zustand** for state management
- ✅ **React Hook Form** with Zod validation
- ✅ **Authentication** ready (Supabase)
- ✅ **Testing** setup with Vitest and Playwright
- ✅ **Storybook** for component development
- ✅ **ESLint** and **Prettier** configured

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes (backend)
│   │   ├── auth/         # Authentication endpoints
│   │   ├── users/        # User CRUD operations
│   │   └── health/       # Health check endpoint
│   ├── app/              # Application pages
│   ├── auth/             # Auth pages
│   └── layout.tsx        # Root layout
├── components/            # Reusable UI components
├── features/             # Feature-based modules
│   ├── users/
│   ├── discussions/
│   └── teams/
├── lib/                  # Utilities and libraries
│   └── supabase/              # Database connection (Supabase)
├── hooks/               # Custom React hooks
├── styles/              # Global styles
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

## API Routes

The template includes the following API endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `GET /api/users/[id]` - Get user by ID
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user
- `GET /api/health` - Health check

## Database

Uses Supabase with the following tables:
- `users` - User accounts
- `sessions` - Authentication sessions
- `posts` - Sample content table

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-instance.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SUPABASE_SCHEMA=public
SUPABASE_SCHEMA=public
```

## Customization

When using this template:
1. Update the database schema in `src/lib/db/index.ts`
2. Modify API routes based on your requirements
3. Customize the UI components and pages
4. Update authentication logic as needed
5. Add your business logic to features/

## Production Considerations

- Configure Supabase for production scaling
- Implement proper authentication (consider NextAuth.js)
- Add rate limiting and security middleware
- Set up proper error tracking and monitoring
- Configure CDN for static assetsstatic assetsic assetsstatic assets