import express from 'express';
import cors from 'cors';
import taskRoutes from './routes/taskRoutes.js';

// Configure Express app with middleware
export default function createApp() {
  const app = express();

  // CORS configuration - allow frontend development server
  app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  }));

  // Parse JSON request bodies
  app.use(express.json());

  // Health check route
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/tasks', taskRoutes);

  return app;
}