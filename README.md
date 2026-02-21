# Arqua — Water Rating App

A Progressive Web App for discovering and rating the world's finest waters. Built with Next.js, TypeScript, and Tailwind CSS — optimized for iPhone as a native-feel web app.

## Quick Start

```bash
cd arqua
npm install
npm run dev
```

Open http://localhost:3000 on your iPhone or browser.

### Install as PWA on iPhone
1. Open the app URL in Safari
2. Tap the Share button
3. Tap "Add to Home Screen"
4. The app runs in standalone mode with no browser chrome

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home — browse & filter all 30 brands
│   ├── brand/[id]/       # Brand detail — minerals, pH, source info
│   ├── rate/[id]/        # Rate a water — 5-dimension tasting form
│   ├── explore/          # Compare waters — sortable table
│   └── profile/          # Your ratings & achievements
├── components/
│   ├── WaterDropRating   # Custom water-drop rating widget
│   ├── BrandCard         # Brand card with quick stats
│   ├── MineralChart      # Horizontal bar chart for mineral profiles
│   ├── FilterPills       # Scrollable filter pills
│   └── BottomNav         # iOS-style tab bar
├── data/
│   └── brands.ts         # 30 water brands from master spreadsheet
├── types/
│   └── water.ts          # TypeScript interfaces & utilities
└── lib/
    └── storage.ts        # localStorage persistence for ratings
```

## Features

- **30 water brands** from 10 countries with full mineral profiles
- **5-dimension tasting** — sweetness, smoothness, crispness, mineral taste, aftertaste
- **Water drop rating** — custom SVG rating component
- **Filters** — by source type, region, search
- **Comparison table** — sortable by pH, TDS, price
- **Offline-ready** — PWA with service worker
- **iOS native feel** — safe areas, standalone mode, no bounce scroll

## Build for Production

```bash
npm run build
npm start
```

## Deploy

Deploy to Vercel, Netlify, or any static host. The app uses `output: "export"` for static generation.
