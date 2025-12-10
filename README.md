# EDU-PULSE - Adaptive Learning Platform

A full-stack MERN (MongoDB, Express, React, Node.js) adaptive learning platform with separate Student and Admin interfaces. Features intelligent quiz difficulty adaptation based on student performance.

## 🌟 Features

### Student Features
- **Course Enrollment**: Browse and enroll in courses
- **Interactive Learning**: Text-based lessons with progress tracking
- **Adaptive Quizzes**: Mixed question types (Multiple Choice, True/False, Short Answer)
- **Smart Difficulty**: Quiz difficulty automatically adjusts based on performance
- **Progress Tracking**: Visual progress indicators and performance analytics
- **Results & Feedback**: Detailed quiz results with answer review

### Admin Features
- **Course Management**: Create, edit, and delete courses with lessons
- **Quiz Builder**: Dynamic quiz creation with multiple question types
- **Analytics Dashboard**: Comprehensive student performance insights
- **Difficulty Distribution**: Track student adaptive levels
- **Activity Monitoring**: Recent student activity and engagement metrics

### Technical Features
- JWT-based authentication
- Role-based access control (Student/Admin)
- Adaptive learning algorithm
- Modern, responsive UI with glassmorphism
- RESTful API architecture

## 🚀 Tech Stack

**Frontend:**
- React 18
- React Router v6
- Axios
- Modern CSS with animations
- React Icons

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- JSON Web Tokens (JWT)
- bcryptjs for password hashing
- Express Validator

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
\`\`\`bash
cd EDU-PULSE
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# Default MongoDB URI: mongodb://localhost:27017/edu-pulse
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd ../frontend
npm install
\`\`\`

## 🎯 Running the Application

### Start MongoDB
Make sure MongoDB is running on your system:
\`\`\`bash
# If using local MongoDB
mongod
\`\`\`

### Start Backend Server
\`\`\`bash
cd backend
npm start
# Server runs on http://localhost:5000
\`\`\`

### Start Frontend Development Server
\`\`\`bash
cd frontend
npm run dev
# App runs on http://localhost:5173
\`\`\`

## 👥 Default Demo Accounts

After registration, you can create accounts with these roles:

**Admin Account:**
- Email: admin@demo.com
- Password: admin123
- Role: Admin

**Student Account:**
- Email: student@demo.com
- Password: student123
- Role: Student

*Note: These are demo credentials for testing purposes.*

## 📁 Project Structure

\`\`\`
EDU-PULSE/
├── backend/
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & role middleware
│   ├── server.js        # Express server
│   └── .env             # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React context (Auth)
│   │   ├── pages/       # Page components
│   │   │   ├── student/ # Student pages
│   │   │   └── admin/   # Admin pages
│   │   ├── utils/       # Utilities (API)
│   │   ├── App.jsx      # Main app component
│   │   └── index.css    # Global styles
│   └── public/
└── README.md
\`\`\`

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course (Admin)
- `PUT /api/courses/:id` - Update course (Admin)
- `DELETE /api/courses/:id` - Delete course (Admin)
- `POST /api/courses/:id/enroll` - Enroll in course

### Quizzes
- `GET /api/quizzes/course/:courseId` - Get quizzes for course
- `GET /api/quizzes/:id` - Get single quiz
- `POST /api/quizzes` - Create quiz (Admin)
- `PUT /api/quizzes/:id` - Update quiz (Admin)
- `DELETE /api/quizzes/:id` - Delete quiz (Admin)
- `POST /api/quizzes/:id/submit` - Submit quiz attempt

### Progress
- `GET /api/progress/my-progress` - Get student progress
- `GET /api/progress/course/:courseId` - Get course progress
- `POST /api/progress/update` - Update lesson completion
- `GET /api/progress/analytics` - Get analytics (Admin)

## 🎨 Features Showcase

### Adaptive Learning Algorithm
The system automatically adjusts quiz difficulty based on student performance:
- **Easy**: Average score < 60%
- **Medium**: Average score 60-80%
- **Hard**: Average score > 80%

Difficulty is recalculated after each quiz attempt based on the last 3 attempts.

### Quiz Types Supported
1. **Multiple Choice**: 4 options with single correct answer
2. **True/False**: Boolean questions
3. **Short Answer**: Text-based answers with exact matching

## 🤝 Contributing

This is an educational project. Feel free to fork and enhance!

## 📝 License

ISC

## 🙏 Acknowledgments

- Built with modern MERN stack
- Inspired by adaptive learning platforms
- Designed with user experience in mind

---

**Developed with ❤️ for education**
