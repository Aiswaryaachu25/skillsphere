const express = require('express');
const router = express.Router();
const {
  createReview,
  getUserReviews,
  respondToReview,
  getGigReviews,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/:gigId', protect, createReview);
router.get('/user/:userId', getUserReviews);
router.get('/gig/:gigId', getGigReviews);
router.put('/:id/respond', protect, respondToReview);

module.exports = router;