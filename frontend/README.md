# Notice-to-Action

A modern B2B SaaS platform for education compliance management.

## Features

- 🎨 Modern landing page with smooth animations
- 🔐 Authentication with NextAuth (Google OAuth + Credentials)
- 👥 Role-based access control (SUPER_ADMIN, ADMIN, STUDENT, STAFF, DEPARTMENT_HEAD)
- 🛠️ Superadmin dashboard for user management
- 💾 Prisma ORM with PostgreSQL
- 🎭 Custom cursor follower and smooth scrolling

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Google OAuth credentials (optional)

### Installation

1. Clone the repository

2. Install dependencies:

```bash
yarn install
```

3. Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

4. Set up the database:

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init
```

5. Create a superadmin user manually in your database or via Prisma Studio:

```bash
npx prisma studio
```

Set a user's role to `SUPER_ADMIN` to access the admin dashboard.

6. Run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

## Pages

- `/` - Landing page
- `/login` - Login page (credentials or Google)
- `/dashboard` - User dashboard (requires authentication)
- `/admin/users` - Search users and change roles (SUPER_ADMIN only)
- `/admin/all-users` - View all users (SUPER_ADMIN only)

## User Roles

- **SUPER_ADMIN**: Full access to user management
- **ADMIN**: Administrative access
- **STUDENT**: Default role for new signups
- **STAFF**: Staff member access
- **DEPARTMENT_HEAD**: Department head access

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
