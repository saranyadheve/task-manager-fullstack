# Anti-Gravity Frontend

A modern, responsive React frontend for the Anti-Gravity task management application.

## Features

- 🔐 **User Authentication** — Secure signup/login with JWT
- 🛡️ **Protected Routes** — Access dashboard only when authenticated
- 📋 **Task Management** — Create, read, update, and delete tasks
- 🎨 **Modern UI** — Built with Tailwind CSS for responsive design
- ⚡ **Fast & Responsive** — Optimized for all devices
- 🔄 **Real-time Sync** — Tasks sync instantly with the backend

## Tech Stack

- **React 18** — UI framework
- **React Router v6** — Client-side routing
- **Axios** — HTTP client
- **Tailwind CSS** — Utility-first CSS framework
- **Context API** — State management

## Getting Started

```bash
cd client
npm install
npm start
```

The frontend will be available at `http://localhost:3000`.

## Environment Variables

Create a `.env` file in the `client` folder:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Project Structure

```
src/
├── components/        # Reusable React components
├── pages/             # Page components (Login, Signup, Dashboard)
├── context/           # Auth context for state management
├── services/          # API service for backend communication
├── App.js             # Main app component
└── index.js           # React entry point
```

## How It Works

1. **Authentication Flow**
   - Users sign up or log in with email/password
   - JWT token is generated and stored in localStorage
   - Token is automatically attached to all API requests

2. **Protected Routes**
   - The `ProtectedRoute` component checks if user is authenticated
   - If not, redirects to login page
   - Shows loading spinner while checking auth status

3. **Task Management**
   - Dashboard displays all user tasks
   - Create: Add new tasks via the input form
   - Update: Edit task text or mark as completed
   - Delete: Remove tasks permanently

## Notes

- The app connects to the backend at `http://localhost:5000`
- Make sure the backend server is running before starting the frontend
- Tasks are user-specific and require authentication
