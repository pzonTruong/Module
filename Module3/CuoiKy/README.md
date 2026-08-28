# ⚡ zDashstack - Dashboard Management System

A full-featured MERN Stack dashboard management system with dark mode, glassmorphism design, role-based access control, and 35+ pages.

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite + React Router v6 |
| Styling | Vanilla CSS (custom design system) |
| Charts | Recharts |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| HTTP Client | Axios |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Setup Backend

```bash
cd server
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI

# Start server
npm run dev

# Seed sample data
npm run seed
```

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Access

| URL | Description |
|-----|-------------|
| `http://localhost:5173` | Frontend (React) |
| `http://localhost:5000/api` | Backend API |

## 🔐 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@zdashstack.com | Admin@123 |
| **User** | an@zdashstack.com | User@123 |

## 📋 Features

### Admin (AD-ADM01 to AD-ADM15)
- ✅ User Management (CRUD + search + filter + pagination)
- ✅ Access Control (role matrix + groups)
- ✅ Data Integration Management
- ✅ Dashboard Management
- ✅ Notification Management
- ✅ Support Ticket Management
- ✅ System Reports
- ✅ Security Settings
- ✅ API Key Management
- ✅ System Logs
- ✅ Payment Accounts & Revenue
- ✅ Service Package Management
- ✅ Login Session Monitor
- ✅ Event Logs
- ✅ Backup Management

### User (USR-REG01 to USR-DBD13)
- ✅ Register / Login (with demo shortcuts)
- ✅ Main Dashboard (Area, Bar, Pie charts)
- ✅ Create Dashboard (2-step wizard)
- ✅ My Dashboards (grid view + CRUD)
- ✅ Widget Manager (CRUD + 6 types)
- ✅ Data Integration (add/remove sources)
- ✅ Reports (view + create + download)
- ✅ Alerts (toggle + conditions)
- ✅ Share Dashboard (email invite + public link)
- ✅ My Account (profile, security, notifications, preferences)
- ✅ Customize Interface (themes, layouts, options)
- ✅ Change History (timeline view)
- ✅ Export Data (PDF/CSV/Excel/JSON)
- ✅ Auto Reports (schedule management)
- ✅ Third-Party Apps (8 integrations marketplace)
- ✅ Advanced Charts (multi-line, area overlap, radar)
- ✅ Permissions (role assignment per dashboard)
- ✅ Support Request (ticket system)

## 🎨 Design

- **Dark Mode** with indigo/violet accent palette
- **Glassmorphism** cards with backdrop blur
- **Micro-animations** — fade-in, hover lifts, smooth transitions
- **Collapsible sidebar** with tooltip support
- **Responsive** — desktop-first, adapts to tablet
- **Font** — Inter (Google Fonts)

## 📁 Project Structure

```
Module3/CuoiKy/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/  # Sidebar, Header, etc.
│       ├── context/     # AuthContext
│       ├── pages/       # auth/, dashboard/, admin/, user/
│       ├── services/    # Axios API services
│       └── styles/      # CSS design system
└── server/          # Node.js + Express backend
    ├── config/      # MongoDB connection
    ├── controllers/ # Business logic
    ├── middleware/  # JWT auth
    ├── models/      # Mongoose schemas
    ├── routes/      # API routes
    └── utils/       # Seed data
```

Phạm Trường Sơn - phamtruongsoncva@gmail.com - 0941240336