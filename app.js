const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const app = express();


const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const teacherRoutes = require('./routes/teacher');
const adminRoutes = require('./routes/admin');
const collegeRoutes = require('./routes/college');
const studentRoutes = require('./routes/student');

connectDB();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // React frontend
    credentials: true
}));
app.use(bodyParser.json());
app.use(cookieParser());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/auth', authRoutes);
app.use('/teacher', teacherRoutes);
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
