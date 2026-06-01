import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, Calendar, User as UserIcon, ChevronLeft } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { tmdbImg } from '../utils/tmdb';

const S = {
  page: {
    background: 'var(--dark-bg)',
    minHeight: '100vh',
    padding: '40px 0 80px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
  },
};

/* Reusable Star row */
function StarRow({ count, size = 16 }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={size}
          fill={i <= count ? 'currentColor' : 'none'}
          style={{
            color: 'var(--neon-yellow)',
            filter: i <= count ? 'drop-shadow(0 0 4px var(--neon-yellow))' : 'none',
          }}
        />
      ))}
    </div>
  );
}

/* Sentiment badge */
function SentimentBadge({ score, rating }) {
  if (rating >= 4 || score === 'Positive') return <span className="badge-positive">★ POSITIVE</span>;
  if (rating <= 2 || score === 'Negative') return <span className="badge-negative">✗ NEGATIVE</span>;
  return <span className="badge-neutral">~ NEUTRAL</span>;
}

const MovieDetailsPage = () => {
  const { id } = useParams();
  const [movie, setMovie]     = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user }              = useContext(AuthContext);
  const [rating, setRating]   = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);
  const [editingReviewId, setEditingReviewId] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`http://localhost:5000/api/movies/${id}`),
      axios.get(`http://localhost:5000/api/reviews/movie/${id}`),
    ])
      .then(([m, r]) => { setMovie(m.data); setReviews(r.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      if (editingReviewId) {
        await axios.put(`http://localhost:5000/api/reviews/${editingReviewId}`, { rating, reviewText }, config);
        toast.success('Review updated!');
      } else {
        await axios.post('http://localhost:5000/api/reviews', { movieId: id, rating, reviewText }, config);
        toast.success('Review submitted!');
      }
      const r = await axios.get(`http://localhost:5000/api/reviews/movie/${id}`);
      setReviews(r.data);
      setReviewText('');
      setRating(5);
      setEditingReviewId(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    }
  };

  const handleEditClick = (review) => {
    setEditingReviewId(review._id);
    setRating(review.rating);
    setReviewText(review.reviewText);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  if (loading) return (
    <div style={{ ...S.page, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'VT323', monospace", fontSize: '2rem', color: 'var(--neon-cyan)', textShadow: '0 0 12px var(--neon-cyan)', letterSpacing: '0.2em' }}>
      LOADING...
    </div>
  );
  if (!movie) return (
    <div style={{ ...S.page, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'VT323', monospace", fontSize: '2rem', color: 'var(--neon-pink)', letterSpacing: '0.2em' }}>
      FILM NOT FOUND
    </div>
  );

  return (
    <div className="live-bg page-enter" style={S.page}>
      <div style={S.container}>

        {/* Back button */}
        <Link
          to="/movies"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: "'VT323', monospace",
            fontSize: '1.1rem',
            letterSpacing: '0.1em',
            color: 'rgba(200,220,255,0.4)',
            textDecoration: 'none',
            marginBottom: 32,
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--neon-cyan)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,220,255,0.4)')}
        >
          <ChevronLeft size={16} /> BACK TO FILMS
        </Link>

        {/* ── Hero Row ──────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, marginBottom: 64 }}>
          {/* Poster */}
          <div style={{ flexShrink: 0, width: 260 }}>
            <div
              style={{
                border: '2px solid rgba(0,245,255,0.25)',
                boxShadow: '0 0 30px rgba(0,245,255,0.15), 0 0 60px rgba(255,45,120,0.08)',
                padding: 4,
                background: 'var(--card-bg)',
              }}
            >
              <img
                src={tmdbImg(movie.poster) || 'https://placehold.co/400x600/0a0a1a/00f5ff?text=NO+POSTER'}
                alt={movie.title}
                onError={e => { e.currentTarget.src = 'https://placehold.co/400x600/0a0a1a/00f5ff?text=NO+POSTER'; }}
                style={{ width: '100%', display: 'block', filter: 'brightness(0.95)' }}
              />
            </div>
          </div>

          {/* Details */}
          <div style={{ flex: 1, minWidth: 280 }}>
            {/* Title */}
            <h1
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                letterSpacing: '0.06em',
                color: '#fff',
                textShadow: '0 0 20px rgba(0,245,255,0.3)',
                margin: '0 0 20px',
                lineHeight: 1.1,
              }}
            >
              {movie.title.toUpperCase()}
            </h1>

            {/* Meta pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
              <div
                className="star-glow"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  border: '1px solid var(--neon-yellow)',
                  padding: '4px 14px',
                  boxShadow: '0 0 8px rgba(255,230,0,0.3)',
                  fontFamily: "'VT323', monospace",
                  fontSize: '1.1rem',
                  letterSpacing: '0.08em',
                }}
              >
                <Star size={14} fill="currentColor" />
                {movie.averageRating > 0 ? movie.averageRating.toFixed(1) : '—'} / 5
              </div>
              <MetaPill icon={<Calendar size={13} />} value={movie.releaseYear} />
              <MetaPill icon={<UserIcon size={13} />} value={movie.director} />
              {movie.genre.map(g => (
                <span key={g} className="neon-tag">{g.toUpperCase()}</span>
              ))}
            </div>

            {/* Divider */}
            <hr className="neon-divider" style={{ marginBottom: 28 }} />

            {/* Overview */}
            <h3 style={{ fontFamily: "'VT323', monospace", fontSize: '1.4rem', letterSpacing: '0.15em', color: 'var(--neon-cyan)', textShadow: '0 0 6px var(--neon-cyan)', margin: '0 0 10px' }}>
              OVERVIEW
            </h3>
            <p style={{ color: 'rgba(220,225,255,0.75)', lineHeight: 1.8, fontSize: '0.97rem', marginBottom: 28 }}>
              {movie.description}
            </p>

            {/* Cast */}
            <h3 style={{ fontFamily: "'VT323', monospace", fontSize: '1.4rem', letterSpacing: '0.15em', color: 'var(--neon-cyan)', textShadow: '0 0 6px var(--neon-cyan)', margin: '0 0 8px' }}>
              CAST
            </h3>
            <p style={{ color: 'rgba(200,210,255,0.5)', fontSize: '0.9rem', letterSpacing: '0.05em' }}>
              {movie.cast.join('  •  ')}
            </p>
          </div>
        </div>

        {/* ── Reviews ──────────────────────────────────────────────── */}
        <hr className="neon-divider" style={{ marginBottom: 40 }} />
        <h2 className="section-heading" style={{ marginBottom: 32 }}>
          USER REVIEWS
        </h2>

        {/* Submit form */}
        {user ? (
          <div
            style={{
              background: 'var(--card-bg)',
              border: '1px solid rgba(0,245,255,0.15)',
              padding: '32px 28px',
              marginBottom: 40,
            }}
          >
            <h3 style={{ fontFamily: "'VT323', monospace", fontSize: '1.4rem', letterSpacing: '0.12em', color: 'var(--neon-pink)', textShadow: '0 0 8px var(--neon-pink)', margin: '0 0 24px' }}>
              {editingReviewId ? 'EDIT YOUR REVIEW' : 'WRITE A REVIEW'}
            </h3>
            <form onSubmit={handleReviewSubmit}>
              {/* Star picker */}
              <div style={{ marginBottom: 20 }}>
                <label className="neon-label">YOUR RATING</label>
                <div style={{ display: 'flex', gap: 6, cursor: 'pointer', marginTop: 4 }}>
                  {[1,2,3,4,5].map(n => (
                    <Star
                      key={n}
                      size={28}
                      fill={(hoveredStar || rating) >= n ? 'currentColor' : 'none'}
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHoveredStar(n)}
                      onMouseLeave={() => setHoveredStar(0)}
                      style={{
                        color: 'var(--neon-yellow)',
                        filter: (hoveredStar || rating) >= n ? 'drop-shadow(0 0 6px var(--neon-yellow))' : 'none',
                        transition: 'filter 0.15s',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label className="neon-label">YOUR REVIEW</label>
                <textarea
                  required
                  rows={4}
                  className="neon-input"
                  placeholder="Write your thoughts..."
                  value={reviewText}
                  onChange={e => setReviewText(e.target.value)}
                  style={{ resize: 'vertical', fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" className="btn-neon-pink" style={{ fontSize: '1.1rem' }}>
                  {editingReviewId ? 'Update Review' : 'Submit Review'}
                </button>
                {editingReviewId && (
                  <button
                    type="button"
                    className="btn-neon-cyan"
                    style={{ fontSize: '1.1rem' }}
                    onClick={() => {
                      setEditingReviewId(null);
                      setReviewText('');
                      setRating(5);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          <div
            style={{
              background: 'var(--card-bg)',
              border: '1px solid rgba(0,245,255,0.1)',
              padding: '28px',
              textAlign: 'center',
              marginBottom: 40,
            }}
          >
            <p style={{ fontFamily: "'VT323', monospace", fontSize: '1.3rem', letterSpacing: '0.12em', color: 'rgba(200,220,255,0.4)', marginBottom: 16 }}>
              LOG IN TO LEAVE A REVIEW
            </p>
            <Link to="/login" className="btn-neon-cyan" style={{ fontSize: '1rem', padding: '8px 24px' }}>
              Authenticate
            </Link>
          </div>
        )}

        {/* Review list */}
        {reviews.length === 0 ? (
          <p style={{ fontFamily: "'VT323', monospace", fontSize: '1.3rem', color: 'rgba(200,220,255,0.3)', letterSpacing: '0.1em' }}>
            No reviews yet — be the first.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {reviews.map(review => (
              <div
                key={review._id}
                className="neon-card"
                style={{ padding: '24px 28px', display: 'flex', flexWrap: 'wrap', gap: 24 }}
              >
                {/* Left: avatar + meta */}
                <div style={{ minWidth: 180, flexShrink: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <div
                      style={{
                        width: 40, height: 40,
                        background: 'rgba(0,245,255,0.08)',
                        border: '1px solid var(--neon-cyan)',
                        boxShadow: '0 0 8px rgba(0,245,255,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'VT323', monospace",
                        fontSize: '1.4rem',
                        color: 'var(--neon-cyan)',
                        flexShrink: 0,
                      }}
                    >
                      {review.userId.name.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontFamily: "'VT323', monospace", fontSize: '1.1rem', letterSpacing: '0.08em', color: '#e8e8ff' }}>
                      {review.userId.name.toUpperCase()}
                    </span>
                  </div>
                  <StarRow count={review.rating} />
                  <div style={{ marginTop: 10 }}>
                    <SentimentBadge score={review.sentimentScore} rating={review.rating} />
                  </div>
                </div>

                {/* Right: review text */}
                <div style={{ flex: 1, minWidth: 200, borderLeft: '1px solid rgba(200,220,255,0.08)', paddingLeft: 24, position: 'relative' }}>
                  <p style={{ color: 'rgba(220,225,255,0.75)', lineHeight: 1.75, fontSize: '0.95rem', margin: 0, paddingRight: '60px' }}>
                    {review.reviewText}
                  </p>
                  {user && user._id === review.userId._id && (
                    <button
                      onClick={() => handleEditClick(review)}
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        background: 'transparent',
                        border: '1px solid var(--neon-cyan)',
                        color: 'var(--neon-cyan)',
                        padding: '4px 12px',
                        fontFamily: "'VT323', monospace",
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => {
                        e.target.style.background = 'var(--neon-cyan)';
                        e.target.style.color = '#000';
                      }}
                      onMouseLeave={e => {
                        e.target.style.background = 'transparent';
                        e.target.style.color = 'var(--neon-cyan)';
                      }}
                    >
                      EDIT
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

function MetaPill({ icon, value }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: '1px solid rgba(0,245,255,0.2)',
        padding: '4px 12px',
        color: 'rgba(200,220,255,0.6)',
        fontFamily: "'VT323', monospace",
        fontSize: '1rem',
        letterSpacing: '0.06em',
      }}
    >
      {icon}
      {value}
    </div>
  );
}

export default MovieDetailsPage;
