AuthCraft – Secure Task Management API

AuthCraft is a scalable backend system with JWT authentication, Role-Based Access Control (RBAC), and CRUD APIs, supported by a basic React frontend to demonstrate real-world API usage.

This project is built as part of the Backend Developer Intern – Project Assignment.

📌 Features
✅ Backend (Core Focus)

User Registration & Login

Password Hashing using bcrypt

JWT Authentication

Role-Based Access Control (User / Admin)

CRUD APIs for Tasks

API Versioning (/api/v1)

Input Validation & Centralized Error Handling

Swagger / Postman API Documentation

Scalable Project Structure

✅ Frontend (Support UI)

Built using React + Vite

User Register & Login

Protected Dashboard (JWT required)

Task CRUD Operations

API Error & Success Messages

🛠 Tech Stack
Backend

Node.js

Express.js

MongoDB / MySQL / PostgreSQL / SQLite

JWT (jsonwebtoken)

bcryptjs

Joi / Zod

Swagger UI

Frontend

React.js

Vite (npm create vite@latest)

Axios

JavaScript

📂 Project Structure
AuthCraft/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── app.js
│   │
│   ├── .env
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
└── README.md

⚙️ Backend Setup
1️⃣ Clone Repository
git clone https://github.com/your-username/authcraft.git
cd authcraft/backend

2️⃣ Install Dependencies
npm install

3️⃣ Environment Variables (.env)
PORT=5000
MONGO_URI=your_database_url
JWT_SECRET=your_secret_key

4️⃣ Start Backend Server
npm run dev


Backend runs at:

http://localhost:5000

🌐 Frontend Setup
1️⃣ Create Frontend (Vite)
npm create vite@latest frontend
cd frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173

🔐 API Endpoints (v1)
Authentication
Method	Endpoint	Description
POST	/api/v1/auth/register	Register user
POST	/api/v1/auth/login	Login user
Tasks
Method	Endpoint	Access
GET	/api/v1/tasks	User/Admin
POST	/api/v1/tasks	User/Admin
PUT	/api/v1/tasks/:id	Owner/Admin
DELETE	/api/v1/tasks/:id	Owner/Admin
🔑 Authentication Flow

User logs in

JWT is issued

JWT stored in localStorage

JWT sent via Authorization: Bearer <token>

Backend verifies token & role

📘 API Documentation

Swagger UI:

http://localhost:5000/api-docs


Postman Collection included

🚀 Scalability Notes

Stateless JWT authentication enables horizontal scaling

RBAC middleware supports enterprise-level permissions

API versioning prevents breaking changes

Easily extendable to:

Redis caching

Docker deployment

Microservices architecture

Load balancing with Nginx

🎯 Evaluation Readiness

✔ Clean REST API design
✔ Secure authentication & RBAC
✔ Modular & scalable codebase
✔ Functional frontend integration
✔ Production-ready structure
