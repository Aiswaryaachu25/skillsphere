const Review = require('../models/Review');
const Gig = require('../models/Gig');
const createNotification = require('../utils/notificationHelper');

// @desc    Create review
// @route   POST /api/reviews/:gigId
// @access  Private
const createReview = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    // Gig must be completed
    if (gig.status !== 'completed') {
      return res.status(400).json({ success: false, message: 'Can only review completed gigs' });
    }

    // Determine reviewer and reviewee
    const isClient = gig.client.toString() === req.user._id.toString();
    const isFreelancer = gig.assignedFreelancer.toString() === req.user._id.toString();

    if (!isClient && !isFreelancer) {
      return res.status(403).json({ success: false, message: 'Not authorized to review this gig' });
    }

    const reviewee = isClient ? gig.assignedFreelancer : gig.client;
    const type = isClient ? 'client_to_freelancer' : 'freelancer_to_client';

    const { rating, comment } = req.body;

    const review = await Review.create({
      gig: req.params.gigId,
      reviewer: req.user._id,
      reviewee,
      rating,
      comment,
      type,
    });

    // Send notification
    const io = req.app.get('io');
    createNotification({
      recipient: reviewee,
      sender: req.user._id,
      type: 'review_added',
      title: 'New Review',
      message: `${req.user.name} left you a ${rating} star review`,
      data: { gigId: gig._id, reviewId: review._id },
      io,
    });

    res.status(201).json({ success: true, review });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get reviews for a user
// @route   GET /api/reviews/user/:userId
// @access  Public
const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'name avatar')
      .populate('gig', 'title')
      .sort('-createdAt');

    const avgRating = reviews.length
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : 0;

    res.json({
      success: true,
      total: reviews.length,
      avgRating: Math.round(avgRating * 10) / 10,
      reviews,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Respond to a review
// @route   PUT /api/reviews/:id/respond
// @access  Private
const respondToReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    if (review.reviewee.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    review.response = req.body.response;
    await review.save();

    res.json({ success: true, review });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get reviews for a gig
// @route   GET /api/reviews/gig/:gigId
// @access  Public
const getGigReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ gig: req.params.gigId })
      .populate('reviewer', 'name avatar')
      .sort('-createdAt');

    res.json({ success: true, reviews });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createReview, getUserReviews, respondToReview, getGigReviews };