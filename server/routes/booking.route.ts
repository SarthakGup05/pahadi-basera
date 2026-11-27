import { Router } from 'express';
import {
  createBooking,
  confirmBookingPayment,
  cancelBooking,
  getBookingById,
  getMyBookings,
  getPropertyBookings
} from '../controllers/booking.controller.js';
import { requireAuth, optionalAuth } from '../middleware/auth.middleware.js';

const router = Router();

// --- Public / Optional-Auth Stay Query & Booking Creation ---
router.post('/create-booking', optionalAuth, createBooking);

// All remaining booking routes require authentication
router.use(requireAuth);

// --- Booking Transactions ---
router.post('/confirm-payment', confirmBookingPayment);
router.put('/cancel-booking', cancelBooking);
router.put('/cancel-booking/:id', cancelBooking);

// --- Booking Retrievals ---
router.get('/my-bookings', getMyBookings);
router.get('/property-bookings', getPropertyBookings);
router.get('/get-booking/:id', getBookingById);

export default router;
