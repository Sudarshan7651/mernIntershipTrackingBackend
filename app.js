const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const teacherRoutes = require('./routes/teacher/teacher');
const teacherLoginRoutes = require('./routes/teacher/login');
const isTeacher = require('./middleware/isTeacher');
const adminRoutes = require('./routes/admin/admin');
const collegeRoutes = require('./routes/college/college');
const studentRoutes = require('./routes/student/student');
connectDB();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // React frontend
    credentials: true
}));
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/auth', authRoutes);//teacher and student auth routes
app.use('/teacherAuth', teacherLoginRoutes);//teache login route
app.use('/teacher', teacherRoutes, isTeacher);
app.use('/admin', adminRoutes);
app.use('/college', collegeRoutes);
app.use('/student', studentRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
