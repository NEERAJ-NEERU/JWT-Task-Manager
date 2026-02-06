# JWT Task Manager - Backend API

A secure, scalable REST API built with Node.js and Express featuring JWT authentication, Role-Based Access Control (RBAC), and complete CRUD operations for task management.

## Features

✅ **User Authentication**
- User registration with email validation
- Secure login with JWT tokens
- Password hashing with bcryptjs
- Token expiry management

✅ **Role-Based Access Control (RBAC)**
- Two-tier role system: User and Admin
- Route protection based on user roles
- Granular permission control

✅ **Task Management (CRUD)**
- Create, Read, Update, Delete tasks
- Task filtering by status and priority
- User-specific task views
- Admin oversight capabilities

✅ **Security**
- JWT token-based authentication
- Password hashing and validation
- Input sanitization
- CORS enabled
- Security headers with Helmet

✅ **API Documentation**
- Swagger UI integration
- Interactive API testing
- Auto-generated API documentation

✅ **Code Quality**
- Clean, modular architecture
- Error handling middleware
- Validation middleware
- Environmental configuration

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Security**: bcryptjs, Helmet, CORS
- **Validation**: Joi
- **Documentation**: Swagger UI

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB running locally or connection URI

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jwt-task-manager
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRY=7d
NODE_ENV=development
```

4. **Start the server**

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will start on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201)**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200)**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Task Endpoints

#### Create Task
```
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the JWT task manager",
  "priority": "high"
}
```

**Response (201)**
```json
{
  "message": "Task created successfully",
  "task": {
    "_id": "task_id",
    "title": "Complete project",
    "description": "Finish the JWT task manager",
    "status": "pending",
    "priority": "high",
    "createdBy": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "createdAt": "2025-02-05T10:00:00Z",
    "updatedAt": "2025-02-05T10:00:00Z"
  }
}
```

#### Get All Tasks
```
GET /tasks
Authorization: Bearer <token>
```

**Query Parameters**
- `status`: pending | in-progress | completed
- `priority`: low | medium | high
- `assignedTo`: user_id

**Response (200)**
```json
{
  "count": 5,
  "tasks": [
    {
      "_id": "task_id",
      "title": "Complete project",
      "description": "Finish the JWT task manager",
      "status": "pending",
      "priority": "high",
      "createdBy": { ... },
      "createdAt": "2025-02-05T10:00:00Z",
      "updatedAt": "2025-02-05T10:00:00Z"
    }
  ]
}
```

#### Get Single Task
```
GET /tasks/:id
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "_id": "task_id",
  "title": "Complete project",
  "description": "Finish the JWT task manager",
  "status": "pending",
  "priority": "high",
  "createdBy": { ... },
  "assignedTo": null,
  "createdAt": "2025-02-05T10:00:00Z",
  "updatedAt": "2025-02-05T10:00:00Z"
}
```

#### Update Task
```
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "in-progress",
  "priority": "medium",
  "assignedTo": "user_id"
}
```

**Response (200)**
```json
{
  "message": "Task updated successfully",
  "task": { ... }
}
```

#### Delete Task
```
DELETE /tasks/:id
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "message": "Task deleted successfully"
}
```

#### Get All Users (Admin only)
```
GET /tasks/admin/users
Authorization: Bearer <admin_token>
```

**Response (200)**
```json
{
  "count": 2,
  "users": [
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2025-02-05T10:00:00Z",
      "updatedAt": "2025-02-05T10:00:00Z"
    }
  ]
}
```

## API Documentation

### Interactive Swagger UI
After starting the server, visit:
```
http://localhost:5000/api-docs
```

This provides an interactive interface to test all API endpoints.

## Project Structure

```
/backend
│
├── /src
│   ├── /config
│   │   ├── database.js          # MongoDB connection
│   │   └── swagger.js           # Swagger configuration
│   │
│   ├── /controllers
│   │   ├── authController.js    # Auth logic (register, login)
│   │   └── taskController.js    # Task CRUD logic
│   │
│   ├── /middleware
│   │   └── authMiddleware.js    # JWT verification & RBAC
│   │
│   ├── /models
│   │   ├── User.js              # User schema
│   │   └── Task.js              # Task schema
│   │
│   ├── /routes
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── taskRoutes.js        # Task endpoints
│   │
│   ├── /utils
│   │   └── errorHandler.js      # Error handling
│   │
│   └── app.js                   # Express app setup
│
├── .env                         # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Security Features

### Password Security
- Passwords are hashed using bcryptjs with salt rounds of 10
- Passwords are never returned in API responses

### JWT Security
- Tokens are signed with a secret key
- Tokens have an expiration time (default: 7 days)
- Tokens should be stored securely on the client
- Tokens are validated on protected routes

