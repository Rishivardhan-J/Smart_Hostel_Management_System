# Quick Start Guide - Backend Server

## ✅ Backend is Running Successfully!

Your backend server is now running on: **http://localhost:5000**

## Current Status

✅ MongoDB Connected to localhost  
✅ Server running on port 5000  
✅ All warnings fixed  
✅ API endpoints ready

## Health Check

Test: http://localhost:5000/health

Expected response:
```json
{
  "success": true,
  "message": "Server is healthy",
  "data": {
    "uptime": 123.45,
    "timestamp": 1234567890,
    "environment": "development"
  }
}
```

## Test API Endpoints

### 1. Register a User (No Auth Required)

```bash
# PowerShell
Invoke-WebRequest -Uri "http://localhost:5000/api/v1/auth/register" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"name":"John Doe","email":"john@example.com","password":"password123","role":"student","hostel":"Block A","roomNumber":"101","phone":"9876543210"}' `
  -UseBasicParsing
```

### 2. Login

```bash
Invoke-WebRequest -Uri "http://localhost:5000/api/v1/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"john@example.com","password":"password123"}' `
  -UseBasicParsing
```

Copy the `token` from the response!

### 3. Create a Complaint (Requires Token)

```bash
$token = "YOUR_JWT_TOKEN_HERE"

Invoke-WebRequest -Uri "http://localhost:5000/api/v1/complaints" `
  -Method POST `
  -ContentType "application/json" `
  -Headers @{"Authorization"="Bearer $token"} `
  -Body '{"category":"Electrical","location":"Room 101","description":"Light not working"}' `
  -UseBasicParsing
```

### 4. Get All Complaints (Requires Token)

```bash
Invoke-WebRequest -Uri "http://localhost:5000/api/v1/complaints" `
  -Headers @{"Authorization"="Bearer $token"} `
  -UseBasicParsing
```

## Using with Frontend

Your frontend is already configured to connect to this backend!

1. **Start Frontend**: Open new terminal
   ```bash
   cd e:\SHMS\smart-hostel
   npm run dev
   ```

2. **Register via Frontend or API** (see above)

3. **Store Token in Browser**:
   - Open browser console (F12)
   - Run: `localStorage.setItem('token', 'YOUR_TOKEN_HERE')`

4. **Submit Complaints** - Now works with database!

## Verify Database

Check MongoDB to see stored data:

```bash
# Connect to MongoDB
mongosh

# Use database
use shms

# View users
db.users.find().pretty()

# View complaints
db.complaints.find().pretty()

# Count documents
db.complaints.countDocuments()
```

## Stop Server

Press `Ctrl+C` in the terminal running the backend

## Restart Server

```bash
npm run dev
```

## Issues Fixed

✅ Removed port conflict (killed old processes)  
✅ Fixed Mongoose deprecation warnings  
✅ Fixed duplicate index warning  
✅ Server starts cleanly without errors

## Next Steps

1. Test registration endpoint
2. Login and get token
3. Use token in frontend (localStorage)
4. Submit complaints and verify in MongoDB!

Enjoy your production-ready backend! 🚀
