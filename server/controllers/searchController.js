const Gig = require('../models/Gig');
const User = require('../models/User');

// @desc    Search gigs and freelancers
// @route   GET /api/search
// @access  Public
const search = async (req, res) => {
  try {
    const {
      q,
      type = 'all',
      category,
      location,
      minBudget,
      maxBudget,
      minRate,
      maxRate,
      skills,
      rating,
      experience,
      page = 1,
      limit = 10,
      sort = '-createdAt',
    } = req.query;

    const results = {};

    // Search Gigs
    if (type === 'all' || type === 'gigs') {
      const gigQuery = { isActive: true, status: 'open' };

      if (q) gigQuery.$text = { $search: q };
      if (category) gigQuery.category = category;
      if (location) gigQuery.location = { $regex: location, $options: 'i' };

      if (skills) {
        const skillsArray = skills.split(',');
        gigQuery.skills = { $in: skillsArray };
      }

      if (minBudget || maxBudget) {
        gigQuery['budget.min'] = {};
        if (minBudget) gigQuery['budget.min'].$gte = Number(minBudget);
        if (maxBudget) gigQuery['budget.max'] = { $lte: Number(maxBudget) };
      }

      const totalGigs = await Gig.countDocuments(gigQuery);
      const gigs = await Gig.find(gigQuery)
        .populate('client', 'name avatar rating')
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(Number(limit));

      results.gigs = {
        total: totalGigs,
        pages: Math.ceil(totalGigs / limit),
        data: gigs,
      };
    }

    // Search Freelancers
    if (type === 'all' || type === 'freelancers') {
      const freelancerQuery = {
        role: 'freelancer',
        isActive: true,
        isEmailVerified: true,
      };

      if (q) {
        freelancerQuery.$or = [
          { name: { $regex: q, $options: 'i' } },
          { bio: { $regex: q, $options: 'i' } },
          { skills: { $in: [new RegExp(q, 'i')] } },
        ];
      }

      if (location) freelancerQuery.location = { $regex: location, $options: 'i' };

      if (skills) {
        const skillsArray = skills.split(',');
        freelancerQuery.skills = { $in: skillsArray };
      }

      if (minRate || maxRate) {
        freelancerQuery.hourlyRate = {};
        if (minRate) freelancerQuery.hourlyRate.$gte = Number(minRate);
        if (maxRate) freelancerQuery.hourlyRate.$lte = Number(maxRate);
      }

      if (rating) {
        freelancerQuery.rating = { $gte: Number(rating) };
      }

      const totalFreelancers = await User.countDocuments(freelancerQuery);
      const freelancers = await User.find(freelancerQuery)
        .select('-password -emailVerificationToken -passwordResetToken -twoFactorSecret')
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(Number(limit));

      results.freelancers = {
        total: totalFreelancers,
        pages: Math.ceil(totalFreelancers / limit),
        data: freelancers,
      };
    }

    res.json({ success: true, results });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get trending skills
// @route   GET /api/search/trending-skills
// @access  Public
const getTrendingSkills = async (req, res) => {
  try {
    const trendingSkills = await Gig.aggregate([
      { $match: { isActive: true, status: 'open' } },
      { $unwind: '$skills' },
      { $group: { _id: '$skills', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { skill: '$_id', count: 1, _id: 0 } },
    ]);

    res.json({ success: true, trendingSkills });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get search suggestions
// @route   GET /api/search/suggestions
// @access  Public
const getSearchSuggestions = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return res.json({ success: true, suggestions: [] });
    }

    const gigSuggestions = await Gig.find({
      title: { $regex: q, $options: 'i' },
      isActive: true,
    })
      .select('title category')
      .limit(5);

    const skillSuggestions = await User.aggregate([
      { $match: { role: 'freelancer', isActive: true } },
      { $unwind: '$skills' },
      { $match: { skills: { $regex: q, $options: 'i' } } },
      { $group: { _id: '$skills' } },
      { $limit: 5 },
    ]);

    res.json({
      success: true,
      suggestions: {
        gigs: gigSuggestions,
        skills: skillSuggestions.map(s => s._id),
      },
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get categories with gig counts
// @route   GET /api/search/categories
// @access  Public
const getCategories = async (req, res) => {
  try {
    const categories = await Gig.aggregate([
      { $match: { isActive: true, status: 'open' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $project: { category: '$_id', count: 1, _id: 0 } },
    ]);

    res.json({ success: true, categories });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { search, getTrendingSkills, getSearchSuggestions, getCategories };