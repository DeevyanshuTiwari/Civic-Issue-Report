# Civic Reporter

A comprehensive web application for reporting and managing civic issues in local communities. Built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Features:**
  - Report civic issues with location, photos, and descriptions
  - Track report status from submission to resolution
  - View analytics and statistics
  - Filter and manage personal reports

- **Admin Features:**
  - View all reported issues
  - Update report status
  - Delete reports
  - View detailed report information with maps and images

## Tech Stack

- **Frontend:** React, React Router, Leaflet (Maps), Recharts (Analytics)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd civic-issue-report
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/civic-reporter
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in the `.env` file.

5. **Run the application**
   
   From the root directory:
   ```bash
   npm run dev
   ```
   
   This will start both the backend server (port 5000) and frontend development server (port 3000).

   Or run them separately:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

## Usage

1. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

2. **Create an account**
   - Click "Login" on the landing page
   - Select "User" or "Admin" role
   - Register with email and password, or use Google sign-in

3. **Report an issue**
   - Click "Report an Issue"
   - Select location on the map
   - Fill in the form with category, address, photo, and description
   - Submit the report

4. **Admin Dashboard**
   - Login as admin
   - View all reports
   - Filter by category and status
   - Update report status or delete reports

## Project Structure

```
civic-issue-report/
├── backend/
│   ├── models/          # MongoDB models (User, Report)
│   ├── routes/         # API routes (auth, reports, admin)
│   ├── middleware/     # Authentication middleware
│   ├── uploads/         # Uploaded images
│   └── server.js       # Express server
├── frontend/
│   ├── public/         # Static files
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── context/    # React context (Auth)
│   │   ├── pages/      # Page components
│   │   └── App.js      # Main app component
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/me` - Get current user

### Reports
- `POST /api/reports` - Create new report
- `GET /api/reports/my-reports` - Get user's reports
- `GET /api/reports/:id` - Get single report
- `PUT /api/reports/:id` - Update report
- `DELETE /api/reports/:id` - Delete report
- `GET /api/reports/analytics/summary` - Get analytics

### Admin
- `GET /api/admin/reports` - Get all reports
- `GET /api/admin/reports/:id` - Get report details
- `PUT /api/admin/reports/:id/status` - Update report status
- `DELETE /api/admin/reports/:id` - Delete report

## Default Admin Account

To create an admin account, register with role "admin" or update the user role in MongoDB:

```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## Notes

- Image uploads are stored in `backend/uploads/`
- The application uses OpenStreetMap for map functionality
- Google OAuth is simplified for demo purposes - implement proper OAuth flow for production

## License

MIT License

