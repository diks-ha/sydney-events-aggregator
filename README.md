# Sydney Events Aggregator

A production-ready MERN stack web application that scrapes events from multiple public platforms, stores them in MongoDB, and displays them in a modern Next.js UI with admin dashboard and Google OAuth authentication.

## Features

- **Event Scraping Engine**: Scrapes events from Eventbrite and Meetup sources
- **Auto Update Logic**: Cron job runs every 3 hours to detect new, updated, and inactive events
- **REST API**: Full CRUD operations with filtering, pagination, and search
- **Modern UI**: Responsive Next.js frontend with Tailwind CSS
- **Admin Dashboard**: Protected route with Google OAuth login
- **Lead Capture**: Modal form to collect emails with user consent

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- Tailwind CSS
- Axios
- NextAuth.js (Google OAuth)

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- node-cron (Scheduler)

### Scraping
- Puppeteer (for dynamic websites)
- Cheerio (for static websites)

## Project Structure

```
sydney-events-aggregator/
├── backend/
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── models/         # MongoDB schemas (Event, User, Lead)
│   │   ├── scrapers/       # Event scraping modules
│   │   ├── services/       # Business logic
│   │   ├── routes/         # API routes
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Error handling
│   │   ├── cron/          # Scheduled jobs
│   │   └── app.js         # Express app entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utilities and API client
│   ├── tailwind.config.js
│   └── package.json
├── package.json           # Root package with dev scripts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Google Cloud Console project (for OAuth)

### Installation

1. **Clone the repository**

2. **Install all dependencies**
```
bash
npm run install:all
```

3. **Configure Backend**
```
bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
```

4. **Configure Frontend**
```
bash
cd frontend
cp .env.local.example .env.local
# Edit .env.local with your credentials
```

### Environment Variables

#### Backend (backend/.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sydney-events
```

#### Frontend (frontend/.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Running the Application

**Development mode (runs both backend and frontend)**
```
bash
npm run dev
```

**Or run separately:**

Backend:
```
bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

Frontend:
```
bash
cd frontend
npm run dev
```
App runs on http://localhost:3000

## API Endpoints

### Events

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/events | Get all events with filters |
| GET | /api/events/:id | Get single event |
| POST | /api/events/import/:id | Import event |
| POST | /api/events/scrape | Trigger scraping |
| GET | /api/events/stats | Get event statistics |

### Leads

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/leads | Create new lead |
| GET | /api/leads | Get all leads |

### Query Parameters

- `city` - Filter by city
- `keyword` - Search in title, venue, description
- `startDate` - Filter from date
- `endDate` - Filter to date
- `status` - Filter by status (new, updated, inactive, imported)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

## Deployment

This guide covers deploying both the Backend and Frontend to production.

### Option 1: Deploy Backend to Render (Free Tier Available)

1. **Create a Render Account**
   - Go to [render.com](https://render.com) and sign up
   - Connect your GitHub account

2. **Create a Web Service**
   - Click "New +" → "Web Service"
   - Select your GitHub repository
   - Configure:
     - Name: `sydney-events-backend`
     - Environment: `Node`
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Plan: `Free`


3. **Set Environment Variables**
   - Add these in Render dashboard:
     - `PORT`: `5000`
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `NODE_ENV`: `production`

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete

### Option 2: Deploy Backend to Railway

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app) and sign up

2. **Deploy Backend**
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Select the `backend` folder
   - Add environment variables:
     - `PORT`: `5000`
     - `MONGODB_URI`: Your MongoDB Atlas connection string

3. **Deploy**
   - Railway will automatically deploy and provide a URL

---

### Deploy Frontend to Vercel (Recommended)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com) and sign up

2. **Import Project**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Select the `frontend` folder as the root

3. **Configure Environment Variables**
   - Add these in Vercel:
     - `NEXT_PUBLIC_API_URL`: Your backend URL (e.g., `https://sydney-events-backend.onrender.com/api`)
     - `NEXTAUTH_SECRET`: Generate one using: `openssl rand -base64 32`
     - `NEXTAUTH_URL`: Your frontend URL (e.g., `https://sydney-events-aggregator.vercel.app`)
     - `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID
     - `GOOGLE_CLIENT_SECRET`: Your Google OAuth Client Secret

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

---

### MongoDB Atlas Setup (Free Tier)

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/atlas](https://mongodb.com/atlas) and sign up

2. **Create Cluster**
   - Select "Free Tier" (M0)
   - Choose your preferred region
   - Click "Create Cluster"

3. **Create Database User**
   - Go to "Database Access"
   - Create a new user with username/password
   - Save the password!

4. **Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (0.0.0.0/0) for development

5. **Get Connection String**
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

---

### Google OAuth Setup (Required for Dashboard)

1. **Go to Google Cloud Console**
   - Create a new project or select existing

2. **Enable APIs**
   - Go to "APIs & Services" → "Library"
   - Enable "People API" and "Google+ API" (or just People API)

3. **Create OAuth Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: "Web application"

4. **Configure Redirect URIs**
   - Authorized redirect URIs:
     
```
     http://localhost:3000/api/auth/callback/google
     https://your-frontend.vercel.app/api/auth/callback/google
     
