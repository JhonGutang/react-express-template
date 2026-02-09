# Available Scripts

## Root Level

| Command           | Description                                         |
| ----------------- | --------------------------------------------------- |
| `pnpm dev`        | Start both frontend and backend in development mode |
| `pnpm build`      | Build all packages for production                   |
| `pnpm test`       | Run all tests across the monorepo                   |
| `pnpm lint`       | Lint all packages                                   |
| `pnpm type-check` | Type check all packages                             |
| `pnpm clean`      | Clean all build artifacts                           |

## Backend (`apps/backend`)

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `pnpm dev`         | Start development server with hot reload |
| `pnpm build`       | Build for production                     |
| `pnpm start`       | Start production server                  |
| `pnpm test`        | Run tests                                |
| `pnpm lint`        | Lint code                                |
| `pnpm db:generate` | Generate Prisma client                   |
| `pnpm db:push`     | Push schema changes to database          |
| `pnpm db:migrate`  | Run database migrations                  |
| `pnpm db:studio`   | Open Prisma Studio                       |

## Frontend (`apps/frontend`)

| Command           | Description                 |
| ----------------- | --------------------------- |
| `pnpm dev`        | Start development server    |
| `pnpm build`      | Build for production        |
| `pnpm preview`    | Preview production build    |
| `pnpm lint`       | Lint code                   |
| `pnpm type-check` | Type check without emitting |
