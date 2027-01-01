# Elaine V2 Portfolio

A modern, full-stack personal portfolio built to showcase software engineering projects, skills, and professional experience.

The application will include a public portfolio and an administrative dashboard for managing content without modifying source code.

## Overview

Elaine V2 Portfolio is a Next.js (App Router) application with a MongoDB-backed data layer. The current implementation includes the database foundation (Mongoose models, Zod validators, and a cached MongoDB connection). Public UI migration and admin features are planned.

## Objectives

- Showcase software engineering projects and technical skills.
- Present professional experience, education, and achievements.
- Provide an accessible and responsive user experience.
- Enable dynamic portfolio content management.
- Demonstrate full-stack software engineering principles.
- Apply secure authentication and access control (planned).

## Features

### Implemented (Foundation)
- MongoDB Atlas connection via Mongoose (cached connection for Next.js).
- Domain models: User, Profile, Project, Skill, Experience, Education, Certification, Message, SiteContent.
- Zod validation schemas for create/update payloads (including date consistency rules for experience, education, and certifications).
- Shared media schema for Cloudinary-backed assets.

### Planned
- Public portfolio pages (home, about, projects, contact).
- Admin dashboard and authentication.
- CRUD APIs and content management workflows.
- Cloudinary upload flows.
- Contact form email delivery (SMTP/Nodemailer).
- Testing and production deployment.

## Technology Stack

| Category | Technology | Purpose |
|---|---|---|
| Framework | Next.js (App Router) | Application framework and routing |
| UI Library | React | Component-based user interfaces |
| Language | TypeScript | Static typing |
| Styling | Tailwind CSS | Styling |
| Database | MongoDB Atlas | Document database |
| ODM | Mongoose | Schema modeling and database access |
| Validation | Zod | Runtime input validation |
| Media Storage | Cloudinary (planned integration) | Image and document management |
| Email | SMTP/Nodemailer (planned integration) | Contact form email delivery |
| Version Control | Git and GitHub | Source code management |
| Deployment | Vercel (planned) | Application hosting |

## System Architecture

### Current (Database Foundation)
1. **Data models (`src/models/`)**: Mongoose schemas/models for portfolio entities, with timestamps, audit fields where applicable, and query-aligned indexes.
2. **Validation (`src/validators/`)**: Zod schemas for create/update inputs; date consistency enforced for experience, education, and certification records.
3. **Database connection (`src/lib/db.ts`)**: Cached Mongoose connection using `MONGO_URI` to support hot reloads in development.
4. **Shared types (`src/shared/types/`)**: TypeScript interfaces shared by models and validators.

### Planned
- Presentation layer: Next.js pages and reusable React components.
- Application/API layer: route handlers, services, and auth.
- External services: Cloudinary uploads and SMTP email delivery.

## Project Structure

```text
elaine-v2-portfolio/
├── public/
├── src/
│   ├── app/                 # Next.js App Router (UI/routes; migration in progress)
│   ├── lib/
│   │   ├── db.ts            # MongoDB/Mongoose connection
│   │   ├── cloudinary/      # Cloudinary config (placeholder)
│   │   └── email/           # Email config (placeholder)
│   ├── models/              # Mongoose models
│   │   └── shared/          # Shared sub-schemas (e.g., Media)
│   ├── shared/
│   │   └── types/           # Shared TypeScript types
│   └── validators/          # Zod create/update validators
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- A MongoDB Atlas cluster (or compatible MongoDB URI)

### 1. Clone the Repository

```bash
git clone https://github.com/elainees-devs/elaine-v2-portfolio.git
cd elaine-v2-portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root (see `.env.example`).

```bash
cp .env.example .env.local
```

Set the required values, at minimum:

- `MONGO_URI` - MongoDB connection string

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `MONGO_URI` | Yes (for DB access) | MongoDB connection string used by `src/lib/db.ts` |
| `NEXT_PUBLIC_APP_URL` | No | Application base URL |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | No (planned) | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | No (planned) | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | No (planned) | Cloudinary API secret |
| `SMTP_HOST` | No (planned) | SMTP server host |
| `SMTP_PORT` | No (planned) | SMTP server port |
| `SMTP_USER` | No (planned) | SMTP username |
| `SMTP_PASSWORD` | No (planned) | SMTP password |
| `CONTACT_EMAIL` | No (planned) | Portfolio contact email |

**Security:** Never commit `.env.local` or expose secret credentials in client-side code. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

## Development Workflow

The project uses a feature-branch Git workflow.

| Branch | Responsibility |
|---|---|
| `main` | Stable production code |
| `develop` | Integration branch |
| `feature/*` | Feature work (e.g. `feature/mongodb-setup`) |

Typical process:
1. Create a feature branch from `develop`.
2. Implement and validate the change.
3. Commit with a descriptive message.
4. Open a pull request into `develop`.
5. Merge into `main` after integration/release validation.

## Implementation Roadmap

| Phase | Description | Status |
|---|---|---|
| 1 | MongoDB foundation (connection, models, validators) | Completed (this branch) |
| 2 | Portfolio UI migration | Pending |
| 3 | API routes and service layer | Pending |
| 4 | Authentication and authorization | Pending |
| 5 | Admin content management | Pending |
| 6 | Cloudinary media integration | Pending |
| 7 | Contact form and email integration | Pending |
| 8 | Testing and security validation | Pending |
| 9 | Production deployment | Pending |

## Deployment

Deployment is planned on Vercel. Production deployment will require configuring environment variables (including `MONGO_URI`) in the hosting platform.

## License

This project is currently intended for personal portfolio use. All rights reserved unless otherwise stated.
