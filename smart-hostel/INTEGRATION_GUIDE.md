# Frontend-Backend Integration Guide

## ✅ Integration Complete!

Your frontend is now connected to the backend API.

## What Was Fixed

### 1. **API Service Layer**
Created `src/services/api.js` with:
- Complete API client for all endpoints
- Automatic token handling from localStorage
- Error handling and logging
- Support for Auth, Complaints, Leaves, and Mess APIs

### 2. **Environment Configuration**
Created `.env` file:
```
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. **Complaints Page Integration**
Updated `ComplaintsPage.jsx`:
- ✅ Fetches complaints from backend on load
- ✅ Creates complaints via POST to backend
- ✅ Shows loading states
- ✅ Displays error messages
- ✅ Adds new complaints to list in real-time

### 4. **Data Structure Updates**
- Fixed category names to match backend validation
- Updated complaint list to use MongoDB `_id` field
- Fixed status display ("InProgress" vs "In Progress")
- Added empty state message

## How It Works Now

1. **Page Load**: Fetches all complaints from `/api/v1/complaints`
2. **Submit Complaint**: POSTs to `/api/v1/complaints`
3. **Success**: Adds complaint to list and shows alert
4. **Error**: Shows error message if not authenticated

## Important: Authentication Required

The backend requires JWT authentication for creating complaints. You need to:

1. **Register/Login** first to get a token
2. Token is stored in `localStorage.getItem('token')`
3. API automatically adds token to requests

## Next Steps

### Option 1: Add Login Page
Create a login/register page that:
- Calls `authAPI.login()` or `authAPI.register()`
- Stores the token in localStorage
- Redirects to complaints page

### Option 2: Test Without Auth (Temporary)
Temporarily disable auth on the complaints endpoint:

In `backend/src/routes/complaints.js`:
```js
// Change this line:
.post(protect, authorize('student'), complaintValidation, createComplaint);

// To this (for testing only):
.post(complaintValidation, createComplaint);
```

## API Usage Examples

### Login
```javascript
import { authAPI } from './services/api';

const login = async (email, password) => {
  const response = await authAPI.login({ email, password });
  localStorage.setItem('token', response.data.token);
};
```

### Fetch Complaints
```javascript
import { complaintsAPI } from './services/api';

const complaints = await complaintsAPI.getAll();
// or with filters:
const pending = await complaintsAPI.getAll({ status: 'Pending' });
```

### Create Complaint
```javascript
const newComplaint = await complaintsAPI.create({
  category: 'Electrical',
  location: 'Room 101',
  description: 'Light not working'
});
```

## Testing the Integration

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `cd smart-hostel && npm run dev`
3. **Register a user** (via Postman or create login page)
4. **Get the token** and store in localStorage
5. **Submit a complaint** through the UI
6. **Check MongoDB** - complaint should be saved!

## Verify in MongoDB

```bash
# Connect to MongoDB
mongosh

# Use the database
use shms

# Check complaints
db.complaints.find().pretty()
```

## All Available APIs

The `api.js` service includes:

- `authAPI.register()` - Register new user
- `authAPI.login()` - Login user
- `authAPI.getMe()` - Get current user
- `complaintsAPI.getAll()` - Get all complaints
- `complaintsAPI.create()` - Create complaint
- `complaintsAPI.updateStatus()` - Update complaint status
- `leavesAPI.getAll()` - Get leave requests
- `leavesAPI.create()` - Create leave request
- `messAPI.getReviews()` - Get mess reviews
- `messAPI.createReview()` - Submit review
- `messAPI.getStats()` - Get statistics

## CORS Note

The backend is configured to allow requests from `http://localhost:3000` (default Vite port). If your frontend runs on a different port, update the `.env` in the backend:

```env
FRONTEND_URL=http://localhost:5173  # Your actual port
```
