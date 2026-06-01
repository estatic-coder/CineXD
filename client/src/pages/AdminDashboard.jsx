import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShieldAlert, Users, MessageSquare, Trash2, AlertTriangle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const API = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate  = useNavigate();

  const [tab, setTab]         = useState('users');
  const [users, setUsers]     = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(null); // { type, id, label }

  // Redirect non-admins
  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (user.role !== 'admin') { navigate('/'); return; }
  }, [user, navigate]);

  const cfg = () => ({ headers: { Authorization: `Bearer ${user.token}` } });

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [u, r] = await Promise.all([
        axios.get(`${API}/auth/users`, cfg()),
        axios.get(`${API}/reviews/all`, cfg()),
      ]);
      setUsers(u.data);
      setReviews(r.data);
    } catch (err) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (user?.role === 'admin') fetchAll(); }, [user]);

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`${API}/auth/users/${id}`, cfg());
      toast.success('User deleted');
      setUsers(prev => prev.filter(u => u._id !== id));
      setReviews(prev => prev.filter(r => r.userId?._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete user');
    }
    setConfirmDelete(null);
  };

  const handleDeleteReview = async (id) => {
    try {
      await axios.delete(`${API}/reviews/${id}`, cfg());
      toast.success('Review deleted');
      setReviews(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      toast.error('Failed to delete review');
    }
    setConfirmDelete(null);
  };

  const confirmAndDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.type === 'user') handleDeleteUser(confirmDelete.id);
    if (confirmDelete.type === 'review') handleDeleteReview(confirmDelete.id);
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div style={{ background: 'var(--dark-bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
          <ShieldAlert size={36} style={{ color: 'var(--neon-pink)', filter: 'drop-shadow(0 0 8px var(--neon-pink))' }} />
          <div>
            <h1 style={{
              fontFamily: "'VT323', monospace",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '0.1em',
              color: '#fff',
              textShadow: '0 0 20px rgba(255,45,120,0.4)',
              margin: 0,
            }}>
              ADMIN DASHBOARD
            </h1>
            <p style={{ color: 'rgba(200,220,255,0.4)', fontSize: '0.85rem', margin: 0, fontFamily: "'Poppins', sans-serif" }}>
              Manage users and moderate reviews
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
          {[
            { label: 'Total Users', value: users.length, icon: <Users size={20} />, color: 'var(--neon-cyan)' },
            { label: 'Total Reviews', value: reviews.length, icon: <MessageSquare size={20} />, color: 'var(--neon-pink)' },
            { label: 'Admin Users', value: users.filter(u => u.role === 'admin').length, icon: <ShieldAlert size={20} />, color: '#ffd700' },
          ].map(stat => (
            <div key={stat.label} style={{
              flex: '1 1 160px',
              background: 'var(--card-bg)',
              border: `1px solid ${stat.color}33`,
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}>
              <div style={{ color: stat.color, filter: `drop-shadow(0 0 6px ${stat.color})` }}>{stat.icon}</div>
              <div>
                <div style={{ fontFamily: "'VT323', monospace", fontSize: '2rem', color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '0.75rem', color: 'rgba(200,220,255,0.45)', marginTop: 2 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 24, borderBottom: '1px solid rgba(0,245,255,0.1)' }}>
          {[
            { id: 'users', label: 'USERS', icon: <Users size={15} /> },
            { id: 'reviews', label: 'REVIEWS', icon: <MessageSquare size={15} /> },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: tab === t.id ? '2px solid var(--neon-cyan)' : '2px solid transparent',
                color: tab === t.id ? 'var(--neon-cyan)' : 'rgba(200,220,255,0.4)',
                fontFamily: "'VT323', monospace",
                fontSize: '1.2rem',
                letterSpacing: '0.12em',
                padding: '10px 28px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'color 0.2s, border-color 0.2s',
                marginBottom: -1,
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{
            fontFamily: "'VT323', monospace",
            fontSize: '2rem',
            color: 'var(--neon-cyan)',
            textShadow: '0 0 12px var(--neon-cyan)',
            letterSpacing: '0.2em',
            textAlign: 'center',
            padding: '60px 0',
          }}>
            LOADING...
          </div>
        ) : (
          <>
            {/* ── USERS TAB ─────────────────────────────────────────────── */}
            {tab === 'users' && (
              <div>
                {users.length === 0 ? (
                  <p style={{ color: 'rgba(200,220,255,0.3)', fontFamily: "'VT323', monospace", fontSize: '1.3rem' }}>No users found.</p>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          {['Name', 'Email', 'Role', 'Joined', 'Action'].map(h => (
                            <th key={h} style={{
                              textAlign: 'left',
                              padding: '12px 16px',
                              fontFamily: "'VT323', monospace",
                              fontSize: '1rem',
                              letterSpacing: '0.12em',
                              color: 'var(--neon-cyan)',
                              borderBottom: '1px solid rgba(0,245,255,0.15)',
                              whiteSpace: 'nowrap',
                            }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u, i) => (
                          <tr key={u._id} style={{
                            background: i % 2 === 0 ? 'rgba(0,245,255,0.02)' : 'transparent',
                            transition: 'background 0.15s',
                          }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,245,255,0.06)'}
                            onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'rgba(0,245,255,0.02)' : 'transparent'}
                          >
                            <td style={{ padding: '14px 16px', color: '#e8e8ff', fontFamily: "'Poppins', sans-serif", fontSize: '0.88rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{
                                  width: 30, height: 30, borderRadius: '50%',
                                  background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-pink))',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontSize: '0.75rem', fontWeight: 700, color: '#06060e', flexShrink: 0,
                                }}>
                                  {u.name?.[0]?.toUpperCase()}
                                </div>
                                {u.name}
                              </div>
                            </td>
                            <td style={{ padding: '14px 16px', color: 'rgba(200,220,255,0.6)', fontFamily: "'Poppins', sans-serif", fontSize: '0.85rem' }}>{u.email}</td>
                            <td style={{ padding: '14px 16px' }}>
                              <span style={{
                                fontFamily: "'VT323', monospace",
                                fontSize: '0.95rem',
                                letterSpacing: '0.08em',
                                padding: '3px 10px',
                                border: `1px solid ${u.role === 'admin' ? '#ffd700' : 'rgba(0,245,255,0.25)'}`,
                                color: u.role === 'admin' ? '#ffd700' : 'var(--neon-cyan)',
                                boxShadow: u.role === 'admin' ? '0 0 8px rgba(255,215,0,0.2)' : 'none',
                              }}>
                                {u.role.toUpperCase()}
                              </span>
                            </td>
                            <td style={{ padding: '14px 16px', color: 'rgba(200,220,255,0.4)', fontFamily: "'Poppins', sans-serif", fontSize: '0.8rem' }}>
                              {new Date(u.createdAt).toLocaleDateString()}
                            </td>
                            <td style={{ padding: '14px 16px' }}>
                              {u.role !== 'admin' && (
                                <button
                                  onClick={() => setConfirmDelete({ type: 'user', id: u._id, label: u.name })}
                                  style={{
                                    background: 'transparent',
                                    border: '1px solid rgba(255,45,120,0.3)',
                                    color: 'rgba(255,45,120,0.6)',
                                    padding: '5px 12px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 6,
                                    fontFamily: "'VT323', monospace",
                                    fontSize: '0.95rem',
                                    letterSpacing: '0.05em',
                                    transition: 'all 0.2s',
                                  }}
                                  onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(255,45,120,0.12)';
                                    e.currentTarget.style.color = 'var(--neon-pink)';
                                    e.currentTarget.style.borderColor = 'var(--neon-pink)';
                                  }}
                                  onMouseLeave={e => {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = 'rgba(255,45,120,0.6)';
                                    e.currentTarget.style.borderColor = 'rgba(255,45,120,0.3)';
                                  }}
                                >
                                  <Trash2 size={13} /> DELETE
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ── REVIEWS TAB ─────────────────────────────────────────────── */}
            {tab === 'reviews' && (
              <div>
                {reviews.length === 0 ? (
                  <p style={{ color: 'rgba(200,220,255,0.3)', fontFamily: "'VT323', monospace", fontSize: '1.3rem' }}>No reviews found.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {reviews.map(review => (
                      <div key={review._id} style={{
                        background: 'var(--card-bg)',
                        border: '1px solid rgba(0,245,255,0.1)',
                        padding: '20px 24px',
                        display: 'flex',
                        gap: 20,
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                      }}>
                        {/* Meta */}
                        <div style={{ minWidth: 200, flexShrink: 0 }}>
                          <div style={{ fontFamily: "'VT323', monospace", fontSize: '1.15rem', color: 'var(--neon-cyan)', letterSpacing: '0.06em', marginBottom: 4 }}>
                            🎬 {review.movieId?.title || 'Deleted Movie'}
                          </div>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '0.82rem', color: 'rgba(200,220,255,0.5)' }}>
                            by {review.userId?.name || 'Deleted User'} ({review.userId?.email || '—'})
                          </div>
                          <div style={{ display: 'flex', gap: 2, marginTop: 8 }}>
                            {[1,2,3,4,5].map(n => (
                              <span key={n} style={{ color: n <= review.rating ? '#ffd700' : 'rgba(255,215,0,0.2)', fontSize: '1rem' }}>★</span>
                            ))}
                          </div>
                        </div>

                        {/* Review text */}
                        <div style={{ flex: 1, minWidth: 200 }}>
                          <p style={{
                            color: 'rgba(220,225,255,0.7)',
                            fontFamily: "'Poppins', sans-serif",
                            fontSize: '0.88rem',
                            lineHeight: 1.7,
                            margin: 0,
                          }}>
                            {review.reviewText}
                          </p>
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '0.75rem', color: 'rgba(200,220,255,0.3)', marginTop: 8 }}>
                            {new Date(review.createdAt).toLocaleString()}
                          </div>
                        </div>

                        {/* Delete btn */}
                        <button
                          onClick={() => setConfirmDelete({ type: 'review', id: review._id, label: `review by ${review.userId?.name || 'user'}` })}
                          style={{
                            background: 'transparent',
                            border: '1px solid rgba(255,45,120,0.3)',
                            color: 'rgba(255,45,120,0.6)',
                            padding: '6px 14px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontFamily: "'VT323', monospace",
                            fontSize: '0.95rem',
                            flexShrink: 0,
                            transition: 'all 0.2s',
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(255,45,120,0.12)';
                            e.currentTarget.style.color = 'var(--neon-pink)';
                            e.currentTarget.style.borderColor = 'var(--neon-pink)';
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'rgba(255,45,120,0.6)';
                            e.currentTarget.style.borderColor = 'rgba(255,45,120,0.3)';
                          }}
                        >
                          <Trash2 size={13} /> DELETE
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Confirm Delete Modal ─────────────────────────────────────── */}
      {confirmDelete && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(6,6,14,0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999,
        }}>
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid rgba(255,45,120,0.35)',
            boxShadow: '0 0 40px rgba(255,45,120,0.2)',
            padding: '40px 48px',
            maxWidth: 420,
            width: '90%',
            textAlign: 'center',
          }}>
            <AlertTriangle size={40} style={{ color: 'var(--neon-pink)', margin: '0 auto 20px', filter: 'drop-shadow(0 0 8px var(--neon-pink))' }} />
            <h3 style={{ fontFamily: "'VT323', monospace", fontSize: '1.8rem', letterSpacing: '0.1em', color: '#fff', margin: '0 0 12px' }}>
              CONFIRM DELETE
            </h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem', color: 'rgba(200,220,255,0.6)', margin: '0 0 32px', lineHeight: 1.6 }}>
              Are you sure you want to delete <strong style={{ color: '#fff' }}>{confirmDelete.label}</strong>? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={() => setConfirmDelete(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(0,245,255,0.3)',
                  color: 'var(--neon-cyan)',
                  padding: '10px 28px',
                  fontFamily: "'VT323', monospace",
                  fontSize: '1.1rem',
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,245,255,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                CANCEL
              </button>
              <button
                onClick={confirmAndDelete}
                style={{
                  background: 'rgba(255,45,120,0.1)',
                  border: '1px solid var(--neon-pink)',
                  color: 'var(--neon-pink)',
                  padding: '10px 28px',
                  fontFamily: "'VT323', monospace",
                  fontSize: '1.1rem',
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,45,120,0.2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,45,120,0.1)'}
              >
                DELETE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
