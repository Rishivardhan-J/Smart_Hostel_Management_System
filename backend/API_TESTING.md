# API Testing Examples

## 1. Health Check
GET http://localhost:5000/health

---

## 2. Register Student
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "hostel": "Block A",
  "roomNumber": "101",
  "phone": "9876543210"
}

---

## 3. Login
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

### Save the token from response!

---

## 4. Get Current User
GET http://localhost:5000/api/v1/auth/me
Authorization: Bearer YOUR_JWT_TOKEN_HERE

---

## 5. Create Complaint
POST http://localhost:5000/api/v1/complaints
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE

{
  "category": "Electrical",
  "location": "Room 101, Block A",
  "description": "Light not working in my room since yesterday"
}

---

## 6. Get All Complaints
GET http://localhost:5000/api/v1/complaints?page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN_HERE

---

## 7. Get Complaint by ID
GET http://localhost:5000/api/v1/complaints/COMPLAINT_ID
Authorization: Bearer YOUR_JWT_TOKEN_HERE

---

## 8. Create Leave Request
POST http://localhost:5000/api/v1/leaves
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE

{
  "fromDate": "2026-03-01",
  "toDate": "2026-03-05",
  "reason": "Family function",
  "addressDuringLeave": "123 Main Street, City",
  "parentEmail": "parent@example.com",
  "advisorEmail": "advisor@example.com"
}

---

## 9. Get All Leaves
GET http://localhost:5000/api/v1/leaves?status=Pending
Authorization: Bearer YOUR_JWT_TOKEN_HERE

---

## 10. Submit Mess Review
POST http://localhost:5000/api/v1/mess/reviews
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE

{
  "mealType": "Lunch",
  "rating": 4,
  "comment": "Food was good today!"
}

---

## 11. Get Mess Reviews
GET http://localhost:5000/api/v1/mess/reviews?mealType=Lunch
Authorization: Bearer YOUR_JWT_TOKEN_HERE

---

## 12. Get Mess Statistics (Warden/Admin only)
GET http://localhost:5000/api/v1/mess/stats
Authorization: Bearer WARDEN_OR_ADMIN_JWT_TOKEN

---

## Testing with Postman or Thunder Client

1. Import this file or copy-paste requests
2. Replace YOUR_JWT_TOKEN_HERE with actual token from login
3. Replace COMPLAINT_ID, LEAVE_ID with actual IDs from creation
4. Test different roles by registering users with different roles

## Roles to Test

- student (default)
- warden
- staff
- advisor
- admin

## Notes

- All protected routes require: `Authorization: Bearer <token>`
- Tokens expire after 24 hours
- Rate limit: 100 requests per 15 minutes
- Student-specific fields (hostel, roomNumber) required only for student role