### Input Validation
- All user inputs are validated
- Email format is checked
- Passwords have minimum length requirements
- Task fields are sanitized

### Error Handling
- Generic error messages to prevent information leakage
- Detailed logging in development mode
- Proper HTTP status codes

## Database Schema

### User Schema
```javascript
{
  name: String,           // User's full name
  email: String,          // Unique email
  password: String,       // Hashed password
  role: String,           // 'user' or 'admin'
  createdAt: Date,
  updatedAt: Date
}
```

### Task Schema
```javascript
{
  title: String,          // Task title
  description: String,    // Task description
  status: String,         // 'pending', 'in-progress', 'completed'
  priority: String,       // 'low', 'medium', 'high'
  createdBy: ObjectId,    // Reference to User
  assignedTo: ObjectId,   // Reference to User (optional)
  createdAt: Date,
  updatedAt: Date
}
```

## Role-Based Access Control

### User Role
- Can create their own tasks
- Can view tasks they created or are assigned to
- Can update their own tasks
- Can delete their own tasks

### Admin Role
- Can view all tasks
- Can update any task
- Can delete any task
- Can view all users

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid token" or "Token has expired"
}
```

### 403 Forbidden
```json
{
  "message": "Access Denied: Insufficient Permissions"
}
```

### 404 Not Found
```json
{
  "message": "Task not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error message"
}
```

## Testing the API

### Using Postman

1. **Register a user**
   - Method: POST
   - URL: http://localhost:5000/api/v1/auth/register
   - Body: JSON with name, email, password, confirmPassword

2. **Copy the returned token**

3. **Create a task**
   - Method: POST
   - URL: http://localhost:5000/api/v1/tasks
   - Headers: Authorization: Bearer <token>
   - Body: JSON with title, description, priority

4. **Get all tasks**
   - Method: GET
   - URL: http://localhost:5000/api/v1/tasks
   - Headers: Authorization: Bearer <token>

### Using Swagger UI
1. Visit http://localhost:5000/api-docs
2. All endpoints are documented and can be tested directly

## Scalability Considerations

### Current Architecture
- Monolithic Express server
- Single database connection
- In-memory request handling

### Scaling Strategies

#### 1. **Caching Layer (Redis)**
```
Benefits: Reduce database queries, faster response times
Implementation: Cache frequently accessed tasks, user data
TTL: 5-10 minutes for task listings
```

#### 2. **Database Optimization**
```
- Indexing: Index user emails, task createdBy field
- Partitioning: Split tasks by year/month for large datasets
- Read Replicas: Distribute read-heavy operations
```

#### 3. **Microservices Architecture**
```
- Auth Service: Handle authentication separately
- Task Service: Dedicated task management
- User Service: User management
- Communication: Message queues (RabbitMQ/Kafka)
```

#### 4. **Load Balancing**
```
- Deploy multiple instances behind a load balancer
- Use clustering (Node.js cluster module)
- Horizontal scaling with Docker Kubernetes
```

#### 5. **Logging & Monitoring**
```
- Winston/Bunyan for logging
- ELK Stack for log aggregation
- New Relic/DataDog for monitoring
- Sentry for error tracking
```

#### 6. **API Rate Limiting**
```
- Implement rate limiters to prevent abuse
- Use express-rate-limit package
- Set limits per IP or user
```

#### 7. **Background Jobs**
```
- Bull queues for async operations
- Email notifications
- Data cleanup tasks
- Report generation
```

#### 8. **Database Sharding**
```
- Shard tasks by userId for even distribution
- Geo-distributed databases
- Consistent hashing for sharding keys
```

## Development Tips

### Environment-Specific Configuration
```
NODE_ENV=development  # Enables detailed logging
NODE_ENV=production   # Minimal logging, optimized performance
```

### Common Issues

**Issue: "MongoError: connect ECONNREFUSED"**
- Solution: Ensure MongoDB is running locally or update MONGODB_URI in .env

**Issue: "JsonWebTokenError: invalid token"**
- Solution: Check token format (Bearer <token>), verify JWT_SECRET

**Issue: "Access Denied: Insufficient Permissions"**
- Solution: This endpoint requires admin role. Login with admin account.

## Future Enhancements

- [ ] Email notifications for task assignments
- [ ] File attachments for tasks
- [ ] Task comments and activity log
- [ ] Real-time updates with WebSockets
- [ ] Advanced filtering and search
- [ ] Task templates
- [ ] Integration with third-party services
- [ ] Mobile app authentication

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License

## Support

For issues and questions, please create a GitHub issue or contact support.

---

**Happy coding! 🚀**
