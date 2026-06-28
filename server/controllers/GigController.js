const Gig = require('../models/Gig');
const cloudinary = require('../config/cloudinary');

// @desc    Create a gig
// @route   POST /api/gigs
// @access  Private (client only)
const createGig = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      skills,
      budget,
      deadline,
      location,
      milestones,
    } = req.body;

    const gig = await Gig.create({
      client: req.user._id,
      title,
      description,
      category,
      skills,
      budget,
      deadline,
      location,
      milestones,
    });

    res.status(201).json({ success: true, gig });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all gigs with filters
// @route   GET /api/gigs
// @access  Public
const getGigs = async (req, res) => {
  try {
    const {
      search,
      category,
      location,
      minBudget,
      maxBudget,
      skills,
      status,
      page = 1,
      limit = 10,
      sort = '-createdAt',
    } = req.query;

    const query = { isActive: true };

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Filters
    if (category) query.category = category;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (status) query.status = status;
    else query.status = 'open';

    if (skills) {
      const skillsArray = skills.split(',');
      query.skills = { $in: skillsArray };
    }

    if (minBudget || maxBudget) {
      query['budget.min'] = {};
      if (minBudget) query['budget.min'].$gte = Number(minBudget);
      if (maxBudget) query['budget.max'] = { $lte: Number(maxBudget) };
    }

    const total = await Gig.countDocuments(query);
    const gigs = await Gig.find(query)
      .populate('client', 'name avatar location rating')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      gigs,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single gig
// @route   GET /api/gigs/:id
// @access  Public
const getGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id)
      .populate('client', 'name avatar location rating')
      .populate('assignedFreelancer', 'name avatar rating')
      .populate({
        path: 'proposals',
        populate: { path: 'freelancer', select: 'name avatar rating skills' },
      });

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    // Increment views
    gig.views += 1;
    await gig.save();

    res.json({ success: true, gig });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update gig
// @route   PUT /api/gigs/:id
// @access  Private (client who posted only)
const updateGig = async (req, res) => {
  try {
    let gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    // Make sure user is the gig owner
    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this gig' });
    }

    // Can't update if already in progress
    if (gig.status === 'in_progress') {
      return res.status(400).json({ success: false, message: 'Cannot update a gig that is in progress' });
    }

    gig = await Gig.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({ success: true, gig });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete gig
// @route   DELETE /api/gigs/:id
// @access  Private (client who posted only)
const deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    // Make sure user is the gig owner
    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this gig' });
    }

    gig.isActive = false;
    await gig.save();

    res.json({ success: true, message: 'Gig deleted successfully' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get my gigs (client)
// @route   GET /api/gigs/my-gigs
// @access  Private (client only)
const getMyGigs = async (req, res) => {
  try {
    const gigs = await Gig.find({ client: req.user._id, isActive: true })
      .sort('-createdAt');

    res.json({ success: true, gigs });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Upload gig attachments
// @route   POST /api/gigs/:id/attachments
// @access  Private (client only)
const uploadAttachments = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded' });
    }

    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ success: false, message: 'Gig not found' });
    }

    if (gig.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const uploadPromises = req.files.map(file =>
      cloudinary.uploader.upload(file.path, {
        folder: 'skillsphere/gig-attachments',
      })
    );

    const results = await Promise.all(uploadPromises);
    const urls = results.map(r => r.secure_url);

    gig.attachments.push(...urls);
    await gig.save();

    res.json({ success: true, attachments: gig.attachments });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createGig,
  getGigs,
  getGig,
  updateGig,
  deleteGig,
  getMyGigs,
  uploadAttachments,
};