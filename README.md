# 🌿 CleanCity — Real-Time Garbage Reporting Platform

A modern, full-stack web application for reporting garbage locations, visualizing them on an interactive map, and enabling volunteer cleanup coordination with real-time updates.

![CleanCity](https://img.shields.io/badge/CleanCity-v1.0-00ff88?style=for-the-badge&labelColor=0a0a0f)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Realtime-010101?style=flat-square&logo=socket.io)

## ✨ Features

- **📍 Report Spots** — Use geolocation or click on map to report garbage locations with photos
- **🗺️ Interactive Map** — Leaflet map with severity-colored markers and clustering
- **🔥 Heatmap** — Toggle heat overlay to see most polluted areas
- **⚡ Real-Time** — Instant updates via WebSocket (no page refresh)
- **🧹 Volunteer System** — Claim spots and mark them as cleaned
- **📊 Live Dashboard** — Stats cards, charts, activity feed, leaderboard
- **🏆 Gamification** — Points, badges, and XP progression
- **🌙 Dark Theme** — Stunning dark UI with neon accents and glassmorphism
- **📱 Responsive** — Works on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
# Clone the repo
git clone <repo-url>
cd CleanCity

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Run (Development)

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
Server runs on `http://localhost:4000`

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`

### Run (Production)

```bash
# Build the frontend
cd client
npm run build

# Start the server (serves built frontend)
cd ../server
npm start
```

The app will be available at `http://localhost:4000`

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vite + React 18 |
| Styling | Vanilla CSS (Dark theme, Glassmorphism) |
| Maps | Leaflet + OpenStreetMap |
| Charts | Chart.js |
| Animations | Framer Motion |
| Real-time | Socket.IO |
| Backend | Express.js |
| Storage | JSON file (swap for MongoDB/Firestore) |

## 📁 Project Structure

```
CleanCity/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React contexts
│   │   ├── hooks/        # Custom hooks
│   │   └── utils/        # API & constants
│   └── ...
├── server/               # Express backend
│   ├── routes/           # API endpoints
│   ├── data/             # Seed data & persistence
│   └── uploads/          # Uploaded images
└── README.md
```

## 🌐 Deployment

### Render (Full Stack)
1. Create a new Web Service
2. Set build command: `cd client && npm install && npm run build && cd ../server && npm install`
3. Set start command: `cd server && node index.js`
4. Set environment: `PORT=4000`

### Vercel (Frontend) + Render (Backend)
1. Deploy `client/` to Vercel
2. Deploy `server/` to Render
3. Update API base URL in `client/src/utils/constants.js`

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports` | List all reports |
| POST | `/api/reports` | Create a report |
| PATCH | `/api/reports/:id/claim` | Claim for cleanup |
| PATCH | `/api/reports/:id/complete` | Mark as cleaned |
| GET | `/api/users` | Leaderboard |
| GET | `/api/users/stats` | Dashboard stats |
| GET | `/api/users/activities` | Activity feed |

## 📝 License

MIT
