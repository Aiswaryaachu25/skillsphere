const Proposal = require('../models/Proposal');
const Gig = require('../models/Gig');

// @desc    Submit a proposal
// @route   POST /api/proposals/:gigId
// @access  Private (freelancer only)
const submitProposal = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    // Check if gig is open
    if (gig.status !== 'open') {
      return res.status(400).json({ success: false, message: 'Gig is not accepting proposals' });
    }

    // Check if freelancer already submitted a proposal
    const existingProposal = await Proposal.findOne({
      gig: req.params.gigId,
      freelancer: req.user._id,
    });

    if (existingProposal) {
      return res.status(400).json({ success: false, message: 'You already submitted a proposal for this gig' });
    }

    // Check if freelancer is trying to bid on their own gig
    if (gig.client.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'You cannot bid on your own gig' });
    }

    const { coverLetter, bidAmount, estimatedDays, milestones, attachments } = req.body;

    const proposal = await Proposal.create({
      gig: req.params.gigId,
      freelancer: req.user._id,
      coverLetter,
      bidAmount,
      estimatedDays,
      milestones,
      attachments,
    });

    // Add proposal to gig
    gig.proposals.push(proposal._id);
    await gig.save();

    res.status(201).json({ success: true, proposal });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all proposals for a gig
// @route   GET /api/proposals/gig/:gigId
// @access  Private (client who owns the gig)
const getGigProposals = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const proposals = await Proposal.find({ gig: req.params.gigId })
      .populate('freelancer', 'name avatar skills rating location hourlyRate')
      .sort('-createdAt');

    res.json({ success: true, proposals });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get my proposals (freelancer)
// @route   GET /api/proposals/my-proposals
// @access  Private (freelancer only)
const getMyProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find({ freelancer: req.user._id })
      .populate('gig', 'title budget deadline status category')
      .sort('-createdAt');

    res.json({ success: true, proposals });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Accept a proposal
// @route   PUT /api/proposals/:id/accept
// @access  Private (client only)
const acceptProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({ success: false, message: 'Proposal not found' });
    }

    const gig = await Gig.findById(proposal.gig);

    // Make sure user is the gig owner
    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Accept this proposal
    proposal.status = 'accepted';
    await proposal.save();

    // Reject all other proposals for this gig
    await Proposal.updateMany(
      { gig: proposal.gig, _id: { $ne: proposal._id } },
      { status: 'rejected' }
    );

    // Update gig status and assign freelancer
    gig.status = 'in_progress';
    gig.assignedFreelancer = proposal.freelancer;
    await gig.save();

    res.json({ success: true, message: 'Proposal accepted', proposal, gig });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Reject a proposal
// @route   PUT /api/proposals/:id/reject
// @access  Private (client only)
const rejectProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({ success: false, message: 'Proposal not found' });
    }

    const gig = await Gig.findById(proposal.gig);

    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    proposal.status = 'rejected';
    await proposal.save();

    res.json({ success: true, message: 'Proposal rejected', proposal });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Withdraw a proposal
// @route   PUT /api/proposals/:id/withdraw
// @access  Private (freelancer only)
const withdrawProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({ success: false, message: 'Proposal not found' });
    }

    if (proposal.freelancer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (proposal.status === 'accepted') {
      return res.status(400).json({ success: false, message: 'Cannot withdraw an accepted proposal' });
    }

    proposal.status = 'withdrawn';
    await proposal.save();

    // Remove proposal from gig
    await Gig.findByIdAndUpdate(proposal.gig, {
      $pull: { proposals: proposal._id },
    });

    res.json({ success: true, message: 'Proposal withdrawn' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Negotiate price
// @route   PUT /api/proposals/:id/negotiate
// @access  Private (client only)
const negotiateProposal = async (req, res) => {
  try {
    const { counterAmount, message } = req.body;

    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({ success: false, message: 'Proposal not found' });
    }

    const gig = await Gig.findById(proposal.gig);

    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    proposal.negotiation = { counterAmount, message, status: 'pending' };
    await proposal.save();

    res.json({ success: true, message: 'Negotiation sent', proposal });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  submitProposal,
  getGigProposals,
  getMyProposals,
  acceptProposal,
  rejectProposal,
  withdrawProposal,
  negotiateProposal,
};