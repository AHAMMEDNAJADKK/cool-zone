import express from 'express';
import mongoose from 'mongoose';
import Appointment from '../models/Appointment.js';
import Technician from '../models/Technician.js';
import { verifyAdmin } from './auth.js';

const router = express.Router();

// GET all appointments (Admin only)
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('assignedTechnicianId').sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET tracking details for a specific confirmation number
router.get('/track/:confNum', async (req, res) => {
  try {
    const { confNum } = req.params;
    const appointment = await Appointment.findOne({
      $or: [{ confirmationNumber: confNum }, { _id: mongoose.Types.ObjectId.isValid(confNum) ? confNum : null }]
    }).populate('assignedTechnicianId');

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create a new appointment
router.post('/', async (req, res) => {
  try {
    const { 
      customerName, 
      customerPhone, 
      customerWhatsapp, 
      serviceType, 
      description, 
      address, 
      locality, 
      appointmentDate, 
      timeSlot,
      package: pkg,
      preferredContactMethod,
      emergencyService
    } = req.body;

    if (!customerName || !customerPhone || !customerWhatsapp || !serviceType || !description || !address || !locality || !appointmentDate || !timeSlot) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    // Generate unique confirmation number
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.floor(100 + Math.random() * 900);
    const confirmationNumber = `CZ-${dateStr}-${rand}`;

    const newAppointment = new Appointment({
      confirmationNumber,
      customerName,
      customerPhone,
      customerWhatsapp,
      serviceType,
      description,
      address,
      locality,
      appointmentDate,
      timeSlot,
      package: pkg || 'basic',
      preferredContactMethod: preferredContactMethod || 'both',
      emergencyService: emergencyService || false,
      estimatedCost: emergencyService ? 799 : (pkg === 'premium' ? 1299 : pkg === 'standard' ? 799 : 499),
      warrantyApplied: pkg === 'premium' ? '6months' : pkg === 'standard' ? '90days' : 'none'
    });

    const saved = await newAppointment.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update an appointment (Admin only)
router.put('/', verifyAdmin, async (req, res) => {
  try {
    const { id, ...updates } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing appointment ID' });
    }

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    // If a technician is assigned or updated, update the Technician document assignments
    if (updates.assignedTechnicianId && updates.assignedTechnicianId !== appointment.assignedTechnicianId?.toString()) {
      const tech = await Technician.findById(updates.assignedTechnicianId);
      if (!tech) {
        return res.status(404).json({ error: 'Technician not found' });
      }
    }

    const updated = await Appointment.findByIdAndUpdate(id, updates, { new: true }).populate('assignedTechnicianId');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all technicians (Helper endpoint for admin dashboard assignments)
router.get('/technicians', verifyAdmin, async (req, res) => {
  try {
    const technicians = await Technician.find({ isActive: true });
    res.json(technicians);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
