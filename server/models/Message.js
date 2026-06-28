const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  conversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conversation',
    required: true,
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    default: '',
  },
  attachments: [
    {
      url: String,
      type: { type: String, enum: ['image', 'file', 'video'] },
      name: String,
    },
  ],
  isRead: {
    type: Boolean,
    default: false,
  },
  readAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);