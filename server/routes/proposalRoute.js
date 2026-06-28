const express = require('express');
const router = express.Router();
const {
  submitProposal,
  getGigProposals,
  getMyProposals,
  acceptProposal,
  rejectProposal,
  withdrawProposal,
  negotiateProposal,
} = require('../controllers/proposalController');
const { protect, authorize } = require('../middleware/auth');

router.post('/:gigId', protect, authorize('freelancer'), submitProposal);
router.get('/gig/:gigId', protect, authorize('client'), getGigProposals);
router.get('/my-proposals', protect, authorize('freelancer'), getMyProposals);
router.put('/:id/accept', protect, authorize('client'), acceptProposal);
router.put('/:id/reject', protect, authorize('client'), rejectProposal);
router.put('/:id/withdraw', protect, authorize('freelancer'), withdrawProposal);
router.put('/:id/negotiate', protect, authorize('client'), negotiateProposal);

module.exports = router;