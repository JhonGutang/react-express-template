# AGENTS.MD

## System Overview

This is a **React-Express Monorepo Template** designed to provide a production-ready foundation for full-stack TypeScript applications. The template follows modern best practices and architectural patterns to ensure scalability, maintainability, and developer productivity.

### Technology Stack

**Frontend:**
- React 19 with TypeScript
- React Router for client-side routing
- Axios for HTTP requests
- shadcn/ui component library (built on Radix UI + Tailwind CSS)
- Vite 7 for fast development and optimized builds

**Backend:**
- Express with TypeScript
- Prisma ORM with SQLite database
- Jest + Supertest for testing
- Layered architecture pattern

**Monorepo Infrastructure:**
- pnpm workspace for package management
- Turborepo for build orchestration and caching
- GitHub Actions for CI/CD
- VSCode workspace configuration

## Architecture

### Backend Architecture (Layered Pattern)

The backend follows a strict layered architecture to separate concerns and improve testability:

```
┌─────────────────────────────────────┐
│         Routes Layer                │  ← HTTP routing and endpoint definitions
├─────────────────────────────────────┤
│       Controllers Layer             │  ← Request/response handling, validation
├─────────────────────────────────────┤
│        Services Layer               │  ← Business logic and orchestration
├─────────────────────────────────────┤
│      Repositories Layer             │  ← Data access and persistence
├─────────────────────────────────────┤
│         Database (Prisma)           │  ← SQLite with Prisma ORM
└─────────────────────────────────────┘
```

**Layer Responsibilities:**

1. **Routes** (`src/routes/`): Define API endpoints and map them to controller methods
2. **Controllers** (`src/controllers/`): Handle HTTP requests, validate input, format responses
3. **Services** (`src/services/`): Implement business logic, coordinate between repositories
4. **Repositories** (`src/repositories/`): Interact with database through Prisma, handle data operations

### Frontend Architecture (Component-Based)

The frontend follows a component-based architecture with clear separation of concerns:

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui base components
│   └── [features]/     # Feature-specific components
├── services/           # API service layer
├── lib/                # Utilities and configurations
├── types/              # Centralized TypeScript types
└── App.tsx             # Main application component
```

**Key Principles:**

- **Centralized Types**: All TypeScript interfaces are defined in `src/types/` to ensure consistency
- **Service Layer**: API calls are abstracted into service modules for reusability
- **Component Composition**: Build complex UIs from smaller, reusable components
- **Type Safety**: Strict TypeScript configuration throughout

## Coding Style

### General Guidelines

1. **TypeScript First**: All code must be written in TypeScript with strict mode enabled
2. **Explicit Types**: Avoid `any` types; use proper interfaces and type definitions
3. **Functional Components**: Use React functional components with hooks
4. **Async/Await**: Prefer async/await over promise chains for better readability
5. **Error Handling**: Always handle errors gracefully with try-catch blocks
6. **Naming Conventions**:
   - **Files**: Use camelCase for utilities, PascalCase for components
   - **Variables**: camelCase for variables and functions
   - **Classes**: PascalCase for classes and interfaces
   - **Constants**: UPPER_SNAKE_CASE for constants

### Code Organization

**Backend:**
```typescript
// ✅ Good: Clear separation of concerns
export class UserService {
  async createUser(data: CreateUserDto) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    return userRepository.create(data);
  }
}

// ❌ Bad: Business logic in controller
export class UserController {
  async create(req: Request, res: Response) {
    const user = await prisma.user.create({ data: req.body }); // Direct DB access
    res.json(user);
  }
}
```

**Frontend:**
```typescript
// ✅ Good: Service abstraction
const users = await userService.getAll();

// ❌ Bad: Direct API calls in components
const response = await axios.get('/api/users');
```

### Import Organization

Organize imports in the following order:
1. External dependencies (React, third-party libraries)
2. Internal modules (services, utilities)
3. Types and interfaces
4. Styles

```typescript
// External
import { useState, useEffect } from 'react';
import axios from 'axios';

// Internal
import { userService } from '@/services/userService';
import { cn } from '@/lib/utils';

// Types
import { User, CreateUserDto } from '@/types';

