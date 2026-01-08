# 🚀 Planexa - Project Management Platform

A modern Jira-like project management tool built with Next.js 16, Prisma, and Clerk authentication.

## ⚠️ SECURITY WARNING

**CRITICAL:** Before deploying or sharing this repository:
1. **NEVER commit `.env` files** - They contain sensitive credentials
2. **Rotate all credentials** if `.env` was previously committed
3. Use `.env.example` as a template and create your own `.env.local`
4. Check Git history for leaked secrets and remove them

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.1 (App Router)
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** Clerk
- **UI:** Tailwind CSS v4, Radix UI
- **Drag & Drop:** @hello-pangea/dnd
- **Forms:** React Hook Form + Zod

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database (Neon, Supabase, or local)
- Clerk account for authentication

## 🚀 Getting Started

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd planexa
npm install
```

### 2. Environment Setup

Copy the example environment file:

```bash
cp .env.example .env
```

Fill in your actual credentials in `.env`:
- Get Clerk keys from [clerk.com](https://clerk.com)
- Get database URL from your PostgreSQL provider

### 3. Database Setup

```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
planexa/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (main)/            # Main application pages
│   └── api/               # API routes (if any)
├── actions/               # Server Actions
│   ├── issues.ts          # Issue CRUD operations
│   ├── projects.ts        # Project management
│   ├── sprint.ts          # Sprint operations
│   └── organization.ts    # Organization queries
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── ...               # Feature components
├── lib/                  # Utilities and configurations
├── prisma/               # Database schema and migrations
├── hooks/                # Custom React hooks
└── public/               # Static assets
```

## 🔐 Security Best Practices

### Environment Variables

**NEVER commit these files:**
- `.env`
- `.env.local`
- `.env.production`
- Any file containing credentials

**Always use `.env.example`** as a template without real credentials.

### Before Production Deployment

- [ ] Rotate all API keys and secrets
- [ ] Enable CORS restrictions
- [ ] Set up rate limiting
- [ ] Configure CSP headers in `next.config.ts`
- [ ] Enable HTTPS only
- [ ] Set up error monitoring (Sentry)
- [ ] Configure database backups

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub (ensure `.env` is NOT committed)
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables Needed:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
DATABASE_URL
NEXT_PUBLIC_CLERK_SIGN_IN_URL
NEXT_PUBLIC_CLERK_SIGN_UP_URL
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint
```

## 📝 Features

- ✅ Organization-based multi-tenancy
- ✅ Project management with custom keys
- ✅ Sprint planning and tracking
- ✅ Kanban board with drag & drop
- ✅ Issue creation and management
- ✅ Role-based access control
- ✅ Real-time updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## ⚠️ Known Issues & Limitations

- No real-time collaboration yet
- Missing automated tests
- No file attachments
- No notifications system
- Pagination not implemented on all lists

## 📄 License

This project is private and proprietary.

## 🆘 Support

For issues and questions, please open a GitHub issue.

---

## 🔧 Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx prisma studio    # Open Prisma Studio
npx prisma generate  # Generate Prisma Client
npx prisma db push   # Push schema to database
npx prisma migrate dev  # Create and apply migration
```

## 🎨 UI Components

Built with:
- **Radix UI** - Accessible component primitives
- **Tailwind CSS v4** - Utility-first styling
- **Lucide Icons** - Beautiful icon set
- **React Hook Form** - Form state management
- **Zod** - Schema validation

---

**Built with ❤️ using Next.js**
