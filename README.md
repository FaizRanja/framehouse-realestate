# FRAMEHOUSE — Premium Real Estate Video Production Agency Website & SaaS Admin

FRAMEHOUSE is a complete, production-ready, ultra-luxurious agency website and SaaS admin dashboard built for real estate video production companies. It transforms authorized property photos into cinematic marketing videos for Instagram Reels, TikTok, YouTube, MLS, and paid campaigns.

---

## 🌟 Key Features

### Public Luxury Agency Website
- **Cinematic Hero**: Video showcase player, floating property labels ("Luxury Listing", "45 sec", "Social Ready"), trust badges.
- **Filterable Portfolio**: All, Luxury, Modern, Residential, Commercial, Social Reels with hover video preview and fullscreen Video Modal player.
- **Interactive Before/After Draggable Slider**: Visual comparison between static property photos and cinematic motion video.
- **High-Converting $500 Flagship Package**: Clear pricing highlight with 14 inclusions + monthly retainer options (Starter $500, Growth $1,500/mo, Pro $2,500/mo).
- **Process Timeline**: Animated 4-step intake workflow.
- **High-Converting Lead Form**: Complete lead capture with media authorization checkbox, server validation, notification alerts, and assigned Lead ID confirmation.
- **Dark & Light Mode Engine**: Persisted in `localStorage` with champagne gold accents.

### Executive SaaS Admin Portal (`/admin`)
- **Authentication**: JWT-backed authentication, bcrypt password hashing, role protection.
- **Interactive Analytics Dashboard**: Total leads, new leads, estimated revenue, Recharts charts for lead acquisition volume and project distribution.
- **Lead Intake Manager**: Full lead status pipeline (New, Contacted, Qualified, Proposal Sent, Won, Lost), lead drawer, internal notes log.
- **Portfolio Project CRUD**: Add, edit, delete, publish/unpublish, and feature projects.
- **Media Asset Manager**: Upload dropzone, file metadata, one-click copy URL, and storage deletion.
- **Site Settings Manager**: Edit global headlines, agency statistics counters, and copyright disclaimers stored in MySQL.

---

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, React Router DOM v6, Recharts.
- **Backend**: Node.js, Express.js, TypeScript, Helmet, CORS, Rate Limiting, Multer, JWT, bcryptjs.
- **Database**: MySQL, Prisma ORM.

---

## 🛠️ Prerequisites

- **Node.js**: v18.0.0 or later
- **npm**: v9.0.0 or later
- **MySQL Database**: v8.0 or later running locally or remotely

---

## 📦 Installation & Quick Setup

### 1. Clone & Install Dependencies

```bash
# Install root monorepo dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
cd ..
```

Or run:
```bash
npm run install:all
```

---

## 🔑 Environment Variables Configuration

Copy `.env.example` to `.env` in the root/server folder:

```env
# Database Connection (MySQL)
DATABASE_URL="mysql://root:password@localhost:3306/framehouse_db"

# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=super_secret_jwt_key_framehouse_2026_luxury_agency

# Seed Admin Credentials
ADMIN_EMAIL=admin@framehousevisuals.com
ADMIN_PASSWORD=FramehouseAdmin2026!

# Upload Provider Configuration (Local by default, S3/Cloudinary ready)
UPLOAD_PROVIDER=local
UPLOAD_DIR=uploads
MAX_FILE_SIZE_MB=50
```

---

## 🗄️ MySQL Database Setup & Seeding

```bash
# 1. Generate Prisma Client
npm run db:generate

# 2. Run Database Migration
npm run db:migrate

# 3. Seed Database with Demo Assets, Projects, Leads, and Admin User
npm run db:seed
```

### Default Seed Admin Login:
- **URL**: `http://localhost:5173/admin/login`
- **Email**: `admin@framehousevisuals.com`
- **Password**: `FramehouseAdmin2026!`

---

## 🏃 Running locally

Run backend and frontend concurrently in two separate terminal windows:

### Terminal 1 (Backend API):
```bash
cd server
npm run dev
# Server starts on http://localhost:5000
```

### Terminal 2 (Frontend Client):
```bash
cd client
npm run dev
# Frontend starts on http://localhost:5173
```

---

## 🏗️ Production Build & Deployment

### Build Client & Server:
```bash
# Build Vite Client Bundle
cd client
npm run build

# Build TypeScript Backend
cd ../server
npm run build
```

### Start Server in Production Mode:
```bash
cd server
npm start
```

---

## 📁 Storage & Media Provider Architecture

Files uploaded via the Admin Media Manager are stored in `/server/uploads/` by default and served via static URL abstraction.

The code is structured with `StorageService` (`server/src/services/storageService.ts`) and `NotificationService` (`server/src/services/notificationService.ts`) so you can drop in AWS S3, Cloudinary, or Resend/SendGrid email dispatches without changing your controller layer.

---

## 📜 Copyright & Media Authorization Notice

We work with photography and media that clients have the right to use. Demo materials in this codebase demonstrate production style and are not presented as ownership of third-party property photography.
