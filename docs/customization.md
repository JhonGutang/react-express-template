# Customization Guide

## Adding New API Endpoints

To extend the backend with new functionality, follow the established layered pattern:

1. **Prisma Schema**: Update `apps/backend/prisma/schema.prisma` with new models if needed, then run `pnpm db:generate` and `pnpm db:push`.
2. **Repository**: Create a new repository in `apps/backend/src/repositories/` for data access.
3. **Service**: Create a service in `apps/backend/src/services/` for business logic.
4. **Controller**: Create a controller in `apps/backend/src/controllers/` to handle requests.
5. **Routes**: Define the endpoints in `apps/backend/src/routes/[feature].routes.ts` and register them in `src/routes/index.ts`.

## Adding New Frontend Pages

1. **Page/Component**: Create your view in `apps/frontend/src/components/`.
2. **Routing**: Add a new `<Route />` in `apps/frontend/src/App.tsx`.
3. **Styles**: Use Tailwind CSS classes.
4. **Data Fetching**: Add necessary methods to `apps/frontend/src/services/` and use them in your components.
5. **Types**: Add any new interfaces to `apps/frontend/src/types/index.ts`.
