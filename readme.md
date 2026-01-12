# BusGo - Bus Ticket Booking System

A complete full-stack bus ticket booking application with separate user and admin panels.

## Features

### User Features
- User registration and authentication
- Search buses by route and date
- Book bus tickets
- View and manage bookings
- Cancel bookings
- Responsive design

### Admin Features
- Admin/Staff authentication
- Dashboard with statistics
- Manage buses (Create, Read, Update, Delete)
- View all bookings with filters
- Export bookings to CSV
- View all registered users
- Manage staff members (Admin only)
- Role-based access control

## Tech Stack

**Frontend:**
- React with Vite
- React Router
- Axios
- Lucide React (icons)

**Backend:**
- Express.js
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bus-booking
JWT_SECRET=your_jwt_secret_key_change_this_in_production
```

4. Start MongoDB service (if running locally)

5. Create initial admin account:
```bash
node createAdmin.js
```

This creates an admin with:
- Email: admin@busgo.com
- Password: admin123
(Change password after first login!)

6. Create sample buses (optional):
```bash
node createSampleBuses.js
```

7. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:5173

## Usage

### User Portal
1. Go to http://localhost:5173
2. Register a new account or login
3. Search for buses
4. Book tickets
5. View your bookings

### Admin Portal
1. Go to http://localhost:5173/admin/login
2. Login with admin credentials:
   - Email: admin@busgo.com
   - Password: admin123
3. Access admin dashboard
4. Manage buses, bookings, users, and staff

## Project Structure
```
bus-booking/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Admin.js
│   │   ├── Bus.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── buses.js
│   │   ├── bookings.js
│   │   └── admin.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── adminAuth.js
│   ├── createAdmin.js
│   ├── createSampleBuses.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    └── src/
        ├── components/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── SearchBuses.jsx
        │   ├── MyBookings.jsx
        │   ├── AdminLogin.jsx
        │   ├── AdminDashboard.jsx
        │   ├── ManageBuses.jsx
        │   ├── ManageBookings.jsx
        │   ├── ManageUsers.jsx
        │   ├── ManageStaff.jsx
        │   ├── Navbar.jsx
        │   ├── AdminNavbar.jsx
        │   ├── BookingModal.jsx
        │   ├── BusModal.jsx
        │   └── StaffModal.jsx
        ├── App.jsx
        ├── main.jsx
        └── index.css
```

## API Endpoints

### User Endpoints
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user
- GET `/api/buses/search` - Search buses
- POST `/api/bookings` - Create booking
- GET `/api/bookings/my-bookings` - Get user bookings
- PATCH `/api/bookings/:id/cancel` - Cancel booking

### Admin Endpoints
- POST `/api/admin/login` - Admin login
- POST `/api/admin/create-staff` - Create staff (Admin only)
- GET `/api/admin/staff` - Get all staff (Admin only)
- DELETE `/api/admin/staff/:id` - Delete staff (Admin only)
- GET `/api/admin/stats` - Get dashboard statistics
- GET `/api/admin/bookings` - Get all bookings
- GET `/api/admin/users` - Get all users
- PUT `/api/admin/buses/:id` - Update bus
- DELETE `/api/admin/buses/:id` - Delete bus

## Security Features
- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Protected routes
- Input validation

## Default Credentials

**Admin:**
- Email: admin@busgo.com
- Password: admin123

**Note:** Please change the default admin password after first login for security.

## License

MIT