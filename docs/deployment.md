# CI/CD & Deployment

## CI/CD (GitHub Actions)

The template includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that runs on pull requests to `main`:

- ✅ **Build**: Ensures both applications build successfully.
- ✅ **Lint**: Checks code style and quality.
- ✅ **Type Check**: Verifies TypeScript types.
- ✅ **Test**: Runs the test suite via Turborepo.

## Deployment

### Backend

1. **Build**:
   ```bash
   cd apps/backend
   pnpm build
   ```
2. **Setup Env**: Set your production environment variables (PORT, DATABASE_URL, etc.).
3. **Migrate**: Run `pnpm db:migrate` on your production database.
4. **Start**: `pnpm start`

### Frontend

1. **Build**:
   ```bash
   cd apps/frontend
   pnpm build
   ```
2. **Serve**: Deploy the contents of the `dist/` directory to any static file hosting service (Vercel, Netlify, Cloudflare Pages, S3, etc.).
3. **API Proxy**: Ensure `VITE_API_URL` points to your production backend.
