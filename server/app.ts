import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'express-async-errors'; // Handles async errors in express routes
import authRoutes from './routes/auth.route.js';
import propertyRoutes from './routes/property.route.js';
import bookingRoutes from './routes/booking.route.js';
import blogRoutes from './routes/blog.route.js';
import communityRoutes from './routes/community.route.js';
import adminRoutes from './routes/admin.route.js';
import packageRoutes from './routes/package.route.js';
import notificationRoutes from './routes/notification.route.js';
import kycRoutes from './routes/kyc.route.js';
import referralRoutes from './routes/referral.route.js';
import mediaRoutes from './routes/media.route.js';

import { errorHandler } from './middleware/error.middleware.js';

const app = express();

// Global Middleware
// Configure Helmet with cross-origin resource policy so browsers on Vercel (*.vercel.app)
// do not block API responses with ERR_BLOCKED_BY_RESPONSE.NotSameOrigin
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// Configure CORS to permit Vercel deployments, local development, and production domains
const allowedOrigins = [
  'http://localhost:3000',
  process.env.CLIENT_URL,
  process.env.FRONTEND_URL,
].filter(Boolean) as string[];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, server-to-server, curl)
      if (!origin) return callback(null, true);
      if (
        origin.endsWith('.vercel.app') ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1') ||
        allowedOrigins.includes(origin)
      ) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

app.use(express.json()); // Parse JSON payloads
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded payloads

// Basic Health Check Route
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'Server is healthy' });
});

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Welcome to Pahadi Basera API' });
});



// Route Middlewares
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/kyc', kycRoutes);
app.use('/api/referrals', referralRoutes);
app.use('/api/media', mediaRoutes);

// Global Error Handler
app.use(errorHandler);


export default app;
