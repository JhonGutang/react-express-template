import { Router } from 'express';
import userRoutes from './user.routes';

const router: Router = Router();

// API routes
router.use('/users', userRoutes);

import prisma from '../utils/prisma';

// Health check
router.get('/health', async (req, res) => {
  try {
    // Check database connection
    await prisma.$queryRaw`SELECT 1`;
    
    res.json({
      status: 'up',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      db: 'connected',
      environment: process.env.NODE_ENV || 'development'
    });
  } catch (error) {
    res.status(503).json({
      status: 'down',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      db: 'disconnected',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
