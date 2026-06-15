import express from 'express';
import WarrantyClaim from '../models/WarrantyClaim.js';
import Appointment from '../models/Appointment.js';
import { verifyAdmin } from './auth.js';

const router = express.Router();

// GET all warranty claims (Admin only)
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const claims = await WarrantyClaim.find().sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST submit a warranty claim
router.post('/', async (req, res) => {
  try {
    const { appointmentId, customerName, claimReason, description, warrantyType } = req.body;
    if (!appointmentId || !customerName || !claimReason || !description || !warrantyType) {
      return res.status(400).json({ error: 'Missing required claim fields' });
    }

    // Verify appointment confirmation number
    const appointment = await Appointment.findOne({ confirmationNumber: appointmentId });
    if (!appointment) {
      return res.status(400).json({ error: 'Invalid Appointment Confirmation Number. Please verify.' });
    }

    // Generate claim number
    const rand = Math.floor(100 + Math.random() * 900);
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const claimNumber = `WC-${dateStr}-${rand}`;

    const newClaim = new WarrantyClaim({
      claimNumber,
      appointmentId,
      customerName,
      claimReason,
      description,
      warrantyType,
      claimStatus: 'submitted'
    });

    const saved = await newClaim.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update claim status (Admin only)
router.put('/', verifyAdmin, async (req, res) => {
  try {
    const { id, claimStatus, adminNotes, resolutionType } = req.body;
    if (!id || !claimStatus) {
      return res.status(400).json({ error: 'Claim ID and status are required' });
    }

    const updates = {
      claimStatus,
      adminNotes,
      resolutionType,
      resolutionDate: new Date()
    };

    const updated = await WarrantyClaim.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Warranty claim not found' });
    }
    
    // If warranty claim is resolved and resolved in a specific way, we can log it here.
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
