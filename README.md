# Finance Dashboard

A role-based finance management system built with Node.js, Express, PostgreSQL, and EJS.

## Tech Stack

- **Backend:** Node.js, Express 5
- **Database:** PostgreSQL
- **Auth:** JWT via cookies
- **Views:** EJS templating

## Prerequisites

- Node.js v18+
- PostgreSQL

## Setup

1. Clone the repository
```bash
git clone https://github.com/Koushik-26/finance-dashboard.git
cd finance-dashboard-Zorvyn
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file
```bash
cp .env.example .env
```
Fill in your PostgreSQL credentials in `.env`

4. Create the database
```bash
psql -U postgres
CREATE DATABASE finance_dashboard;
\q
```

5. Run schema
```bash
psql -U postgres -d finance_dashboard -f schema.sql
```

6. Seed sample data
```bash
npm run seed
```

7. Start the server
```bash
npm run dev
```

Visit `http://localhost:3000`

## Test Accounts

All accounts use password: `Test@1234`

| Role | Email |
|------|-------|
| Admin | admin@test.com |
| Analyst | analyst@test.com |
| Viewer | viewer@test.com |

## Roles and Permissions

| Action | Viewer | Analyst | Admin |
|--------|--------|---------|-------|
| View dashboard | ✅ | ✅ | ✅ |
| View records | ✅ | ✅ | ✅ |
| Create records | ❌ | ✅ | ✅ |
| Edit records | ❌ | ✅ | ✅ |
| Delete records | ❌ | ❌ | ✅ |
| Manage users | ❌ | ❌ | ✅ |

## API Routes

| Method | Route | Access |
|--------|-------|--------|
| GET | /auth/login | Public |
| POST | /auth/register | Public |
| POST | /auth/login | Public |
| POST | /auth/logout | Authenticated |
| GET | /dashboard | All roles |
| GET | /records | All roles |
| GET | /records/new | Analyst, Admin |
| POST | /records | Analyst, Admin |
| GET | /records/:id/edit | Analyst, Admin |
| POST | /records/:id/edit | Analyst, Admin |
| POST | /records/:id/delete | Admin |
| GET | /admin/users | Admin |
| POST | /admin/users/:id/role | Admin |
| POST | /admin/users/:id/status | Admin |

## Assumptions

- Role selection is available at registration for demo purposes. In production this would be admin-controlled.
- Soft delete is used for records — deleted records are hidden but not removed from the database.
- Analysts can edit any record, not just their own.
- JWT is stored in an httpOnly cookie for security.# finance-dashboard
