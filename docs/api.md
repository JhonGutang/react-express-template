# API Documentation

## Base URL

```
http://localhost:8000/api
```

## Endpoints

### Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "status": "up",
  "timestamp": "2024-03-24T12:00:00.000Z",
  "uptime": 123.45,
  "db": "connected",
  "environment": "development"
}
```

This endpoint verifies:
- ✅ Server is running
- ✅ Database connectivity (runs a query via Prisma)
- ✅ System metrics (uptime, environment)

The frontend includes a real-time monitor at `/health`.

### Users

#### Get All Users

```http
GET /api/users
```

#### Get User by ID

```http
GET /api/users/:id
```

#### Create User

```http
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

#### Update User

```http
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

#### Delete User

```http
DELETE /api/users/:id
```

## API Response Format

All API responses follow this structure:

```typescript
{
  "success": boolean,
  "data": T | undefined,
  "message": string | undefined,
  "error": string | undefined
}
```
