const Review = require('../models/Review');
const Movie = require('../models/Movie');
const Sentiment = require('sentiment');

const sentiment = new Sentiment();

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
  try {
    const { movieId, rating, reviewText } = req.body;

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    // Check if user already reviewed
    const alreadyReviewed = await Review.findOne({ movieId, userId: req.user._id });
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Movie already reviewed' });
    }

    // Sentiment Analysis
    const result = sentiment.analyze(reviewText);
    let sentimentScore = 'Neutral';
    if (result.score > 2) sentimentScore = 'Positive';
    else if (result.score < -2) sentimentScore = 'Negative';

    const review = await Review.create({
      movieId,
      userId: req.user._id,
      rating: Number(rating),
      reviewText,
      sentimentScore
    });

    // Update Movie stats
    const reviews = await Review.find({ movieId });
    movie.totalReviews = reviews.length;
    movie.averageRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
    await movie.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get reviews for a movie
// @route   GET /api/reviews/movie/:movieId
// @access  Public
const getMovieReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ movieId: req.params.movieId }).populate('userId', 'name profilePicture');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check if user is owner or admin
    if (review.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized to delete this review' });
    }

    await review.deleteOne();

    // Update movie stats
    const movieId = review.movieId;
    const movie = await Movie.findById(movieId);
    const reviews = await Review.find({ movieId });
    
    movie.totalReviews = reviews.length;
    movie.averageRating = reviews.length > 0 
      ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length 
      : 0;
    await movie.save();

    res.json({ message: 'Review removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's reviews
// @route   GET /api/reviews/user
// @access  Private
const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user._id }).populate('movieId', 'title poster');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
const updateReview = async (req, res) => {
  try {
    const { rating, reviewText } = req.body;
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check if user is owner
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this review' });
    }

    // Sentiment Analysis
    const result = sentiment.analyze(reviewText);
    let sentimentScore = 'Neutral';
    if (result.score > 2) sentimentScore = 'Positive';
    else if (result.score < -2) sentimentScore = 'Negative';

    review.rating = Number(rating);
    review.reviewText = reviewText;
    review.sentimentScore = sentimentScore;

    await review.save();

    // Update movie stats
    const movieId = review.movieId;
    const movie = await Movie.findById(movieId);
    const reviews = await Review.find({ movieId });
    
    movie.averageRating = reviews.length > 0 
      ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length 
      : 0;
    await movie.save();

    res.json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get ALL reviews (admin)
// @route   GET /api/reviews/all
// @access  Private/Admin
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate('userId', 'name email')
      .populate('movieId', 'title');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createReview, getMovieReviews, deleteReview, getUserReviews, updateReview, getAllReviews };
