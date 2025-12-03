# Quick Start Guide

## Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

## Installation Steps

### 1. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Backend Environment
```bash
cd backend
cp .env.example .env
```

Edit `.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
```

### 4. Start MongoDB
If using local MongoDB:
```bash
mongod
```

Or use MongoDB Atlas cloud database.

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:3000

## First Steps

1. Open http://localhost:3000 in your browser
2. Browse the home page and events
3. Register for an event to see QR code generation
4. Access admin panel at http://localhost:3000/admin
5. Explore all features!

## Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check MONGODB_URI in .env file

**Port Already in Use:**
- Change PORT in backend .env
- Update VITE proxy in frontend/vite.config.js

**Dependencies Error:**
- Delete node_modules and package-lock.json
- Run npm install again

## Features to Test

✅ Event browsing and filtering
✅ Event registration with QR code
✅ Certificate search
✅ Admin dashboard
✅ Event management
✅ Participant tracking
✅ QR scanner interface

Enjoy your Event Management System! 🎉
