# Library Management System

**Power Learn Project (PLP)** – Full-Stack Software Engineering  
**#1MillionDevs4Africa**

NestJS + Prisma + PostgreSQL backend for a community library catalog.

---

## Week 2 – Complete Book API, Auth & Authorization

### Features
- Full CRUD for **Genre** and **Book**
- Search (title/author), filter by genre, and pagination on `GET /books`
- DTO validation with `class-validator`
- Global `ValidationPipe` (`whitelist: true`)
- Register / Login with **bcrypt** password hashing
- JWT authentication (`JwtStrategy` + `JwtAuthGuard`)
- Role-based authorization (`@Roles` + `RolesGuard`) – only `LIBRARIAN` can mutate catalog
- CORS enabled
- Stretch: `GET /users/profile`

---

## Getting Started

```bash
cd api
cp .env.example .env
# Add your real DATABASE_URL and a strong JWT_SECRET

npm install
npx prisma migrate dev --name init
npm run seed

npm run start:dev
```

API runs at `http://localhost:3000`

### Seed Users
| Email | Password | Role |
|-------|----------|------|
| librarian@library.com | password123 | LIBRARIAN |
| patron@library.com | password123 | PATRON |

---

## Postman
Import `docs/postman_collection.json`.  
Run **Login (Librarian)** first – it automatically saves the token for protected routes.

---

## Schema Decisions
Book references Genre via a foreign key (`genreId`) so genre data lives in one place, can be updated once, and keeps referential integrity. Embedding the genre name on every book would create duplication and make renames painful.

---

**Power Learn Project**  
Building Africa’s next generation of developers.  
**#1MillionDevs4Africa**