```

5. **Configure JavaScript Origins**
   - Authorized JavaScript origins:
     
```
     http://localhost:3000
     https://your-frontend.vercel.app
     
```

6. **Get Credentials**
   - Copy your Client ID and Client Secret
   - Add them to your environment variables

---

### Production URLs Configuration

After deploying, update your environment variables:

**Backend (.env in Render/Railway):**
```
PORT=5000
MONGODB_URI=mongodb+srv://...
NODE_ENV=production
```

**Frontend (.env in Vercel):**
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
NEXTAUTH_SECRET=your-generated-secret
NEXTAUTH_URL=https://your-frontend.vercel.app
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

---

### Quick Deployment Summary

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | Vercel | Next.js UI |
| Backend | Render/Railway | API Server |
| Database | MongoDB Atlas | Data Storage |

---

### Troubleshooting

**CORS Errors:**
- Update `CORS_ORIGIN` in backend to allow your frontend URL

**Connection Issues:**
- Check that MongoDB Atlas allows your IP
- Verify connection string is correct

**OAuth Issues:**
- Ensure redirect URIs match exactly
- Check that JavaScript origins are configured

## Push to GitHub

### Option 1: Create New Repository

1. **Create a new repository on GitHub**
   - Go to [github.com](https://github.com)
   - Click "+" → "New repository"
   - Repository name: `sydney-events-aggregator`
   - Choose Public or Private
   - Click "Create repository"

2. **Push your local code**
   
```
bash
   # Initialize git (if not already done)
   git init
   
   # Add all files
   git add .
   
   # Create initial commit
   git commit -m "Initial commit - Sydney Events Aggregator"
   
   # Add GitHub remote (replace YOUR_USERNAME)
   git remote add origin https://github.com/YOUR_USERNAME/sydney-events-aggregator.git
   
   # Push to GitHub
   git push -u origin main
   
```

### Option 2: Push to Existing Repository

```bash
# Add files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to remote
git push
```

### Git Commands Quick Reference

| Command | Description |
|---------|-------------|
| `git status` | Check modified files |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit changes |
| `git push` | Push to remote |
| `git pull` | Pull from remote |
| `git log` | View commit history |

### Important: Don't Push Secrets

Make sure these files are in your `.gitignore`:
- `backend/.env` (contains secrets)
- `frontend/.env.local` (contains secrets)
- `node_modules/` (dependencies)
- `.next/` (build output)

The `.gitignore` file should include:
```
# Dependencies
node_modules/

# Environment files
.env
.env.local
.env.*.local

# Build outputs
.next/
out/
dist/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

## License

MIT
