import { Router } from 'express';
import { verifyAadhaarDigilocker, getKycStatus } from '../controllers/kyc.controller.js';
import { optionalAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/verify-aadhaar', optionalAuth, verifyAadhaarDigilocker);
router.post('/submit-kyc', optionalAuth, verifyAadhaarDigilocker);
router.get('/status', optionalAuth, getKycStatus);

export default router;
