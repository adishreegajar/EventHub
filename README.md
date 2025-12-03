# Event Management & Registration System

A comprehensive MERN stack application for managing college events with features like online registration, QR code-based entry, and automated certificate generation.

## Features

### User Features
- 🏠 **Home Page** - Hero section with event highlights and statistics
- 📅 **Events Listing** - Browse all events with advanced filtering
- 📄 **Event Details** - Comprehensive event information with schedule, rules, and prizes
- ✍️ **Registration** - Easy registration process with QR code generation
- 🗓️ **Event Schedule** - Timetable view of all events
- 🏆 **Certificate Download** - Retrieve participation certificates

### Admin Features
- 📊 **Dashboard** - Overview with key metrics and statistics
- 🎯 **Event Management** - Create, edit, and delete events
- 👥 **Participant Management** - View and manage registrations
- 📱 **QR Scanner** - Scan QR codes for event entry
- 📜 **Certificate Management** - Generate and manage certificates

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- QRCode.react for QR code generation
- Font Awesome icons
- Custom CSS with modern design system

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- QRCode library for QR generation
- PDFKit for certificate generation
- Nodemailer for email notifications

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
# - MongoDB connection string
# - JWT secret
# - Email credentials

npm run dev
```

The backend will run on `http://localhost:5000`

## Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_jwt_secret_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
```

## API Endpoints

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Admin)
- `PUT /api/events/:id` - Update event (Admin)
- `DELETE /api/events/:id` - Delete event (Admin)

### Registrations
- `POST /api/registrations` - Create registration
- `GET /api/registrations` - Get all registrations (Admin)
- `GET /api/registrations/:id` - Get single registration
- `POST /api/registrations/verify` - Verify QR code

### Certificates
- `POST /api/certificates/generate` - Generate certificate
- `POST /api/certificates/find` - Find certificate by email/regId
- `GET /api/certificates` - Get all certificates (Admin)
- `POST /api/certificates/bulk-generate/:eventId` - Bulk generate

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/recent-registrations` - Recent registrations
- `GET /api/admin/upcoming-events` - Upcoming events
- `GET /api/admin/export/registrations/:eventId?` - Export to CSV

## Design System

### Colors
- Primary: #2563EB (Indigo/Royal Blue)
- Accent Orange: #F97316
- Accent Green: #22C55E
- Text Dark: #0F172A
- Background Light: #F9FAFB

### Typography
- Font Family: Poppins
- Headings: Bold, 700 weight
- Body: Regular, 400-500 weight

### Components
- Modern card-based design
- Gradient backgrounds
- Smooth animations and transitions
- Fully responsive layout
- Mobile-first approach

## Project Structure

```
EventManagement/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── AdminSidebar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── EventDetails.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Schedule.jsx
│   │   │   ├── Certificate.jsx
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── Events.jsx
│   │   │       ├── Participants.jsx
│   │   │       ├── QRScanner.jsx
│   │   │       └── Certificates.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
└── backend/
    ├── config/
    │   └── db.js
    ├── models/
    │   ├── Event.js
    │   ├── Registration.js
    │   └── Certificate.js
    ├── routes/
    │   ├── eventRoutes.js
    │   ├── registrationRoutes.js
    │   ├── certificateRoutes.js
    │   └── adminRoutes.js
    ├── server.js
    └── package.json
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Contact

For any queries or support, please contact: info@eventhub.com
