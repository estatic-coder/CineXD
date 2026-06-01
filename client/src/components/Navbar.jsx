import React, { useContext, useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Clapperboard, LogOut, User, Search, X, Film, ShieldAlert } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ onSearch }) => {
  const { user, logout }  = useContext(AuthContext);
  const navigate          = useNavigate();
  const location          = useLocation();
  const [query, setQuery] = useState('');
  const inputRef          = useRef(null);

  const showSearch = location.pathname === '/movies';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (onSearch) onSearch(val);
  };

  const clearSearch = () => {
    setQuery('');
    if (onSearch) onSearch('');
    inputRef.current?.focus();
  };

  return (
    <nav style={{
      background: 'rgba(6,6,14,0.97)',
      borderBottom: '1px solid rgba(0,245,255,0.08)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      boxShadow: '0 1px 0 rgba(0,245,255,0.06), 0 4px 32px rgba(0,0,0,0.6)',
    }}>
      <div style={{
        width: '100%',
        margin: '0 auto',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
      }}>

        {/* ── Logo ──────────────────────────────────────────────────── */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          textDecoration: 'none',
          flexShrink: 0,
        }}>
          <div style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(255,45,120,0.15))',
            border: '1px solid rgba(0,245,255,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 12px rgba(0,245,255,0.12)',
          }}>
            <Clapperboard size={18} style={{
              color: 'var(--neon-cyan)',
              filter: 'drop-shadow(0 0 4px var(--neon-cyan))',
            }} />
          </div>
          <span style={{
            fontFamily: "'VT323', monospace",
            fontSize: '1.65rem',
            letterSpacing: '0.1em',
            lineHeight: 1,
            color: '#fff',
          }}>
            CINE<span style={{
              color: 'var(--neon-pink)',
              textShadow: '0 0 10px var(--neon-pink)',
            }}>XD</span>
          </span>
        </Link>

        {/* ── Search bar (only on /movies) ──────────────────────────── */}
        {showSearch && (
          <div style={{
            flex: 1,
            maxWidth: 640,
            position: 'relative',
            margin: '0 auto',
          }}>
            <Search size={14} style={{
              position: 'absolute',
              left: 13,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(0,245,255,0.5)',
              pointerEvents: 'none',
            }} />
            <input
              ref={inputRef}
              id="navbar-search"
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Search films..."
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,245,255,0.14)',
                borderRadius: 8,
                color: '#e8e8ff',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.84rem',
                padding: '9px 36px 9px 38px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s, background 0.2s',
                boxSizing: 'border-box',
              }}
              onFocus={e => {
                e.target.style.borderColor = 'rgba(0,245,255,0.45)';
                e.target.style.boxShadow   = '0 0 0 3px rgba(0,245,255,0.08)';
                e.target.style.background  = 'rgba(0,245,255,0.06)';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'rgba(0,245,255,0.14)';
                e.target.style.boxShadow   = 'none';
                e.target.style.background  = 'rgba(255,255,255,0.04)';
              }}
            />
            {query && (
              <button
                onClick={clearSearch}
                aria-label="Clear search"
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'rgba(200,220,255,0.35)',
                  padding: 2,
                  display: 'flex',
                  borderRadius: 4,
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>
        )}

        {/* ── Spacer when no search ──────────────────────────────────── */}
        {!showSearch && <div style={{ flex: 1 }} />}

        {/* ── Right nav items ──────────────────────────────────────── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0,
        }}>
          <NavLink to="/movies" active={location.pathname === '/movies'}>
            <Film size={14} style={{ marginRight: 6 }} />
            Films
          </NavLink>

          {/* Admin Panel link – only visible to admins */}
          {user?.role === 'admin' && (
            <NavLink to="/admin" active={location.pathname === '/admin'}>
              <ShieldAlert size={14} style={{ marginRight: 6, color: 'var(--neon-pink)' }} />
              Admin
            </NavLink>
          )}

          {user ? (
            <>
              {/* User pill */}
              <Link to="/profile" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '5px 12px',
                borderRadius: 6,
                background: 'rgba(0,245,255,0.06)',
                border: '1px solid rgba(0,245,255,0.12)',
                marginLeft: 4,
                textDecoration: 'none',
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(0,245,255,0.1)';
                e.currentTarget.style.borderColor = 'rgba(0,245,255,0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(0,245,255,0.06)';
                e.currentTarget.style.borderColor = 'rgba(0,245,255,0.12)';
              }}
              >
                <div style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-pink))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: '#06060e',
                  flexShrink: 0,
                }}>
                  {user.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: '0.83rem',
                  fontWeight: 500,
                  color: 'rgba(200,220,255,0.75)',
                  letterSpacing: '0.01em',
                }}>
                  {user.name}
                </span>
              </Link>

              {/* Logout button */}
              <button
                id="logout-btn"
                onClick={handleLogout}
                title="Sign out"
                style={{
                  background: 'none',
                  border: '1px solid rgba(255,45,120,0.15)',
                  borderRadius: 6,
                  cursor: 'pointer',
                  color: 'rgba(200,215,255,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '6px 10px',
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: '0.8rem',
                  transition: 'color 0.2s, border-color 0.2s, background 0.2s',
                  marginLeft: 2,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color        = 'var(--neon-pink)';
                  e.currentTarget.style.borderColor  = 'rgba(255,45,120,0.4)';
                  e.currentTarget.style.background   = 'rgba(255,45,120,0.06)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color        = 'rgba(200,215,255,0.35)';
                  e.currentTarget.style.borderColor  = 'rgba(255,45,120,0.15)';
                  e.currentTarget.style.background   = 'none';
                }}
              >
                <LogOut size={13} />
                <span>Sign out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              id="navbar-login-btn"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.84rem',
                fontWeight: 500,
                letterSpacing: '0.03em',
                color: 'rgba(6,6,14,0.95)',
                textDecoration: 'none',
                background: 'linear-gradient(135deg, var(--neon-cyan), #00c4cc)',
                padding: '7px 18px',
                borderRadius: 6,
                boxShadow: '0 0 14px rgba(0,245,255,0.25)',
                transition: 'box-shadow 0.2s, transform 0.15s',
                marginLeft: 4,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 0 22px rgba(0,245,255,0.45)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 0 14px rgba(0,245,255,0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

function NavLink({ to, children, active }) {
  return (
    <Link
      to={to}
      style={{
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.84rem',
        fontWeight: 500,
        letterSpacing: '0.03em',
        color: active ? 'var(--neon-cyan)' : 'rgba(200,215,255,0.45)',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        padding: '6px 12px',
        borderRadius: 6,
        background: active ? 'rgba(0,245,255,0.07)' : 'transparent',
        border: active ? '1px solid rgba(0,245,255,0.15)' : '1px solid transparent',
        transition: 'color 0.2s, background 0.2s, border-color 0.2s',
      }}
      onMouseEnter={e => {
        if (!active) {
          e.currentTarget.style.color      = 'var(--neon-cyan)';
          e.currentTarget.style.background = 'rgba(0,245,255,0.05)';
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          e.currentTarget.style.color      = 'rgba(200,215,255,0.45)';
          e.currentTarget.style.background = 'transparent';
        }
      }}
    >
      {children}
    </Link>
  );
}

export default Navbar;
