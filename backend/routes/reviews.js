import express from 'express';
import Review from '../models/Review.js';
import { verifyAdmin } from './auth.js';

const router = express.Router();

// GET all approved reviews (or all reviews for admin)
router.get('/', async (req, res) => {
  try {
    const all = req.query.all === 'true';
    if (all) {
      // requires admin verification
      return verifyAdmin(req, res, async () => {
        const reviews = await Review.find().sort({ createdAt: -1 });
        return res.json(reviews);
      });
    }
    const approvedReviews = await Review.find({ isApproved: true }).sort({ createdAt: -1 });
    res.json(approvedReviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST submit a review
router.post('/', async (req, res) => {
  try {
    const { customerName, serviceType, serviceRating, technicianRating, reviewTitle, reviewText } = req.body;
    if (!customerName || !serviceType || !serviceRating || !reviewTitle || !reviewText) {
      return res.status(400).json({ error: 'Missing required review fields' });
    }

    const newReview = new Review({
      customerName,
      serviceType,
      serviceRating: parseInt(serviceRating),
      technicianRating: parseInt(technicianRating || 5),
      reviewTitle,
      reviewText,
      source: 'website',
      isVerified: true,
      isApproved: false // Requires admin moderation
    });

    const saved = await newReview.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update review approval status (Admin only)
router.put('/', verifyAdmin, async (req, res) => {
  try {
    const { id, isApproved } = req.body;
    if (!id || isApproved === undefined) {
      return res.status(400).json({ error: 'Review ID and approval status are required' });
    }

    const updated = await Review.findByIdAndUpdate(id, { isApproved }, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE a review (Admin only)
router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json({ success: true, message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
