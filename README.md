# NexusTech Company Website

A full-stack company website built with **React** (frontend) and **Node.js/Express** (backend). Features a modern, responsive design with REST API integration for dynamic content.

## Project Structure

```
company-website/
├── backend/
│   ├── data/              # JSON data files
│   │   ├── services.json
│   │   ├── projects.json
│   │   └── team.json
│   ├── routes/            # API route handlers
│   │   ├── services.js
│   │   ├── projects.js
│   │   ├── team.js
│   │   └── contact.js
│   ├── server.js          # Express entry point
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Tech Stack

### Frontend
- React 18
- React Router 6
- Bootstrap 5 + React Bootstrap
- Bootstrap Icons
- Vite

### Backend
- Node.js
- Express.js
- CORS
- JSON file-based data (no database)

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd company-website
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 4. Start the backend server

From the `backend` directory:

```bash
npm start
```

The API will be available at **http://localhost:5000**

For development with auto-restart (Node.js 18+):

```bash
npm run dev
```

### 5. Start the frontend dev server

Open a new terminal, navigate to the `frontend` directory:

```bash
cd frontend
npm run dev
```

The website will be available at **http://localhost:3000**

> The frontend dev server proxies `/api` requests to the backend on port 5000.

## API Endpoints

| Method | Endpoint         | Description                    |
|--------|------------------|--------------------------------|
| GET    | `/api/health`    | Health check                   |
| GET    | `/api/services`  | List all services              |
| GET    | `/api/projects`  | List all projects              |
| GET    | `/api/team`      | List all team members          |
| POST   | `/api/contact`   | Submit contact form            |

### Contact Form Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'd like to discuss a new project."
}
```

### Contact Form Response

```json
{
  "success": true,
  "message": "Thank you for reaching out! We will get back to you within 24 hours."
}
```

## Pages

| Route        | Description                                              |
|--------------|----------------------------------------------------------|
| `/`          | Home — hero, intro, services/projects preview, CTA       |
| `/about`     | Company story, values, and team section                  |
| `/services`  | Full services list fetched from API                      |
| `/projects`  | Full projects portfolio fetched from API                   |
| `/contact`   | Contact form and company information                     |

## Components

- **Navbar** — Responsive navigation with active link highlighting
- **Hero** — Landing hero section with stats and call-to-action
- **ServiceCard** — Service display card with icon
- **ProjectCard** — Project showcase card with image and category
- **TeamCard** — Team member profile card
- **ContactForm** — Form with validation and API submission
- **Footer** — Site footer with links and contact info

## Production Build

Build the frontend for production:

```bash
cd frontend
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Environment Variables

| Variable       | Default | Description              |
|----------------|---------|--------------------------|
| `PORT`         | `5000`  | Backend server port      |
| `VITE_API_URL` | `/api`  | Frontend API base URL    |

To point the frontend at a remote API, create `frontend/.env`:

```
VITE_API_URL=http://your-api-host:5000/api
```

## License

ISC
