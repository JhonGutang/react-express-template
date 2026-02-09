# Database Configuration

This template uses **SQLite** by default with Prisma ORM for simplicity and local development speed.

## Switching Database Engines

To switch to PostgreSQL, MySQL, or SQL Server:

1. Update `apps/backend/prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // or "mysql", "sqlserver"
  url      = env("DATABASE_URL")
}
```

2. Update the `.env` file in `apps/backend`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

3. Generate the client and run migrations:

```bash
cd apps/backend
pnpm db:generate
pnpm db:migrate
```

## Prisma Commands

- `pnpm db:generate`: Generates the Prisma Client based on your schema.
- `pnpm db:push`: Pushes the schema state to the database without creating a migration. Best for early development.
- `pnpm db:migrate`: Creates and runs a migration. Use this for production and shared development.
- `pnpm db:studio`: Opens a browser-based GUI to view and edit your data.
