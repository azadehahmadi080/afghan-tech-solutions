# Afghan Tech Solutions Website

A full-stack company website for **Afghan Tech Solutions**, built with React, Node.js, Express, and PostgreSQL.

The website presents company services, projects, team information, and a contact form. Services, projects, team members, and contact messages are stored in the database.

## Features

- Modern responsive company website
- Home, About, Services, Projects, and Contact pages
- REST API for website content
- PostgreSQL database support
- Contact form submissions saved to the database
- Frontend API proxy for local development
- Production-ready environment variable setup

## Tech Stack

**Frontend**
- React 18
- React Router
- Bootstrap 5
- React Bootstrap
- Bootstrap Icons
- Vite

**Backend**
- Node.js
- Express
- PostgreSQL
- `pg`
- `dotenv`

## Project Structure

```text
company-website/
├── backend/
│   ├── data/                  # Seed data used for initial database setup
│   ├── routes/                # API route handlers
│   ├── scripts/
│   │   └── setup-postgres.js  # Creates tables and seeds PostgreSQL
│   ├── db.js                  # Database adapter
│   ├── schema.sql             # PostgreSQL table schema
│   ├── server.js              # Express server
│   ├── .env.example           # Example backend environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Local Setup

Install dependencies:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Create the backend environment file:

```bash
cd ../backend
cp .env.example .env
```

Update `backend/.env` with your PostgreSQL connection:

```env
DATABASE_URL=postgres://ats_user:YOUR_PASSWORD@localhost:5432/company_website
PORT=5000
```

Create database tables and seed starter content:

```bash
npm run db:setup
```

Start the backend:

```bash
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Local URLs:

```text
Frontend: http://127.0.0.1:3000
Backend:  http://127.0.0.1:5000
```

## Database Tables

The PostgreSQL setup creates:

- `services`
- `projects`
- `team_members`
- `contact_messages`

Contact form submissions are saved in `contact_messages`.

## API Endpoints

| Method | Endpoint        | Description |
|--------|-----------------|-------------|
| GET    | `/api/health`   | Backend health check |
| GET    | `/api/services` | Website services |
| GET    | `/api/projects` | Portfolio projects |
| GET    | `/api/team`     | Team members |
| POST   | `/api/contact`  | Save a contact form message |

Example contact request:

```json
{
  "name": "Ahmad Rahimi",
  "email": "ahmad@example.com",
  "subject": "Website project",
  "message": "I want to discuss a company website."
}
```

## Environment Variables

Backend:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `PORT` | Backend server port |

Frontend:

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | API base URL for deployed frontend |

For local development, the frontend uses `/api` and Vite proxies requests to `http://localhost:5000`.

For deployment, set `VITE_API_URL` to your deployed backend API:

```env
VITE_API_URL=https://your-backend-url.com/api
```

## Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

Preview the build:

```bash
npm run preview
```

## Deployment Notes

Recommended hosting:

- Frontend: Vercel or Netlify
- Backend: Render, Railway, Fly.io, or VPS
- Database: Neon, Supabase, Railway PostgreSQL, or Render PostgreSQL

Never commit real `.env` files or database passwords to GitHub. Use hosting dashboard environment variables for production secrets.

## License

ISC
