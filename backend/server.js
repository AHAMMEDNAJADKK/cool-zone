import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { seedDatabase } from './config/seeder.js';

// Route imports
import authRoutes from './routes/auth.js';
import appointmentRoutes from './routes/appointments.js';
import reviewRoutes from './routes/reviews.js';
import blogRoutes from './routes/blog.js';
import warrantyRoutes from './routes/warranty.js';
import chatRoutes from './routes/chat.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Setup Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

// Server Status Check
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Cool Zone MERN Backend Server running successfully',
    time: new Date()
  });
});

// Map routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/warranty', warrantyRoutes);
app.use('/api/chat', chatRoutes);

// Connect Database and Start Server
async function startServer() {
  const conn = await connectDB();
  if (conn) {
    // Run seeder to populate database with mock data if collections are empty
    await seedDatabase();
  }
  
  app.listen(PORT, () => {
    console.log(`Cool Zone server running in development mode on port ${PORT}`);
  });
}

startServer();
