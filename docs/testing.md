# Testing

## Run All Tests

Runs all tests across the monorepo using Turborepo.

```bash
pnpm turbo test
```

## Run Backend Tests Only

```bash
pnpm turbo test --filter=backend
```

## Run Tests in Watch Mode

```bash
cd apps/backend
pnpm test:watch
```

## Testing Philosophy

- **Integration Tests**: We prioritize integration tests using Supertest to ensure the API layers work together correctly.
- **Database**: Integration tests use the configured database (SQLite by default).
- **Clean State**: Tests are designed to clean up after themselves, ensuring a consistent state for subsequent runs.
