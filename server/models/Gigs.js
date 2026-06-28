const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  amount: { type: Number, required: true },
  dueDate: Date,
  isCompleted: { type: Boolean, default: false },
});

const gigSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Web Development',
      'Mobile Development',
      'UI/UX Design',
      'Graphic Design',
      'Content Writing',
      'Digital Marketing',
      'Data Science',
      'AI/ML',
      'Video Editing',
      'Other',
    ],
  },
  skills: [String],
  budget: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
  },
  deadline: {
    type: Date,
    required: true,
  },
  location: {
    type: String,
    default: 'Remote',
  },
  attachments: [String],
  milestones: [milestoneSchema],
  status: {
    type: String,
    enum: ['open', 'in_progress', 'completed', 'cancelled'],
    default: 'open',
  },
  assignedFreelancer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  proposals: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Proposal',
    },
  ],
  views: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

// Index for search
gigSchema.index({ title: 'text', description: 'text', skills: 'text' });
gigSchema.index({ location: 1, category: 1, status: 1 });

module.exports = mongoose.model('Gig', gigSchema);