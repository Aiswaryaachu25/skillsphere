const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const createNotification = require('../utils/notificationHelper');

// @desc    Get or create conversation
// @route   POST /api/chat/conversation
// @access  Private
const getOrCreateConversation = async (req, res) => {
  try {
    const { recipientId, gigId } = req.body;

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, recipientId] },
      gig: gigId || null,
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, recipientId],
        gig: gigId || null,
      });
    }

    await conversation.populate('participants', 'name avatar role');

    res.json({ success: true, conversation });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all conversations for user
// @route   GET /api/chat/conversations
// @access  Private
const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
      isActive: true,
    })
      .populate('participants', 'name avatar role')
      .populate('lastMessage')
      .populate('gig', 'title')
      .sort('-lastMessageAt');

    res.json({ success: true, conversations });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get messages for a conversation
// @route   GET /api/chat/:conversationId/messages
// @access  Private
const getMessages = async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;

    const conversation = await Conversation.findById(req.params.conversationId);

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    // Check if user is part of conversation
    if (!conversation.participants.includes(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const messages = await Message.find({
      conversation: req.params.conversationId,
    })
      .populate('sender', 'name avatar')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // Mark messages as read
    await Message.updateMany(
      {
        conversation: req.params.conversationId,
        sender: { $ne: req.user._id },
        isRead: false,
      },
      { isRead: true, readAt: Date.now() }
    );

    res.json({ success: true, messages: messages.reverse() });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Send message
// @route   POST /api/chat/:conversationId/messages
// @access  Private
const sendMessage = async (req, res) => {
  try {
    const { content, attachments } = req.body;

    const conversation = await Conversation.findById(req.params.conversationId);

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    if (!conversation.participants.includes(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const message = await Message.create({
      conversation: req.params.conversationId,
      sender: req.user._id,
      content,
      attachments,
    });

    await message.populate('sender', 'name avatar');

    // Update conversation last message
    conversation.lastMessage = message._id;
    conversation.lastMessageAt = Date.now();
    await conversation.save();

    // Send real time message via socket
    const io = req.app.get('io');
    conversation.participants.forEach(participantId => {
      if (participantId.toString() !== req.user._id.toString()) {
        io.to(participantId.toString()).emit('newMessage', message);

        // Send notification
        createNotification({
          recipient: participantId,
          sender: req.user._id,
          type: 'new_message',
          title: 'New Message',
          message: `${req.user.name} sent you a message`,
          data: { conversationId: conversation._id },
          io,
        });
      }
    });

    res.status(201).json({ success: true, message });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
};