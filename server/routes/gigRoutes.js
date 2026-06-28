const express = require('express');
const router = express.Router();
const {
  createGig,
  getGigs,
  getGig,
  updateGig,
  deleteGig,
  getMyGigs,
  uploadAttachments,
} = require('../controllers/gigController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getGigs);
router.get('/my-gigs', protect, authorize('client'), getMyGigs);
router.get('/:id', getGig);
router.post('/', protect, authorize('client'), createGig);
router.put('/:id', protect, authorize('client'), updateGig);
router.delete('/:id', protect, authorize('client'), deleteGig);
router.post('/:id/attachments', protect, authorize('client'), upload.array('attachments', 5), uploadAttachments);

module.exports = router;