// Styles
import './styles.css';
```

## Strict Rulings

### 🚫 NEVER

1. **Never bypass the layered architecture** - Controllers must not access repositories directly
2. **Never use `any` type** - Always define proper types or use `unknown` with type guards
3. **Never commit sensitive data** - API keys, passwords, or tokens must be in `.env` files
4. **Never skip error handling** - All async operations must have try-catch blocks
5. **Never mutate props** - React components should treat props as immutable
6. **Never use inline styles** - Use Tailwind CSS classes or CSS modules
7. **Never skip tests** - All new features must include appropriate tests

### ✅ ALWAYS

1. **Always use TypeScript** - No JavaScript files in the codebase
2. **Always validate input** - Validate all user input at the controller level
3. **Always use Prisma for database operations** - No raw SQL queries
4. **Always use the service layer** - Business logic belongs in services, not controllers
5. **Always use centralized types** - Define types in `src/types/` and import them
6. **Always use semantic HTML** - Use appropriate HTML elements for accessibility
7. **Always run tests before committing** - Ensure all tests pass with `pnpm turbo test`
8. **Always use meaningful commit messages** - Follow conventional commits format

### Database Operations

```typescript
// ✅ Good: Use repository pattern
await userRepository.create(userData);

// ❌ Bad: Direct Prisma access outside repositories
await prisma.user.create({ data: userData });
```

### API Responses

All API responses must follow the standard format:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
```

### Component Structure

```typescript
// ✅ Good: Clear, organized component
export function UserCard({ user }: { user: User }) {
  const [isEditing, setIsEditing] = useState(false);
  
  const handleEdit = () => {
    setIsEditing(true);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>{user.name}</CardTitle>
      </CardHeader>
    </Card>
  );
}

// ❌ Bad: Inline everything, no types
export function UserCard(props) {
  return <div onClick={() => alert(props.user.name)}>{props.user.name}</div>;
}
```

## Development Workflow

1. **Install dependencies**: `pnpm install`
2. **Generate Prisma client**: `cd apps/backend && pnpm db:generate`
3. **Push database schema**: `cd apps/backend && pnpm db:push`
4. **Start development**: `pnpm dev` (runs both frontend and backend)
5. **Run tests**: `pnpm turbo test`
6. **Build for production**: `pnpm turbo build`

## Testing Guidelines

- **Unit Tests**: Test individual functions and services in isolation
- **Integration Tests**: Test API endpoints with Supertest
- **Health Checks**: The `/health` endpoint validates both server readiness and database connectivity (via Prisma queries).
- **Test Coverage**: Aim for >80% coverage on critical business logic
- **Test Naming**: Use descriptive test names that explain the scenario

```typescript
// ✅ Good test name
it('should return 400 when creating user with duplicate email', async () => {
  // test implementation
});

// ❌ Bad test name
it('test user creation', async () => {
  // test implementation
});
```

## Performance Considerations

1. **Use Turborepo caching** - Leverage build caching for faster CI/CD
2. **Optimize database queries** - Use Prisma's query optimization features
3. **Lazy load components** - Use React.lazy() for code splitting when appropriate
4. **Minimize bundle size** - Avoid importing entire libraries when only using specific functions

## Security Best Practices

1. **Environment Variables**: Store sensitive data in `.env` files (never commit these)
2. **Input Validation**: Validate and sanitize all user input
3. **CORS Configuration**: Configure CORS appropriately for production
4. **SQL Injection Prevention**: Use Prisma's parameterized queries (never raw SQL)
5. **Authentication**: Implement proper authentication when extending the template

---

## Documentation Structure

Detailed documentation for various aspects of the system is located in the `./docs` directory:
- `api.md`: API endpoints and response formats
- `database.md`: Database configuration and Prisma usage
- `testing.md`: Testing strategy and commands
- `ui-components.md`: shadcn/ui integration
- `scripts.md`: Comprehensive list of available pnpm commands
- `deployment.md`: CI/CD and production deployment guide
- `customization.md`: How to extend the template with new features

---

**Remember**: This template is designed to be a starting point. Extend it according to your project's specific needs while maintaining these architectural principles and coding standards. Check `README.md` for a quick overview and the `./docs` folder for technical details.
