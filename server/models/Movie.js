const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  genre: [{
    type: String,
    required: true,
  }],
  releaseYear: {
    type: Number,
    required: true,
  },
  director: {
    type: String,
  },
  cast: [{
    type: String,
  }],
  poster: {
    type: String,
    required: true,
  },
  trailer: {
    type: String,
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
