import mongoose from 'mongoose';

const warrantyClaimSchema = new mongoose.Schema({
  claimNumber: {
    type: String,
    required: true,
    unique: true
  },
  appointmentId: {
    type: String, // Confirmation number e.g. CZ-YYYYMMDD-###
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  claimReason: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  claimStatus: {
    type: String,
    enum: ['submitted', 'approved', 'under-review', 'rejected', 'resolved'],
    default: 'submitted'
  },
  warrantyType: {
    type: String,
    required: true
  },
  submissionDate: {
    type: Date,
    default: Date.now
  },
  resolutionDate: {
    type: Date
  },
  resolutionType: {
    type: String // e.g. repair, replacement, refund
  },
  adminNotes: {
    type: String
  }
}, {
  timestamps: true
});

const WarrantyClaim = mongoose.models.WarrantyClaim || mongoose.model('WarrantyClaim', warrantyClaimSchema);
export default WarrantyClaim;
