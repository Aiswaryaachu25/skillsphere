const Notification = require('../models/Notification');

const createNotification = async ({ recipient, sender, type, title, message, data, io }) => {
  try {
    const notification = await Notification.create({
      recipient,
      sender,
      type,
      title,
      message,
      data,
    });

    // Send real time notification via socket
    if (io) {
      io.to(recipient.toString()).emit('notification', notification);
    }

    return notification;
  } catch (err) {
    console.log('Notification error:', err.message);
  }
};

module.exports = createNotification;