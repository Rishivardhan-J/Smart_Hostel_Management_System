# Smart Hostel Management System - Backend

Production-ready backend API for the Smart Hostel Management System built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: Support for students, wardens, staff, advisors, and admins
- **Complaint System**: Submit, track, and manage hostel complaints
- **Leave Management**: Request and approve leave with dual approval workflow
- **Mess Reviews**: Rate and review mess meals with statistics
- **Email Notifications**: Automated emails for important events
- **Production-Ready**: Rate limiting, security headers, error handling, graceful shutdown

## 📋 Tech Stack

- **Runtime**: Node.js (v16+)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs, helmet, CORS, express-rate-limit
- **Validation**: express-validator
- **Email**: nodemailer
- **Logging**: morgan

## 🏗️ Architecture

```
server/
├── src/
│   ├── config/          # Database & email configuration
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API route definitions
│   ├── middleware/      # Auth, role, error handling
│   ├── utils/           # Email templates & helpers
│   └── app.js           # Express app setup
├── server.js            # Entry point
├── package.json
└── .env.example         # Environment variables template
```

## 🛠️ Installation

1. **Install dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   - MongoDB connection string
   - JWT secret key
   - Email credentials (Gmail recommended)
   - Frontend URL for CORS

3. **Start MongoDB**
   Ensure MongoDB is running locally or use MongoDB Atlas

## 🚦 Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000` (or your configured PORT)

## 📡 API Endpoints

### Authentication (`/api/v1/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (Protected)

### Complaints (`/api/v1/complaints`)
- `GET /` - Get all complaints (Protected)
- `POST /` - Create complaint (Student only)
- `GET /:id` - Get single complaint
- `PUT /:id/status` - Update status (Warden/Staff/Admin)
- `PUT /:id/assign` - Assign to staff (Warden/Admin)

### Leave Requests (`/api/v1/leaves`)
- `GET /` - Get all leave requests (Protected)
- `POST /` - Create leave request (Student only)
- `GET /:id` - Get single leave request
- `PUT /:id/approve` - Approve/reject leave (Warden/Advisor/Admin)

### Mess Reviews (`/api/v1/mess`)
- `GET /reviews` - Get all reviews (Protected)
- `POST /reviews` - Create review (Student only)
- `GET /stats` - Get statistics (Warden/Admin)

### Health Check
- `GET /health` - Server health status

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## 👥 User Roles

- **Student**: Submit complaints, request leaves, review mess
- **Warden**: Manage complaints, approve leaves, view statistics
- **Staff**: Handle assigned complaints
- **Advisor**: Approve leave requests
- **Admin**: Full system access

## 📧 Email Notifications

Automated emails are sent for:
- Leave request approvals/rejections
- Complaint status updates
- Leave request notifications to parents/advisors

## 🔒 Security Features

- JWT authentication with 24h expiry
- Password hashing with bcrypt
- Helmet for security headers
- CORS configuration
- Rate limiting (100 requests per 15 minutes)
- Input validation with express-validator
- MongoDB injection protection

## 📊 Response Format

All API responses follow this format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

## 🐛 Error Handling

Errors are handled globally with detailed messages:
```json
{
  "success": false,
  "message": "Error description"
}
```

## 📝 Environment Variables

See `.env.example` for all required environment variables:
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT
- `JWT_EXPIRE` - Token expiry time (default: 24h)
- `EMAIL_*` - Email service configuration
- `FRONTEND_URL` - Frontend URL for CORS

## 🚀 Deployment

1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Use strong JWT secret
4. Set up email service (Gmail App Password recommended)
5. Configure CORS for your frontend domain
6. Use process manager (PM2 recommended)

```bash
# Using PM2
pm2 start server.js --name shms-backend
```

## 📄 License

MIT

## 👨‍💻 Author

Smart Hostel Management System Team
