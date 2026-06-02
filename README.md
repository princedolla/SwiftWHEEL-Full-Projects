# SwiftWheels Fleet Management System

## Overview
A full‑stack fleet management platform built with **Node.js + Express** (backend) and **React + Tailwind CSS** (frontend). It supports vehicle, driver, trip, fuel, maintenance management, role‑based authentication, and an analytics dashboard.

## Project Structure
```
SwiftWheels/
├─ server/               # Express API
│   ├─ src/
│   │   ├─ config/       # DB & environment config
│   │   ├─ models/       # Sequelize models
│   │   ├─ controllers/  # Business logic
│   │   ├─ routes/       # API routes
│   │   └─ app.js        # Express app entry
│   ├─ .env.example     # Environment variables template
│   └─ package.json
├─ client/               # React SPA
│   ├─ src/
│   │   ├─ components/  # Reusable UI components
│   │   ├─ pages/       # Page level components
│   │   ├─ App.jsx
│   │   └─ main.jsx
│   ├─ index.html
│   ├─ tailwind.config.js
│   ├─ postcss.config.js
│   ├─ .env.example
│   └─ package.json
├─ docker-compose.yml    # Docker compose for dev environment
└─ README.md             # (this file)
```

## Setup Instructions
1. **Clone the repo** (or copy the generated folder).
2. **Create a `.env` file** in both `server/` and `client/` based on the provided `.env.example`.
3. **Install dependencies**
   ```bash
   cd SwiftWheels/server && npm install
   cd ../client && npm install
   ```
4. **Run the development servers**
   ```bash
   # In separate terminals
   cd SwiftWheels/server && npm run dev
   cd SwiftWheels/client && npm run dev
   ```
5. **Visit** `http://localhost:5173` (React) and `http://localhost:3000` (API).

## Docker (optional)
```bash
docker compose up --build
```
This will spin up MySQL, the backend, and the frontend.

---
*The skeleton code for each component is provided in the generated files.*
