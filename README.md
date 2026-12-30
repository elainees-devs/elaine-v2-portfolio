This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.


# Elaine V2 Portfolio

A modern, responsive personal portfolio built to showcase my software engineering skills, projects, technical experience, and professional journey.

The application will also include an administrative dashboard for managing portfolio content without directly modifying the source code.

## Table of Contents

1. [Overview](#overview)
2. [Objectives](#objectives)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Project Structure](#project-structure)
7. [Getting Started](#getting-started)
8. [Environment Variables](#environment-variables)
9. [Development Workflow](#development-workflow)
10. [Implementation Roadmap](#implementation-roadmap)
11. [Deployment](#deployment)
12. [License](#license)

## Overview

Elaine V2 Portfolio is a full-stack web application designed to establish a professional online presence and provide a central platform for showcasing software engineering work.

The project builds upon the existing portfolio design while introducing a more maintainable architecture, database integration, authentication, and content management capabilities.

## Objectives

- Showcase software engineering projects and technical skills.
- Present professional experience, education, and achievements.
- Provide an accessible and responsive user experience.
- Enable dynamic portfolio content management.
- Demonstrate full-stack software engineering principles.
- Apply secure authentication and database authorization.
- Integrate third-party services for media storage and email communication.

## Features

### Public Portfolio
- Home page and professional introduction.
- About section.
- Technical skills and technologies.
- Project portfolio and project details.
- Professional experience.
- Contact form.
- Responsive navigation and layouts.

### Administrative Dashboard
- Secure administrator authentication.
- Manage projects and project information.
- Manage skills and technical competencies.
- Manage professional experience.
- Upload and manage portfolio media.
- Manage other portfolio content.

### Integrations
- Supabase for database and authentication.
- Cloudinary for image and document storage.
- Nodemailer for email communication.

*Features will be implemented incrementally throughout development.*

## Technology Stack

| Category | Technology | Purpose |
|---|---|---|
| Framework | Next.js (App Router) | Application framework and routing |
| UI Library | React | Component-based user interfaces |
| Language | TypeScript | Static typing |
| Styling | Tailwind CSS | Responsive styling |
| Database | Supabase PostgreSQL | Structured application data |
| Authentication | Supabase Auth | Administrator authentication |
| Authorization | PostgreSQL Row Level Security | Database access control |
| Media Storage | Cloudinary | Image and document management |
| Email | Nodemailer | Contact form email delivery |
| Version Control | Git and GitHub | Source code management |
| Deployment | Vercel | Application hosting |

## System Architecture

The application follows a modular full-stack architecture.

### Architectural Components

1. **Presentation Layer:** Next.js pages and reusable React components.
2. **Application Layer:** Feature modules, services, hooks, and application logic.
3. **Data Layer:** Supabase PostgreSQL for persistent data storage.
4. **Authentication and Authorization:** Supabase Auth and PostgreSQL Row Level Security.
5. **External Services:** Cloudinary for media and Nodemailer for email.
6. **Deployment Layer:** Vercel for production hosting.

## Project Structure

```text
elaine-v2-portfolio/
├── public/
│   ├── images/
│   ├── icons/
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   ├── admin/
│   │   ├── api/
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── projects/
│   │   ├── experience/
│   │   ├── skills/
│   │   ├── contact/
│   │   └── admin/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   ├── cloudinary/
│   │   └── email/
│   │
│   ├── services/
│   ├── types/
│   ├── hooks/
│   └── config/
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## Getting Started

### Prerequisites

Ensure the following are installed:

- Node.js (LTS version recommended)
- npm
- Git
- GitHub account
- Supabase account (for backend integration)

### 1. Clone the Repository

```bash
git clone git@github.com:elainees-devs/elaine-v2-portfolio.git
```

### 2. Navigate to the Project

```bash
cd elaine-v2-portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root and configure the required variables.

Refer to `.env.example` for the required configuration.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

The following environment variables will be used as the integrations are implemented.

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_APP_URL` | Application base URL |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side privileged Supabase key |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `SMTP_HOST` | SMTP server host |
| `SMTP_PORT` | SMTP server port |
| `SMTP_USER` | SMTP username |
| `SMTP_PASSWORD` | SMTP password |
| `CONTACT_EMAIL` | Portfolio contact email |

**Security:** Never commit `.env.local` or expose secret credentials in client-side code.

## Development Workflow

The project uses a feature-branch Git workflow.

| Branch | Responsibility |
|---|---|
| `main` | Stable production code |
| `develop` | Integration branch |
| `feature/setup-project` | Project initialization and configuration |
| `feature/ui-migration` | Existing design migration |
| `feature/supabase-setup` | Database integration |
| `feature/admin-auth` | Authentication and authorization |
| `feature/content-management` | Portfolio content management |
| `feature/cloudinary-integration` | Media management |
| `feature/contact-form` | Contact form and email functionality |
| `feature/testing` | Testing |
| `feature/deployment` | Production deployment |

### Branching Process

1. Create a feature branch from `develop`.
2. Implement the assigned functionality.
3. Test and validate the implementation.
4. Commit changes using descriptive commit messages.
5. Push the feature branch to GitHub.
6. Open a pull request into `develop`.
7. Merge into `main` after integration and release validation.

## Implementation Roadmap

| Phase | Description | Status |
|---|---|---|
| 1 | Project initialization and configuration | In Progress |
| 2 | Existing portfolio design migration | Pending |
| 3 | Supabase database setup | Pending |
| 4 | Authentication and authorization | Pending |
| 5 | Portfolio content management | Pending |
| 6 | Cloudinary integration | Pending |
| 7 | Contact form and email integration | Pending |
| 8 | Testing and security validation | Pending |
| 9 | Production deployment | Pending |

## Deployment

The application will be deployed using Vercel.

Planned deployment process:

1. Connect the GitHub repository to Vercel.
2. Configure production environment variables.
3. Configure the production Supabase project.
4. Configure Cloudinary and email integrations.
5. Deploy the application.
6. Test production functionality.
7. Configure a custom domain.

## License

This project is currently intended for personal portfolio use. All rights reserved unless otherwise stated.