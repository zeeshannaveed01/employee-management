# Employee Management System

Add, view, update, delete, search and filter employees.
Stack: Next.js (React), Node.js, PostgreSQL, REST API.

## Setup
1. Install [Node.js](https://nodejs.org) 20 or newer.
2. Get a PostgreSQL database: a free one from [neon.tech](https://neon.tech), or a local install with a database named `employees`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`.
4. Run:

       npm install
       npm run db:setup
       npm run dev

5. Open http://localhost:3000. To test, keep it running and run `npm test` in a second terminal.

## Structure
    app/page.js          main screen
    app/api/employees/   REST endpoints (Node.js)
    components/          form and table
    lib/                 database, validation, error handling
    database/schema.sql  database schema
    tests/               CRUD tests

## API
| Method | URL | Action |
|---|---|---|
| GET | /api/employees?search=&department= | list, search, filter |
| POST | /api/employees | add |
| GET | /api/employees/:id | view one |
| PUT | /api/employees/:id | update |
| DELETE | /api/employees/:id | delete |

Status codes: 400 invalid input, 404 not found, 409 duplicate email, 500 server error.

## Limitations
No login or pagination.
