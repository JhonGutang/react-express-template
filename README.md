# React-Express Monorepo Template

A production-ready, full-stack TypeScript monorepo template featuring React on the frontend and Express on the backend, with modern tooling and best practices built-in.

## 📖 Overview

This template provides a robust foundation for building modern web applications. It leverages a monorepo structure with **pnpm workspaces** and **Turborepo** for optimized development and builds. The stack includes React 19, Express, Prisma ORM, and shadcn/ui.

## 🏗️ Architecture

The project follows a clean, modular architecture:

### Backend (Layered Architecture)
- **Routes Layer**: Endpoint definitions.
- **Controllers Layer**: Request validation and response handling.
- **Services Layer**: Core business logic.
- **Repositories Layer**: Data access via Prisma.

### Frontend (Component-Based)
- Built with React 19 and Vite 7.
- Fully typed with TypeScript.
- Styled with Tailwind CSS and modular UI components via shadcn/ui.

## 🏁 How to Use It

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Set Up Environment
Copy `.env.example` to `.env` in both `apps/backend` and `apps/frontend`.

### 3. Initialize Database (backend)
```bash
cd apps/backend
pnpm db:push
```

### 4. Run Development Servers
From the root:
```bash
pnpm dev
```
- **Backend**: http://localhost:8000
- **Frontend**: http://localhost:3000

## 🛠️ Tools Used

| Frontend | Backend | Dev & CI/CD |
| :--- | :--- | :--- |
| **React 19** | **Express** | **Turborepo** |
| **Vite 7** | **Prisma ORM** | **pnpm Workspaces** |
| **React Router** | **SQLite** | **GitHub Actions** |
| **shadcn/ui** | **Jest / Supertest** | **ESLint / Prettier** |
| **Tailwind CSS** | **TypeScript** | **TypeScript** |

---

## 📚 Detailed Documentation

For more depth on specific topics, check the files in the `./docs` directory:

- [📡 API Guide](./docs/api.md)
- [🗄️ Database Management](./docs/database.md)
- [🧪 Testing Strategy](./docs/testing.md)
- [🎨 UI Components](./docs/ui-components.md)
- [🔨 Available Scripts](./docs/scripts.md)
- [🔄 CI/CD & Deployment](./docs/deployment.md)
- [🛠️ Customization Guide](./docs/customization.md)

---
**Built with ❤️ using modern web technologies**
