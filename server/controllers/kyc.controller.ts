import crypto from 'crypto';
import { Response } from 'express';
import { prisma } from '../db/prisma.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

// Helper to generate a unique, clean referral code
function generateReferralCode(name: string): string {
  const cleanName = (name || 'HIMALAYA')
    .replace(/[^a-zA-Z]/g, '')
    .toUpperCase()
    .slice(0, 6);
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  return `${cleanName}${randomSuffix}`;
}

// Manual Creator Onboarding & KYC Document Submission Endpoint
export const verifyAadhaarDigilocker = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;

    const { 
      fullName,
      creatorHandle,
      email,
      phoneNumber,
      aadhaarNumber, 
      kycDocumentUrl,
      socialProfile, 
      bio, 
      avatarUrl,
      upiId,
    } = req.body;

    if (!fullName || !aadhaarNumber) {
      return res.status(400).json({ error: 'Full legal name and 12-digit ID number are mandatory for KYC.' });
    }

    if (!socialProfile || !String(socialProfile).trim()) {
      return res.status(400).json({ error: 'Instagram handle or social profile is required.' });
    }

    if (!kycDocumentUrl || !String(kycDocumentUrl).trim()) {
      return res.status(400).json({ error: 'Please upload your KYC identity document for Super Admin review.' });
    }

    if (!upiId || !String(upiId).includes('@')) {
      return res.status(400).json({ error: 'A valid UPI ID (e.g. name@upi) is required for creator payouts.' });
    }

    // Clean Aadhaar (strip whitespace/dashes)
    const cleanAadhaar = String(aadhaarNumber).replace(/[\s-]/g, '');

    // Validate 12-digit Indian Aadhaar standard format
    if (!/^\d{12}$/.test(cleanAadhaar)) {
      return res.status(400).json({ 
        error: 'Invalid Aadhaar number. Must be a valid 12-digit UIDAI number.' 
      });
    }

    // Masked Aadhaar for storage privacy (e.g. "XXXXXXXX9823")
    const maskedAadhaar = `XXXXXXXX${cleanAadhaar.slice(-4)}`;
    const normalizedHandle = creatorHandle
      ? String(creatorHandle).replace(/^@/, '').replace(/[^a-zA-Z0-9._]/g, '').toLowerCase()
      : String(fullName).toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_').slice(0, 24);

    let targetUser = userId
      ? await prisma.user.findUnique({ where: { id: userId } })
      : null;

    if (!targetUser) {
      const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
      const normalizedPhone = typeof phoneNumber === 'string' ? phoneNumber.trim() : '';

      if (!normalizedEmail || !normalizedPhone) {
        return res.status(400).json({ error: 'Email address and phone number are required for creator onboarding.' });
      }

      targetUser = await prisma.user.findFirst({
        where: {
          OR: [{ email: normalizedEmail }, { phoneNumber: normalizedPhone }]
        }
      });

      if (!targetUser) {
        targetUser = await prisma.user.create({
          data: {
            email: normalizedEmail,
            phoneNumber: normalizedPhone,
            fullName: fullName.trim(),
            creatorHandle: normalizedHandle,
            password: crypto.randomBytes(32).toString('hex'),
            role: 'GUEST',
            kycStatus: 'PENDING',
          }
        });
      }
    }

    // Set Creator application to PENDING awaiting manual Super Admin document review
    const updatedUser = await prisma.user.update({
      where: { id: targetUser.id },
      data: {
        fullName: fullName.trim(),
        creatorHandle: normalizedHandle,
        bio: bio ? String(bio).trim() : null,
        avatarUrl: avatarUrl ? String(avatarUrl).trim() : targetUser.avatarUrl,
        socialProfile: String(socialProfile).trim(),
        aadhaarNumber: maskedAadhaar,
        kycDocumentUrl: String(kycDocumentUrl).trim(),
        digilockerVerified: false,
        kycStatus: 'PENDING',
        // Strict compliance: Role remains GUEST until Super Admin manually approves documents
        role: targetUser.role === 'ADMIN' ? 'ADMIN' : 'GUEST',
        upiId: String(upiId).trim()
      }
    });

    // Notify Super Admin of incoming manual KYC document submission
    await prisma.notification.create({
      data: {
        title: 'Creator KYC Document Submitted',
        desc: `${fullName.trim()} (@${normalizedHandle}) uploaded KYC documents & UPI (${String(upiId).trim()}) for Super Admin compliance review.`,
        type: 'kyc',
        unread: true
      }
    });

    return res.status(200).json({
      message: 'KYC documents submitted! Your creator account is under Super Admin review.',
      status: 'PENDING',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        fullName: updatedUser.fullName,
        creatorHandle: updatedUser.creatorHandle,
        socialProfile: updatedUser.socialProfile,
        aadhaarNumber: updatedUser.aadhaarNumber,
        kycDocumentUrl: updatedUser.kycDocumentUrl,
        upiId: updatedUser.upiId,
        role: updatedUser.role,
        kycStatus: updatedUser.kycStatus,
        isVerified: false,
        digilockerVerified: updatedUser.digilockerVerified
      }
    });
  } catch (error: any) {
    return res.status(500).json({ 
      error: 'KYC document submission failed. Please try again.',
      details: error.message 
    });
  }
};

// Check current user KYC & Creator status (by JWT or ?email=)
export const getKycStatus = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const emailQuery = typeof req.query.email === 'string' ? req.query.email.trim().toLowerCase() : '';

    if (!userId && !emailQuery) {
      return res.status(401).json({ error: 'Authentication or email query required' });
    }

    const user = await prisma.user.findUnique({
      where: userId ? { id: userId } : { email: emailQuery },
      select: {
        id: true,
        email: true,
        fullName: true,
        creatorHandle: true,
        role: true,
        kycStatus: true,
        kycDocumentUrl: true,
        digilockerVerified: true,
        socialProfile: true,
        referralCode: true,
        commissionRate: true,
        totalEarnings: true,
        pendingBalance: true,
        upiId: true
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to fetch KYC status' });
  }
};
