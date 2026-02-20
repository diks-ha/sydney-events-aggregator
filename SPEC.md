# Sydney Events Aggregator - Technical Specification

## Project Overview
- **Project Name**: Sydney Events Aggregator
- **Type**: Full-stack MERN Web Application
- **Core Functionality**: Scrape events from multiple public platforms, store in MongoDB, display in modern Next.js UI with admin dashboard and Google OAuth
- **Target Users**: Event seekers in Sydney, Admin users managing event imports

---

## Tech Stack (Strict)

### Frontend
- Next.js 14 (App Router)
- Tailwind CSS
- Axios
- NextAuth.js (Google OAuth)

### Backend
- Node.js + Express.js
- MongoDB with Mongoose

### Scraping
- Puppeteer (dynamic websites)
- Cheerio (static websites)

### Scheduler
- node-cron

---

## Folder Structure

```
sydney-events-aggregator/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── models/
│   │   │   ├── Event.js
│   │   │   ├── User.js
│   │   │   └── Lead.js
│   │   ├── scrapers/
│   │   │   ├── index.js
│   │   │   ├── eventbriteScraper.js
│   │   │   └── meetupScraper.js
│   │   ├── services/
│   │   │   └── eventService.js
│   │   ├── routes/
│   │   │   ├── events.js
│   │   │   └── leads.js
│   │   ├── controllers/
│   │   │   ├── eventController.js
│   │   │   └── leadController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── cron/
│   │   │   └── scraperCron.js
│   │   └── app.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.js
│   │   │   ├── layout.js
│   │   │   ├── events/
│   │   │   │   └── page.js
│   │   │   ├── dashboard/
│   │   │   │   ├── page.js
│   │   │   │   └── layout.js
│   │   │   ├── api/
│   │   │   │   ├── auth/
│   │   │   │   │   └── [...nextauth]/
│   │   │   │   │       └── route.js
│   │   │   │   └── events/
│   │   │   │       └── route.js
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── EventCard.js
│   │   │   ├── EventModal.js
│   │   │   ├── FilterBar.js
│   │   │   ├── EventTable.js
│   │   │   ├── Sidebar.js
│   │   │   ├── Skeleton.js
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── lib/
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   └── utils.js
│   │   └── hooks/
│   │       └── useDebounce.js
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── .env.local.example
├── package.json
├── README.md
└── .gitignore
```

---

## Database Schema

### Events Collection
```
javascript
{
  title: String (required),
  dateTime: Date (required),
  venue: String (required),
  address: String,
  city: String (default: "Sydney"),
  description: String,
  category: [String],
  imageUrl: String,
  source: String (required),
  eventUrl: String (unique, required),
  status: Enum ["new", "updated", "inactive", "imported"] (default: "new"),
  lastScrapedAt: Date,
  importedAt: Date,
  importedBy: String,
  importNotes: String
}
```

### Users Collection
```
javascript
{
  name: String,
  email: String (unique),
  googleId: String (unique),
  image: String
}
```

### Leads Collection
```
javascript
{
  email: String (required),
  consent: Boolean (required),
  eventId: ObjectId (ref: Event),
  createdAt: Date (default: Date.now)
}
```

---

## API Endpoints

### GET /api/events
Query Parameters:
- city: string
- keyword: string (search in title, venue, description)
- startDate: date
- endDate: date
- status: string
- page: number (default: 1)
- limit: number (default: 20)

### POST /api/events/import/:id
Body:
- importedBy: string
- importNotes: string

### POST /api/leads
Body:
- email: string (required)
- consent: boolean (required)
- eventId: string

---

## Auto Update Logic (Cron Job)

- Runs every 3 hours using node-cron
- Detection Logic:
  - **New events**: eventUrl not in database → insert with status "new"
  - **Updated events**: eventUrl exists, fields changed → update and mark "updated"
  - **Missing events**: previously active, now not found → mark "inactive"
- Uses eventUrl as unique key for deduplication

---

## UI/UX Requirements

### Color Palette
- Primary: #2563EB (Blue)
- Secondary: #0F172A (Dark Slate)
- Accent: #F97316 (Orange)
- Background: #F8FAFC (Light Gray)
- Card Background: #FFFFFF
- Text Primary: #1E293B
- Text Secondary: #64748B

### Typography
- Font Family: Inter (Google Fonts)
- Headings: Bold, various sizes
- Body: Regular, 16px base

### Components

#### EventCard
- Image at top (16:9 ratio)
- Title (truncate at 2 lines)
- Date/Time with icon
- Venue with icon
- Short description (truncate at 3 lines)
- Source badge
- "GET TICKETS" button

#### EventModal
- Full event details
- Email input field
- Consent checkbox
- Submit button → save lead → redirect

#### FilterBar (Sticky)
- City dropdown
- Search input (debounced)
- Date range picker
- Category filter

#### Dashboard Table
- Sortable columns
- Status badges (color-coded)
- Click row → side preview panel
- "Import" action button

### Animations
- Card hover: subtle lift (transform: translateY(-4px))
- Button hover: color transition
- Modal: fade in/out
- Skeleton: pulse animation

---

## Authentication Flow

### Google OAuth (NextAuth)
- Provider: Google
- Protected routes: /dashboard
- Session-based auth
- User info stored in Users collection

---

## Acceptance Criteria

1. ✅ Events scraped from at least 2 sources
2. ✅ Events stored in MongoDB with proper schema
3. ✅ Cron job runs every 3 hours
4. ✅ Auto-update detects new/updated/inactive events
5. ✅ REST API returns filtered events
6. ✅ Frontend displays events in grid layout
7. ✅ Modal captures leads with consent
8. ✅ Dashboard accessible only via Google login
9. ✅ Dashboard shows event table with filters
10. ✅ Import functionality marks events as imported
11. ✅ Responsive design works on mobile
12. ✅ Skeleton loaders during data fetch
13. ✅ Clean, production-ready code structure

---

## Deployment

### Backend (Render/Railway)
- Node.js server
- MongoDB Atlas connection

### Frontend (Vercel)
- Next.js app deployment
- Environment variables configured

---

## Sample Scraper Sources

1. **Eventbrite-like**: https://www.eventbrite.com.au/d/australia--sydney/events/
2. **Meetup-like**: https://www.meetup.com/find/all/events/sydney/

(Will use mock/sample data for demonstration)
