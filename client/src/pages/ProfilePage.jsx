import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Star, Trash2, Edit2, X, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const S = {
  page: {
    background: 'var(--dark-bg)',
    minHeight: '100vh',
    padding: '40px 0 80px',
  },
  container: {
    maxWidth: 1000,
    margin: '0 auto',
    padding: '0 24px',
  },
};

function StarRow({ count, size = 16, onClick, onMouseEnter, onMouseLeave, interactive }) {
  return (
    <div style={{ display: 'flex', gap: 2, cursor: interactive ? 'pointer' : 'default' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={size}
          fill={i <= count ? 'currentColor' : 'none'}
          onClick={() => interactive && onClick && onClick(i)}
          onMouseEnter={() => interactive && onMouseEnter && onMouseEnter(i)}
          onMouseLeave={() => interactive && onMouseLeave && onMouseLeave(i)}
          style={{
            color: 'var(--neon-yellow)',
            filter: i <= count ? 'drop-shadow(0 0 4px var(--neon-yellow))' : 'none',
            transition: 'filter 0.15s',
          }}
        />
      ))}
    </div>
  );
}

function SentimentBadge({ score, rating }) {
  if (rating >= 4 || score === 'Positive') return <span className="badge-positive">★ POSITIVE</span>;
  if (rating <= 2 || score === 'Negative') return <span className="badge-negative">✗ NEGATIVE</span>;
  return <span className="badge-neutral">~ NEUTRAL</span>;
}

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editHoverRating, setEditHoverRating] = useState(0);
  const [editReviewText, setEditReviewText] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchReviews = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const res = await axios.get('http://localhost:5000/api/reviews/user', config);
        setReviews(res.data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load reviews');
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [user, navigate]);

  const handleDelete = async (reviewId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://localhost:5000/api/reviews/${reviewId}`, config);
      setReviews(reviews.filter(r => r._id !== reviewId));
      toast.success('Review deleted');
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to delete review');
    }
  };

  const startEdit = (review) => {
    setEditingId(review._id);
    setEditRating(review.rating);
    setEditReviewText(review.reviewText);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditRating(5);
    setEditReviewText('');
  };

  const handleUpdate = async (e, reviewId) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const res = await axios.put(`http://localhost:5000/api/reviews/${reviewId}`, {
        rating: editRating,
        reviewText: editReviewText
      }, config);
      
      setReviews(reviews.map(r => r._id === reviewId ? { ...r, ...res.data } : r));
      toast.success('Review updated');
      setEditingId(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to update review');
    }
  };

  if (loading) return (
    <div style={{ ...S.page, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'VT323', monospace", fontSize: '2rem', color: 'var(--neon-cyan)', textShadow: '0 0 12px var(--neon-cyan)' }}>
      LOADING PROFILE...
    </div>
  );

  return (
    <div className="live-bg page-enter" style={S.page}>
      <div style={S.container}>
        
        {/* Profile Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 48 }}>
          <div style={{
            width: 80, height: 80,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-pink))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2.5rem', fontWeight: 800, color: '#06060e',
            boxShadow: '0 0 20px rgba(0,245,255,0.3)',
          }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 style={{
              fontFamily: "'VT323', monospace", fontSize: '3rem', margin: 0,
              color: '#fff', letterSpacing: '0.05em', textShadow: '0 0 10px rgba(0,245,255,0.4)',
            }}>
              {user?.name}
            </h1>
            <p style={{ margin: 0, color: 'rgba(200,220,255,0.6)', fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem' }}>
              Movie Enthusiast
            </p>
          </div>
        </div>

        <hr className="neon-divider" style={{ marginBottom: 40 }} />
        
        <h2 className="section-heading" style={{ marginBottom: 32 }}>
          YOUR REVIEWS ({reviews.length})
        </h2>

        {reviews.length === 0 ? (
          <p style={{ fontFamily: "'VT323', monospace", fontSize: '1.3rem', color: 'rgba(200,220,255,0.3)', letterSpacing: '0.1em' }}>
            You haven't reviewed any films yet.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {reviews.map(review => {
              const movie = review.movieId;
              const isEditing = editingId === review._id;

              return (
                <div key={review._id} className="neon-card" style={{ padding: '24px', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                  
                  {/* Movie Poster */}
                  {movie && (
                    <Link to={`/movies/${movie._id}`} style={{ flexShrink: 0, width: 100, textDecoration: 'none' }}>
                      <img src={movie.poster} alt={movie.title} style={{ width: '100%', borderRadius: 4, border: '1px solid rgba(0,245,255,0.2)', filter: 'brightness(0.9)', transition: 'filter 0.2s' }} onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'} onMouseLeave={e => e.currentTarget.style.filter = 'brightness(0.9)'} />
                    </Link>
                  )}

                  {/* Review Content */}
                  <div style={{ flex: 1, minWidth: 280 }}>
                    {movie && (
                      <Link to={`/movies/${movie._id}`} style={{ textDecoration: 'none' }}>
                        <h3 style={{ fontFamily: "'VT323', monospace", fontSize: '1.8rem', color: '#fff', margin: '0 0 12px', letterSpacing: '0.05em', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--neon-cyan)'} onMouseLeave={e => e.currentTarget.style.color = '#fff'}>
                          {movie.title.toUpperCase()}
                        </h3>
                      </Link>
                    )}

                    {isEditing ? (
                      /* Edit Mode Form */
                      <form onSubmit={(e) => handleUpdate(e, review._id)} style={{ background: 'rgba(0,0,0,0.2)', padding: 16, borderRadius: 8, border: '1px solid rgba(0,245,255,0.1)' }}>
                        <div style={{ marginBottom: 16 }}>
                          <StarRow 
                            count={editHoverRating || editRating} 
                            size={20} 
                            interactive 
                            onClick={setEditRating}
                            onMouseEnter={setEditHoverRating}
                            onMouseLeave={() => setEditHoverRating(0)}
                          />
                        </div>
                        <textarea
                          required
                          rows={3}
                          className="neon-input"
                          value={editReviewText}
                          onChange={e => setEditReviewText(e.target.value)}
                          style={{ width: '100%', resize: 'vertical', fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem', marginBottom: 16 }}
                        />
                        <div style={{ display: 'flex', gap: 12 }}>
                          <button type="submit" className="btn-neon-cyan" style={{ padding: '6px 16px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Save size={14} /> Save
                          </button>
                          <button type="button" onClick={cancelEdit} style={{ background: 'none', border: '1px solid rgba(200,220,255,0.2)', color: 'rgba(200,220,255,0.6)', padding: '6px 16px', borderRadius: 6, cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <X size={14} /> Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* View Mode */
                      <>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
                          <StarRow count={review.rating} size={16} />
                          <SentimentBadge score={review.sentimentScore} rating={review.rating} />
                        </div>
                        <p style={{ color: 'rgba(220,225,255,0.75)', lineHeight: 1.7, fontSize: '0.95rem', margin: '0 0 20px' }}>
                          {review.reviewText}
                        </p>
                        
                        <div style={{ display: 'flex', gap: 12, position: 'relative', zIndex: 10 }}>
                          <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); startEdit(review); }} style={{ background: 'none', border: 'none', color: 'var(--neon-cyan)', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 5, padding: 0 }}>
                            <Edit2 size={13} /> Edit
                          </button>
                          <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
                          <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDelete(review._id); }} style={{ background: 'none', border: 'none', color: 'var(--neon-pink)', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 5, padding: 0 }}>
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default ProfilePage;
