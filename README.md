# Anti-Gravity - Task Management Web Application

A full-stack task management application built with **React.js** (frontend) and **Node.js + Express** (backend). Featuring secure authentication, protected routes, and a modern responsive UI with Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+ and **npm**
- Backend server runs on `http://localhost:5000`
- Frontend dev server runs on `http://localhost:3000`

### Start Both Servers

**Terminal 1 — Start Backend:**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 — Start Frontend:**
```bash
cd client
npm install
npm start
```

The app will open at `http://localhost:3000`.

## 📋 Features

### 🔐 Authentication & Security
- User registration with name, email, and password
- Secure login with JWT tokens
- Password hashing using **bcryptjs**
- Protected routes that require authentication
- Auto-login on page refresh (if token exists)

### 🛡️ Authorization
- Dashboard accessible only after login
- User-specific task data isolation
- Logout clears auth state and redirects to login

### 📝 Task Management (CRUD)
- **Create** — Add new tasks via input form
- **Read** — Display all user tasks with status
- **Update** — Edit task text or mark as completed
- **Delete** — Remove tasks with confirmation
- Progress tracker showing completed tasks

### 🎨 User Experience
- Modern, responsive UI built with **Tailwind CSS**
- Gradient backgrounds and smooth transitions
- Loading states and error handling
- Real-time task sync with backend
- Clean, intuitive dashboard layout

## 🏗️ Project Structure

```
frontend-developer-task/
├── server/                      # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js               # MongoDB connection (with in-memory fallback)
│   ├── controllers/
│   │   ├── userController.js   # Auth logic (register, login, getMe)
│   │   └── taskController.js   # Task CRUD operations
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification
│   ├── models/
│   │   ├── User.js             # User schema with password hashing
│   │   └── Task.js             # Task schema
│   ├── routes/
│   │   ├── userRoutes.js       # Auth endpoints
│   │   └── taskRoutes.js       # Task endpoints
│   ├── index.js                # Express app entry point
│   ├── package.json            # Dependencies
│   ├── .env                    # Environment variables
│   └── README.md               # Backend documentation
│
└── client/                      # Frontend (React)
    ├── src/
    │   ├── components/
    │   │   ├── ProtectedRoute.js     # Route guard component
    │   │   ├── TaskForm.js           # Task input form
    │   │   ├── TaskList.js           # Task list container
    │   │   └── TaskItem.js           # Individual task component
    │   ├── context/
    │   │   └── AuthContext.js        # Auth state management
    │   ├── pages/
    │   │   ├── Login.js              # Login page
    │   │   ├── Signup.js             # Sign-up page
    │   │   └── Dashboard.js          # Task dashboard
    │   ├── services/
    │   │   └── api.js                # Axios API client
    │   ├── App.js                    # Main app component
    │   ├── index.js                  # React entry point
    │   └── index.css                 # Tailwind styles
    ├── public/
    │   └── index.html                # HTML template
    ├── package.json                  # Dependencies
    ├── .env                          # Environment variables
    └── README.md                     # Frontend documentation
```

## 🔗 API Endpoints

### User Routes
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/users` | Register new user | ❌ |
| POST | `/api/users/login` | Login user | ❌ |
| GET | `/api/users/me` | Get current user | ✅ |

### Task Routes
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/tasks` | Get all user tasks | ✅ |
| POST | `/api/tasks` | Create new task | ✅ |
| PUT | `/api/tasks/:id` | Update task | ✅ |
| DELETE | `/api/tasks/:id` | Delete task | ✅ |

## 🔐 Security Measures

- **Password Hashing** — bcryptjs with salt rounds
- **JWT Authentication** — Secure token-based auth
- **Protected Routes** — Frontend route guards + backend middleware
- **User Data Isolation** — Tasks are filtered by user ID on backend
- **CORS Enabled** — Allows frontend-backend communication
- **Token Storage** — Stored in localStorage (accessible to frontend)

## 💾 Database (MongoDB)

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Schema
```javascript
{
  user: ObjectId (ref: User, required),
  text: String (required),
  completed: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

**Note:** Backend uses `mongodb-memory-server` for local development when `MONGO_URI` is unavailable. For production, set `MONGO_URI` in `.env` to your MongoDB connection string.

## 🛠️ Environment Variables

### Server (`.env`)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/antigravity
JWT_SECRET=antigravity_secret_key_123
```

### Client (`.env`)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📦 Technologies Used

### Frontend
- **React 18** — UI framework
- **React Router v6** — Client-side routing
- **Axios** — HTTP client for API calls
- **Tailwind CSS** — Utility-first CSS framework
- **Context API** — State management

### Backend
- **Node.js** — JavaScript runtime
- **Express 5** — Web framework
- **MongoDB** — Document database
- **Mongoose** — ODM for MongoDB
- **JWT** — Authentication token
- **bcryptjs** — Password hashing

## 🎯 Application Workflow

```
User
  ↓
Opens http://localhost:3000
  ↓
[Auth Check] → Token valid? → Yes → Redirect to Dashboard
  ↓ No
[Sign Up / Login Page]
  ↓
Register / Login (POST /api/users or /api/users/login)
  ↓
[JWT Token Received] → Stored in localStorage
  ↓
[Dashboard Page] ← Token sent in Authorization header
  ↓
[Task Management]
  ├→ Create Task (POST /api/tasks)
  ├→ View Tasks (GET /api/tasks)
  ├→ Update Task (PUT /api/tasks/:id)
  └→ Delete Task (DELETE /api/tasks/:id)
  ↓
[Logout] → Clear token → Redirect to Login
```

## ✅ Testing the Application

### Sign Up Flow
1. Go to `http://localhost:3000`
2. Click "Sign up"
3. Enter name, email, and password
4. Click "Sign Up"
5. Redirected to Dashboard

### Task Management
1. Create a task by typing in the input field and clicking "Add Task"
2. View all your tasks below
3. Click "Edit" to modify task text
4. Click checkbox to mark task as completed
5. Click "Delete" to remove a task

### Logout
1. Click "Logout" in the top-right corner
2. Redirected to login page

## 🚀 Running Tests

**Backend API Test** (manual):
```bash
cd server
node api_test.js
```

This runs register → login → CRUD operations → getMe.

## 📝 Notes

- The in-memory MongoDB (`mongodb-memory-server`) is for local development only
- For production, install MongoDB and set `MONGO_URI` to your connection string
- Frontend runs on port 3000, backend on port 5000
- JWT tokens expire in 30 days (configurable in backend)
- All passwords are hashed with bcryptjs; plain text is never stored

## 🔮 Future Enhancements

- Task priority levels
- Due date reminders
- Search and filter functionality
- Role-based access control (RBAC)
- Docker containerization
- CI/CD pipeline
- Email notifications
- Dark mode
- Mobile app version

## 📄 License

This project is part of a frontend development learning task.

---

**Happy Task Managing! 🚀**
