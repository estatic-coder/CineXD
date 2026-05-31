const express = require('express');
const { createReview, getMovieReviews, deleteReview, getUserReviews, updateReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .post(protect, createReview);

router.route('/user')
  .get(protect, getUserReviews);

router.route('/:id')
  .put(protect, updateReview)
  .delete(protect, deleteReview);

router.route('/movie/:movieId')
  .get(getMovieReviews);

module.exports = router;
