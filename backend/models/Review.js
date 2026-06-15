import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },
  serviceType: {
    type: String,
    required: true
  },
  serviceRating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  technicianRating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5
  },
  reviewTitle: {
    type: String,
    required: true
  },
  reviewText: {
    type: String,
    required: true
  },
  source: {
    type: String,
    enum: ['website', 'google', 'facebook'],
    default: 'website'
  },
  isVerified: {
    type: Boolean,
    default: true
  },
  isApproved: {
    type: Boolean,
    default: false // requires admin approval to display on frontend
  }
}, {
  timestamps: true
});

const Review = mongoose.models.Review || mongoose.model('Review', reviewSchema);
export default Review;
