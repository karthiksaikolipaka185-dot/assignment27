# Student Course Management System

A full-stack MERN application to manage Students, Courses, and Instructors.

## Features
- **Student Management:** View, add, and delete students.
- **Course Management:** Create courses and view registered students and instructors.
- **Instructor Management:** Assign instructors to courses.
- **Relationships Model:**
  - One-to-many: Instructor to Courses
  - Many-to-many: Students to Courses
- **Modern UI:** Built with React, Vite, and TailwindCSS v4 with glassmorphic and elegant sleek designs.

## Prerequisites
- Node.js (v18+)
- Local MongoDB running on default port `27017` or a MongoDB Atlas URI (which you can substitute in the `server/.env` file).

## How to Run the App

1. **Start the Backend Server**
   ```bash
   cd server
   npm install
   npm start
   # It runs on http://localhost:5000 by default. Make sure MongoDB is running.
   ```

2. **Start the Frontend Application**
   ```bash
   cd client
   npm install
   npm run dev
   ```

3. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`). Have fun exploring the aesthetically pleasing and dynamic UI!
