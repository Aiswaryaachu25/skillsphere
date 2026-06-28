const express = require('express');
const router = express.Router();
const {
  search,
  getTrendingSkills,
  getSearchSuggestions,
  getCategories,
} = require('../controllers/searchController');

router.get('/', search);
router.get('/trending-skills', getTrendingSkills);
router.get('/suggestions', getSearchSuggestions);
router.get('/categories', getCategories);

module.exports = router;