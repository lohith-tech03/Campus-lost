# 🔍 Campus Lost & Found Portal

**Sai University — Web Technology & Internet Programming Project**

A full-stack web application that helps Sai University students report, search, and claim lost and found items on campus.

---

## 📋 Table of Contents

- [Project Introduction](#project-introduction)
- [Objectives](#objectives)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing with Postman](#testing-with-postman)
- [Deployment](#deployment)
- [Demo Accounts](#demo-accounts)

---

## 📖 Project Introduction

The Campus Lost & Found Portal is a web-based platform designed for Sai University students and staff to report lost items, log found items, search for missing belongings, and manage claims. The system includes role-based access with separate dashboards for regular users and administrators.

## 🎯 Objectives

1. Provide an easy-to-use interface for reporting lost and found items.
2. Allow users to search and filter items by category, location, and date.
3. Enable a claim management system with admin review and approval.
4. Implement secure user authentication and authorization.
5. Create a responsive design that works on all devices.

## ✨ Features

### User Features
- **User Registration & Login** — Secure account creation with JWT authentication.
- **Report Lost Items** — Submit detailed reports with images, location, and contact info.
- **Report Found Items** — Log found items to help reunite with owners.
- **Search & Filters** — Search by keyword, filter by category, location, type, and sort by date.
- **Submit Claims** — Claim found items with proof of ownership.
- **Personal Dashboard** — Track reported items and claim statuses.

### Admin Features
- **Admin Dashboard** — View statistics, charts, and manage all data.
- **Manage Users** — View and delete users.
- **Manage Listings** — Update item statuses (active/claimed/resolved).
- **Review Claims** — Approve or reject claims with notes.

### Additional Features
- **Date-based Sorting** — Sort items by newest or oldest.
- **Campus Building Filters** — Filter by specific campus locations.
- **Duplicate Item Alerts** — Warns when similar items have been recently reported.

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure |
| CSS3 | Styling & responsive design |
| JavaScript ES6+ | Frontend interactivity |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT authentication |
| multer | File/image uploads |
| cors | Cross-origin requests |
| dotenv | Environment variables |

## 📁 Project Structure

```
Campus-Lost-and-Found/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Auth logic (register, login)
│   │   ├── itemController.js      # CRUD for items
│   │   ├── claimController.js     # Claim operations
│   │   └── adminController.js     # Admin operations
│   ├── middleware/
│   │   ├── auth.js                # JWT & admin middleware
│   │   └── errorHandler.js        # Global error handler
│   ├── models/
│   │   ├── User.js                # User schema
│   │   ├── Item.js                # Item schema
│   │   └── Claim.js               # Claim schema
│   ├── routes/
│   │   ├── auth.js                # Auth routes
│   │   ├── items.js               # Item routes
│   │   ├── claims.js              # Claim routes
│   │   └── admin.js               # Admin routes
│   ├── uploads/                   # Uploaded images
│   ├── server.js                  # Express app entry point
│   ├── seed.js                    # Database seed script
│   ├── package.json               # Dependencies
│   ├── .env                       # Environment variables
│   └── .env.example               # Example env file
├── frontend/
│   ├── css/
│   │   └── style.css              # Complete stylesheet
│   ├── js/
│   │   ├── api.js                 # API helper functions
│   │   ├── auth.js                # Authentication utilities
│   │   ├── main.js                # Shared utilities
│   │   ├── dashboard.js           # Dashboard logic
│   │   ├── admin.js               # Admin dashboard logic
│   │   ├── items.js               # Items listing logic
│   │   └── claims.js              # Claims logic
│   ├── index.html                 # Home page
│   ├── login.html                 # Login page
│   ├── register.html              # Registration page
│   ├── dashboard.html             # User dashboard
│   ├── lost-items.html            # Lost items listing
│   ├── found-items.html           # Found items listing
│   ├── item-details.html          # Item detail page
│   ├── report-item.html           # Report lost/found form
│   ├── claims.html                # User claims page
│   └── admin.html                 # Admin dashboard
├── postman/
│   └── Campus-Lost-Found-API.postman_collection.json
├── README.md
└── .gitignore
```

## 🚀 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local via MongoDB Compass or MongoDB Atlas)
- **Git** (optional, for cloning)

### Step 1: Navigate to the Project Directory
```bash
cd Campus-Lost-and-Found
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables
Edit the `backend/.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campus-lost-and-found
JWT_SECRET=campus_lost_found_jwt_secret_key_sai_university_2024
JWT_EXPIRE=7d
```

For **MongoDB Atlas**, replace the URI with your Atlas connection string.

## 🗄️ Database Setup

### Option 1: MongoDB Compass (Local)
1. Open MongoDB Compass.
2. Connect to `mongodb://localhost:27017`.
3. The database `campus-lost-and-found` will be created automatically when the server starts.

### Option 2: MongoDB Atlas (Cloud)
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist your IP.
3. Copy the connection string and update `MONGODB_URI` in `.env`.

### Seed the Database
Run the seed script to insert sample data (4 users + 12 items + 1 claim):
```bash
cd backend
node seed.js
```

## ▶️ Running the Application

### Start the Backend Server
```bash
cd backend
npm run dev
```

The server starts at: **http://localhost:5000**

### Access the Application
Open your browser and visit: **http://localhost:5000**

The backend serves both the API and the frontend static files, so you only need to run one server.

## 📡 API Documentation

### Authentication APIs

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Item APIs

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/items` | Get all items (with filters) | No |
| GET | `/api/items/:id` | Get single item | No |
| POST | `/api/items` | Create item (multipart) | Yes |
| PUT | `/api/items/:id` | Update item | Yes (Owner) |
| DELETE | `/api/items/:id` | Delete item | Yes (Owner) |

**Query Parameters for GET /api/items:**
- `type` — lost or found
- `category` — Electronics, Books, etc.
- `location` — Library, Cafeteria, etc.
- `search` — keyword search
- `sort` — newest or oldest
- `page` — page number
- `limit` — items per page

### Claim APIs

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/claims` | Submit a claim | Yes |
| GET | `/api/claims` | Get user's claims | Yes |
| GET | `/api/claims/:id` | Get single claim | Yes |
| PUT | `/api/claims/:id` | Update claim status | Yes (Admin) |

### Admin APIs

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/admin/dashboard` | Dashboard statistics | Admin |
| GET | `/api/admin/users` | List all users | Admin |
| DELETE | `/api/admin/users/:id` | Delete a user | Admin |
| GET | `/api/admin/items` | List all items | Admin |
| PUT | `/api/admin/items/:id` | Update item status | Admin |
| PUT | `/api/admin/claims/:id` | Approve/reject claim | Admin |

## 🧪 Testing with Postman

1. Import the Postman collection from `postman/Campus-Lost-Found-API.postman_collection.json`.
2. Make sure the backend server is running.
3. Run the requests in order (1-10) as they depend on tokens and IDs from previous requests.

### Test Cases:
1. ✅ Successful user registration
2. ✅ Successful user login
3. ✅ Invalid login credentials
4. ✅ Retrieve all items
5. ✅ Retrieve a single item
6. ✅ Create a new item (authenticated)
7. ✅ Update an item
8. ✅ Submit a claim
9. ✅ Unauthorized API access (no token)
10. ✅ Admin claim approval

## 🌐 Deployment

### Frontend — Vercel
1. Push the `frontend/` folder to a GitHub repository.
2. Import to Vercel and deploy.
3. Update API URLs in `frontend/js/api.js` to point to the backend URL.

### Backend — Render
1. Push the `backend/` folder to a GitHub repository.
2. Create a new Web Service on Render.
3. Set build command: `npm install`
4. Set start command: `node server.js`
5. Add environment variables (PORT, MONGODB_URI, JWT_SECRET).

### Database — MongoDB Atlas
Use a MongoDB Atlas connection string in the `MONGODB_URI` environment variable for the deployed backend.

## 👤 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@sai.university | admin123 |
| User | rahul@sai.university | password123 |
| User | priya@sai.university | password123 |
| User | arjun@sai.university | password123 |

---

**Developed for Sai University — Web Technology & Internet Programming Course**
