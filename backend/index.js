import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

import authRoutes from './routes/auth.routes.js';
import leadRoutes from './routes/lead.routes.js';
import collegeRoutes from './routes/college.routes.js';
import User from './models/user.model.js';

import aiRoutes from './routes/ai.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/leads', leadRoutes);
app.use('/api/v1/colleges', collegeRoutes);
app.use('/api/v1/ai', aiRoutes);

const initAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (adminEmail && adminPassword) {

      await User.deleteMany({ email: adminEmail });


      await User.create({
        name: 'System Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      console.log('✅ Master Admin account freshly rebuilt and secured.');
    }
  } catch (error) {
    console.error('Failed to initialize admin:', error.message);
  }
};

connectDB().then(() => {
  initAdmin();
}).catch(err => {
  console.error("Database connection failed:", err);
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});