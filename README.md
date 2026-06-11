# HostSync - Airbnb Calendar Dashboard

**One dashboard to sync all your short-term rental calendars.**

## Problem

Managing availability across multiple Airbnb listings is painful:
- Logging into multiple accounts daily
- Manually blocking dates when one booking comes in
- No visibility into total availability across properties

## Solution

HostSync is a lightweight calendar dashboard that lets you:
- View all listings in one grid
- Block dates with one tap
- See total availability at a glance

## Features

- **Calendar Overview** — View all listings in one grid
- **Quick Block** — Click any date to block/unblock it
- **Show All / Show Single** — Toggle between all listings or focus on one
- **Auto-save** — Changes persist to localStorage
- **Stats Dashboard** — See available nights, check-ins, blocked dates

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Install & Run

```bash
# Install dependencies
cd hostsync
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- date-fns
- Lucide React

## What's Implemented

- ✅ Calendar grid with month navigation
- ✅ Click-to-block dates
- ✅ Multiple listing support
- ✅ Show All / Show Single toggle
- ✅ LocalStorage persistence
- ✅ Quick stats dashboard

## What's NOT Implemented Yet

- ❌ Real Airbnb/Vrbo API sync (mock data only)
- ❌ User authentication
- ❌ Team/collaborator support
- ❌ Mobile-optimized UI
- ❌ Calendar export/import

## Next Steps

1. Add Airbnb API integration for real calendar sync
2. Add user auth (Firebase or NextAuth)
3. Add iCal import/export for cross-platform sync
4. Add cleaner scheduling features
5. Add dynamic pricing suggestions

---

Built with 🚀 by miniclawd