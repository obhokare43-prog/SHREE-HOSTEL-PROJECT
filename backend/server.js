
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const User = require('./models/User');

// Routes
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const canteenRoutes = require('./routes/canteenRoutes');
const studentRoutes = require('./routes/studentRoutes');
const complaintRoutes = require('./routes/complaintRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/canteen', canteenRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/complaints', complaintRoutes);

// Root point
app.get('/', (req, res) => res.send('SHREE HOSTEL API is running...'));

// Seed initial admin if not exists
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (!adminExists) {
      await User.create({
        name: 'SHREE HOSTEL Admin',
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: 'admin',
        avatar: 'https://picsum.photos/seed/hosteladmin/200'
      });
      console.log('Admin user seeded');
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
};
seedAdmin();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
