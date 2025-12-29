# Quick Setup Guide

## Prerequisites
- Node.js (v14+)
- MongoDB installed and running locally, OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Install Dependencies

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

### 2. Configure Backend

1. Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/civic-reporter
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

2. If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

3. Create the uploads directory:
```bash
cd backend
mkdir uploads
```

### 3. Start MongoDB

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start manually:
mongod
```

**Mac/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod
# OR
brew services start mongodb-community
```

### 4. Run the Application

**Option 1: Run both servers together (Recommended)**
```bash
# From root directory
npm run dev
```

**Option 2: Run servers separately**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### 6. Create Your First Account

1. Go to http://localhost:3000
2. Click "Login"
3. Click "Don't have an account? Register"
4. Fill in your details and select role (User or Admin)
5. Click "Register"

### 7. Create an Admin Account (Optional)

**Method 1: Register with Admin Role**
- During registration, select "Admin" role

**Method 2: Update in MongoDB**
```javascript
// Connect to MongoDB
mongo

// Switch to database
use civic-reporter

// Update user role
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the `MONGODB_URI` in `.env` file
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change `PORT` in backend `.env` file
- Update `proxy` in `frontend/package.json` if backend port changes

### Image Upload Issues
- Ensure `backend/uploads` directory exists
- Check file permissions on the uploads directory

### CORS Errors
- Ensure backend is running on port 5000
- Check `proxy` setting in `frontend/package.json`

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a strong `JWT_SECRET`
3. Configure proper MongoDB connection (Atlas recommended)
4. Set up proper file storage (AWS S3, Cloudinary, etc.)
5. Build frontend: `cd frontend && npm run build`
6. Serve frontend build with Express or a static file server

