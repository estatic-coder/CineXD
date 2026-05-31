import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const { login }               = useContext(AuthContext);
  const navigate                = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Access granted!');
      navigate('/movies');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="live-bg"
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 420 }}>

        {/* ── Header ──────────────────────────────────── */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h1
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '3rem',
              letterSpacing: '0.15em',
              color: '#fff',
              textShadow: '0 0 20px rgba(0,245,255,0.5)',
              margin: 0,
              lineHeight: 1,
            }}
          >
            SIGN IN
          </h1>
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.83rem',
              color: 'rgba(200,215,255,0.38)',
              marginTop: 8,
              letterSpacing: '0.03em',
            }}
          >
            Welcome back to the archive
          </p>
        </div>

        {/* ── Card ────────────────────────────────────── */}
        <div
          style={{
            background: 'rgba(13,13,26,0.95)',
            border: '1px solid rgba(0,245,255,0.15)',
            boxShadow: '0 0 60px rgba(0,245,255,0.06), 0 24px 48px rgba(0,0,0,0.4)',
            padding: '36px 32px 32px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Top accent line */}
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: 2,
              background: 'linear-gradient(90deg, var(--neon-pink), var(--neon-cyan), var(--neon-pink))',
              boxShadow: '0 0 10px var(--neon-cyan)',
            }}
          />

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <FieldGroup
              label="Email"
              icon={<Mail size={14} />}
            >
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="neon-input"
                style={{ fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem' }}
              />
            </FieldGroup>

            {/* Password */}
            <FieldGroup
              label="Password"
              icon={<Lock size={14} />}
              style={{ marginBottom: 28 }}
            >
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="neon-input"
                style={{ fontFamily: "'Poppins', sans-serif", fontSize: '0.9rem' }}
              />
            </FieldGroup>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                background: loading ? 'rgba(0,245,255,0.08)' : 'transparent',
                border: '1px solid var(--neon-cyan)',
                color: 'var(--neon-cyan)',
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: '0.9rem',
                letterSpacing: '0.08em',
                padding: '13px 20px',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'all 0.2s',
                boxShadow: '0 0 10px rgba(0,245,255,0.15)',
              }}
              onMouseEnter={e => {
                if (!loading) {
                  e.currentTarget.style.background = 'rgba(0,245,255,0.1)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(0,245,255,0.3)';
                }
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = '0 0 10px rgba(0,245,255,0.15)';
              }}
            >
              {loading ? 'AUTHENTICATING...' : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </button>
          </form>
        </div>

        {/* ── Divider ─────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            margin: '24px 0',
          }}
        >
          <div style={{ flex: 1, height: 1, background: 'rgba(200,215,255,0.08)' }} />
          <span
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.75rem',
              color: 'rgba(200,215,255,0.25)',
              letterSpacing: '0.08em',
            }}
          >
            OR
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(200,215,255,0.08)' }} />
        </div>

        {/* ── Sign Up CTA ─────────────────────────────── */}
        <div
          style={{
            background: 'rgba(255,45,120,0.04)',
            border: '1px solid rgba(255,45,120,0.18)',
            padding: '22px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.87rem',
                fontWeight: 600,
                color: '#e8e8ff',
                margin: '0 0 4px',
              }}
            >
              New to CineXD?
            </p>
            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.77rem',
                color: 'rgba(200,215,255,0.38)',
                margin: 0,
              }}
            >
              Create your free account
            </p>
          </div>
          <Link
            to="/register"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              background: 'transparent',
              border: '1px solid var(--neon-pink)',
              color: 'var(--neon-pink)',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: '0.83rem',
              letterSpacing: '0.05em',
              padding: '9px 18px',
              textDecoration: 'none',
              transition: 'all 0.2s',
              boxShadow: '0 0 8px rgba(255,45,120,0.15)',
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--neon-pink)';
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(255,45,120,0.4)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--neon-pink)';
              e.currentTarget.style.boxShadow = '0 0 8px rgba(255,45,120,0.15)';
            }}
          >
            <Sparkles size={14} />
            Sign Up
          </Link>
        </div>

      </div>
    </div>
  );
};

function FieldGroup({ label, icon, children, style = {} }) {
  return (
    <div style={{ marginBottom: 18, ...style }}>
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.77rem',
          fontWeight: 600,
          letterSpacing: '0.08em',
          color: 'rgba(200,215,255,0.45)',
          textTransform: 'uppercase',
          marginBottom: 7,
        }}
      >
        <span style={{ color: 'var(--neon-cyan)', opacity: 0.7 }}>{icon}</span>
        {label}
      </label>
      {children}
    </div>
  );
}

export default LoginPage;
