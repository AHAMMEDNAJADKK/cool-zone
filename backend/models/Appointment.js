import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  confirmationNumber: {
    type: String,
    required: true,
    unique: true
  },
  customerName: {
    type: String,
    required: true
  },
  customerPhone: {
    type: String,
    required: true
  },
  customerWhatsapp: {
    type: String,
    required: true
  },
  serviceType: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  locality: {
    type: String,
    required: true
  },
  appointmentDate: {
    type: String, // format YYYY-MM-DD
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  assignedTechnicianId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Technician',
    default: null
  },
  package: {
    type: String,
    enum: ['basic', 'standard', 'premium'],
    default: 'basic'
  },
  estimatedCost: {
    type: Number,
    default: 499
  },
  actualCost: {
    type: Number
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'upi'],
    default: 'upi'
  },
  serviceRating: {
    type: Number
  },
  serviceReview: {
    type: String
  },
  warrantyApplied: {
    type: String,
    enum: ['none', '30days', '90days', '6months'],
    default: 'none'
  },
  emergencyService: {
    type: Boolean,
    default: false
  },
  completionNotes: {
    type: String
  },
  preferredContactMethod: {
    type: String,
    enum: ['phone', 'whatsapp', 'both'],
    default: 'both'
  },
  cancellationReason: {
    type: String
  }
}, {
  timestamps: true
});

const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
export default Appointment;
