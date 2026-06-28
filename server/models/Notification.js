const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  gig: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Gig',
    required: true,
  },
  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  reviewee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required'],
  },
  type: {
    type: String,
    enum: ['client_to_freelancer', 'freelancer_to_client'],
    required: true,
  },
  response: {
    type: String,
    default: '',
  },
}, { timestamps: true });

// One review per gig per reviewer
reviewSchema.index({ gig: 1, reviewer: 1 }, { unique: true });

// Update user rating after review is saved
reviewSchema.post('save', async function () {
  const User = require('./User');

  const reviews = await this.constructor.find({ reviewee: this.reviewee });
  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  await User.findByIdAndUpdate(this.reviewee, {
    rating: Math.round(avgRating * 10) / 10,
    totalReviews: reviews.length,
  });
});

module.exports = mongoose.model('Review', reviewSchema);