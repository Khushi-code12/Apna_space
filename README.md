<div align="center">

# 🏠 ApnaSpace

### *Find Your Perfect PG, Hostel, or Flat — Nearby*

A full-stack, cloud-ready web platform for discovering PGs, hostels, and flats. Built with a React frontend and a Node.js + Express backend, featuring location-based discovery, a complete booking system, an owner dashboard, and Azure cloud integration.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Azure](https://img.shields.io/badge/Azure-Blob%20Storage-0078D4?logo=microsoft-azure&logoColor=white)](https://azure.microsoft.com)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Data Models](#-data-models)
- [API Reference](#-api-reference)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Azure Cloud Setup](#-azure-cloud-setup)
- [User Roles & Permissions](#-user-roles--permissions)
- [Booking Lifecycle](#-booking-lifecycle)

---

## 🌟 Overview

ApnaSpace solves the fragmented accommodation discovery problem for students and working professionals. Instead of browsing scattered listings across multiple platforms, users get a **single, location-aware** experience to find, filter, and book visits to nearby PGs, hostels, and flats.

---

## ✨ Features

### 👤 User Features
- **📍 Location-Based Discovery** — Detect location via GPS or enter manually; see only nearby properties
- **🔍 Smart Filtering** — Filter by budget range, category (PG/Flat/Hostel), and gender preference
- **🏠 Detailed Property Pages** — Image galleries, interactive map (Leaflet), full facility list, pricing breakdown, owner contact
- **❤️ Save Properties** — Favorite properties and revisit them anytime from the Saved page
- **📅 Book a Visit** — Request a property visit by picking a date and time slot
- **📋 My Bookings** — Track all visit requests and their statuses in real-time
- **⭐ Reviews** — Leave a rating and review after a confirmed visit is marked as completed
- **🔗 Share Properties** — Native share API or clipboard copy for sharing listings

### 🏢 Owner Features
- **➕ Add Listings** — Rich property creation form with multi-image upload
- **📊 Owner Dashboard** — Full property management: edit details, toggle availability, delete listings
- **📬 Bookings Manager** — Accept or reject visit requests from tenants; track full visitor lifecycle

### ⚙️ Platform Features
- **JWT Authentication** — Secure, stateless token-based auth
- **Role-Based Access** — `user`, `owner`, and `admin` roles with enforced route permissions
- **☁️ Azure Blob Storage** — Property images streamed directly to Azure with graceful local fallback
- **🔒 Helmet + CORS** — Security headers and origin-restricted API access
- **📱 Responsive UI** — Mobile-first design with glassmorphism, smooth animations, and skeleton loaders
- **🔍 SEO Ready** — Dynamic `<title>` and meta descriptions via `react-helmet-async`
- **🚨 Error Boundary** — Graceful full-app crash fallback in production

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + Vite |
| **Styling** | Tailwind CSS v3 |
| **State Management** | React Context API |
| **Routing** | React Router v6 |
| **HTTP Client** | Axios |
| **Maps** | React Leaflet + OpenStreetMap |
| **SEO** | react-helmet-async |
| **Backend Framework** | Node.js + Express 5 |
| **Database** | MongoDB + Mongoose |
| **Authentication** | JSON Web Tokens (JWT) + bcryptjs |
| **File Uploads** | Multer (memory storage) |
| **Cloud Storage** | Azure Blob Storage (`@azure/storage-blob`) |
| **Security** | Helmet, CORS |

---

## 📁 Project Structure

```
Apna_Space/
├── backend/
│   ├── config/
│   │   └── azureBlobStorage.js     # Azure Blob + local disk fallback utility
│   ├── controllers/
│   │   ├── authController.js        # Register / Login
│   │   ├── bookingController.js     # Book visit, update status, fetch user bookings
│   │   ├── propertyController.js    # CRUD + search + nearby + reviews
│   │   ├── reviewController.js      # Create / fetch reviews per property
│   │   └── userController.js        # Profile, location, favorites (add/remove)
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT verification middleware
│   ├── models/
│   │   ├── User.js                  # User schema with roles & savedProperties
│   │   ├── Property.js              # Property schema with 2dsphere geo-index
│   │   ├── Booking.js               # Booking schema (pending → confirmed → visited)
│   │   └── Review.js                # Review schema linked to property + user
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   └── upload.js                # Multer memory-storage config
│   ├── seedAdvanced.js              # Seed script for demo data
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    └── src/
        ├── components/
        │   ├── ErrorBoundary.jsx    # App-level crash fallback (class component)
        │   ├── Navbar.jsx           # Dynamic auth-aware navigation
        │   ├── PropertyCard.jsx     # Card with favorite toggle + availability badge
        │   ├── PropertySkeleton.jsx # Shimmer loading placeholder
        │   ├── Map.jsx              # Leaflet map with property pin
        │   ├── ProtectedRoute.jsx   # Guards auth + location requirements
        │   └── ...                  # HeroSection, Footer, CTASection, etc.
        ├── context/
        │   └── AuthContext.jsx      # Auth state, login/register/logout, toggleFavorite
        ├── pages/
        │   ├── Home.jsx             # Location-aware property discovery feed
        │   ├── ViewAllProperties.jsx# Filterable property explorer
        │   ├── Details.jsx          # Full property page + booking + review
        │   ├── MyBookings.jsx       # User's visit history + review submission
        │   ├── SavedProperties.jsx  # User's favorited properties
        │   ├── OwnerDashboard.jsx   # Owner's listings + bookings manager
        │   ├── AddProperty.jsx      # Property creation form with image upload
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   └── SetLocation.jsx
        ├── services/
        │   └── api.js               # Axios instance with auth interceptor
        ├── App.jsx                  # Route definitions
        └── main.jsx                 # App entry with ErrorBoundary + HelmetProvider
```

---

## 🗄 Data Models

### User
| Field | Type | Notes |
|---|---|---|
| `name` | String | |
| `email` | String | |
| `password` | String | bcrypt hashed |
| `phone` | String | |
| `role` | `[String]` | `["user"]`, `["owner"]`, `["admin"]` |
| `savedProperties` | `[ObjectId]` | Ref → `Property` |
| `location` | `{ lat, lng, name }` | User's set location |

### Property
| Field | Type | Notes |
|---|---|---|
| `ownerId` | ObjectId | Ref → `User` |
| `type` | String | `PG`, `Hostel`, `Flat` |
| `category` | String | `pg`, `flat`, `student`, `working`, `family` |
| `genderPreference` | String | `boys`, `girls`, `any` |
| `price`, `deposit`, `electricity`, `foodCost` | Number | Monthly costs |
| `images` | `[String]` | Azure Blob / local URLs |
| `coordinates` | `{ lat, lng }` | Display coordinates |
| `locationPoint` | GeoJSON Point | For `$near` geospatial queries |
| `availability` | String | `available`, `occupied`, `next_month` |
| `avgRating`, `totalReviews` | Number | Aggregated from reviews |

### Booking
| Field | Type | Notes |
|---|---|---|
| `userId` | ObjectId | Ref → `User` |
| `propertyId` | ObjectId | Ref → `Property` |
| `date`, `timeSlot` | String | Visit schedule |
| `status` | String | `pending` → `confirmed` / `rejected` → `visited` / `cancelled` |

### Review
| Field | Type | Notes |
|---|---|---|
| `propertyId` | ObjectId | Ref → `Property` |
| `userId` | ObjectId | Ref → `User` |
| `rating` | Number | 1–5 |
| `comment` | String | |

---

## 📡 API Reference

> All protected routes require `Authorization: Bearer <token>` header.

### Auth — `/api/auth`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/register` | ❌ | Register a new user |
| `POST` | `/login` | ❌ | Login and receive JWT |

### User — `/api/user`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/me` | ✅ | Get current user profile (with populated savedProperties) |
| `PUT` | `/profile` | ✅ | Update name, phone, profileImage |
| `POST` | `/location` | ✅ | Save user's GPS/manual location |
| `POST` | `/favorites/:propertyId` | ✅ | Add a property to saved list |
| `DELETE` | `/favorites/:propertyId` | ✅ | Remove a property from saved list |

### Property — `/api/property`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/list` | ❌ | Fetch all properties |
| `GET` | `/search` | ❌ | Filter by price, category, gender, location |
| `GET` | `/details/:id` | ❌ | Full property details (populated owner) |
| `GET` | `/my` | ✅ | Fetch properties owned by current user |
| `POST` | `/add` | ✅ | Create a property (multipart, uploads images to Azure) |
| `PUT` | `/update/:id` | ✅ | Update property fields |
| `DELETE` | `/delete/:id` | ✅ | Delete a property (owner only) |

### Booking — `/api/booking`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/book` | ✅ | Submit a visit request |
| `GET` | `/user` | ✅ | Get all bookings for the logged-in user |
| `GET` | `/owner` | ✅ | Get all bookings for the owner's properties |
| `PUT` | `/status/:id` | ✅ | Update booking status (owner/admin) |

### Review — `/api/review`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/add` | ✅ | Submit a review (only after `visited` booking) |
| `GET` | `/:propertyId` | ❌ | Fetch all reviews for a property |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local) or Azure Cosmos DB for MongoDB

### 1. Clone the repository
```bash
git clone https://github.com/your-username/apna-space.git
cd apna-space
```

### 2. Setup the Backend
```bash
cd backend
npm install
```

Create a `.env` file (see [Environment Variables](#-environment-variables) below), then:
```bash
# Optional: seed the database with demo data
node seedAdvanced.js

# Start the server
npm start
```
Backend runs on `http://localhost:5000`.

### 3. Setup the Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## 🔑 Environment Variables

Create `backend/.env` with the following keys:

```env
# ─── Core ───────────────────────────────────────────
PORT=5000
JWT_SECRET=your_strong_secret_key_here
FRONTEND_URL=http://localhost:5173

# ─── Database ────────────────────────────────────────
# Local MongoDB
MONGO_URI=mongodb://localhost:27017/apnaspace

# OR: Azure Cosmos DB for MongoDB (vCore)
# MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongocluster.cosmos.azure.com/?tls=true&authMechanism=SCRAM-SHA-256&retrywrites=false&maxIdleTimeMS=120000

# ─── Azure Blob Storage (optional — local fallback if unset) ──
# AZURE_STORAGE_CONNECTION_STRING=DefaultEndpointsProtocol=https;AccountName=...
# AZURE_STORAGE_CONTAINER=property-images
```

> **Note:** If `AZURE_STORAGE_CONNECTION_STRING` is not set, image uploads automatically fall back to the local `backend/uploads/` directory with no code changes required.

---

## ☁️ Azure Cloud Setup

### Azure Blob Storage (Image Uploads)
1. Create an **Azure Storage Account** in the Azure Portal.
2. Create a container named `property-images` (or your custom name).
3. Copy the **Connection String** from *Access keys*.
4. Set `AZURE_STORAGE_CONNECTION_STRING` and `AZURE_STORAGE_CONTAINER` in `.env`.

### Azure Cosmos DB (Database)
1. Create an **Azure Cosmos DB for MongoDB (vCore)** cluster.
2. Copy the connection string (format: `mongodb+srv://...`).
3. Replace the `MONGO_URI` value in `.env`.
4. No Mongoose code changes needed — it's fully compatible.

### Deployment
| Service | Platform |
|---|---|
| **Frontend** | Azure Static Web Apps / Vercel |
| **Backend** | Azure App Service / Render |

---

## 👥 User Roles & Permissions

| Role | Capabilities |
|---|---|
| **Guest** | Browse properties, search, view details |
| **User** | All guest features + Save favorites, book visits, leave reviews |
| **Owner** | All user features + Add/edit/delete listings, manage bookings |
| **Admin** | All owner features + Platform-level management |

---

## 🔄 Booking Lifecycle

```
User requests visit
        │
        ▼
   [ PENDING ]
        │
   Owner reviews
   ┌────┴────┐
   ▼         ▼
[CONFIRMED] [REJECTED]
   │
   Owner marks visit done
   │
   ▼
 [VISITED]  ←── User can now submit a ⭐ Review
   │
   (User may cancel at any stage → [CANCELLED])
```

---

## 📸 Key Pages

| Page | Route | Description |
|---|---|---|
| Home | `/home` | Location-based property feed by type |
| Explore | `/properties` | Filterable full property browser |
| Details | `/property/:id` | Gallery, map, pricing, booking |
| My Bookings | `/my-bookings` | Visit tracker + review form |
| Saved | `/saved` | Favorited properties |
| Owner Dashboard | `/owner-dashboard` | Listing & booking management |
| Add Property | `/add-property` | Multi-image property form |

---

<div align="center">

Made with ❤️ for students and working professionals finding their next home.

</div>
