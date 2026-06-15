import mongoose from 'mongoose';

const technicianSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true
  },
  specialization: [{
    type: String
  }],
  isAvailable: {
    type: Boolean,
    default: true
  },
  averageRating: {
    type: Number,
    default: 5.0
  },
  totalAppointments: {
    type: Number,
    default: 0
  },
  completedAppointments: {
    type: Number,
    default: 0
  },
  yearsOfExperience: {
    type: Number,
    required: true
  },
  certifications: [{
    type: String
  }],
  emergencyServiceAvailable: {
    type: Boolean,
    default: false
  },
  workingHours: {
    start: { type: String, default: '09:00 AM' },
    end: { type: String, default: '09:00 PM' }
  },
  lastLocation: {
    latitude: { type: Number, default: 11.0721 }, // Malappuram default lat
    longitude: { type: Number, default: 76.0740 }, // Malappuram default lng
    timestamp: { type: Date, default: Date.now }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Technician = mongoose.models.Technician || mongoose.model('Technician', technicianSchema);
export default Technician;
