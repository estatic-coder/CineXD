import React from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard, Globe, Mail, Film } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'rgba(6,6,14,0.97)',
        borderTop: '1px solid rgba(0,245,255,0.1)',
        padding: '48px 0 28px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient top glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.4), rgba(255,45,120,0.4), transparent)',
          boxShadow: '0 0 20px rgba(0,245,255,0.2)',
        }}
      />

      <div
        style={{
          maxWidth: 1140,
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 40,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                textDecoration: 'none',
                marginBottom: 12,
              }}
            >
              <Clapperboard
                size={24}
                style={{
                  color: 'var(--neon-cyan)',
                  filter: 'drop-shadow(0 0 5px var(--neon-cyan))',
                }}
              />
              <span
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '1.8rem',
                  letterSpacing: '0.12em',
                  color: '#fff',
                  textShadow: '0 0 8px var(--neon-cyan)',
                }}
              >
                CINE<span style={{ color: 'var(--neon-pink)', textShadow: '0 0 8px var(--neon-pink)' }}>XD</span>
              </span>
            </Link>
            <p
              style={{
                fontSize: '0.82rem',
                color: 'rgba(200,215,255,0.35)',
                maxWidth: 220,
                lineHeight: 1.6,
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              The underground cinema archive — powered by neon &amp; nostalgia.
            </p>
          </div>

          {/* Nav columns */}
          <div style={{ display: 'flex', gap: 60, flexWrap: 'wrap' }}>
            <FooterCol title="EXPLORE">
              <FooterLink to="/movies">Browse Films</FooterLink>
              <FooterLink to="/login">Sign In</FooterLink>
              <FooterLink to="/register">Join the Club</FooterLink>
            </FooterCol>

            <FooterCol title="COMMUNITY">
              <FooterLink to="/movies">Latest Reviews</FooterLink>
              <FooterLink to="/movies">Top Rated</FooterLink>
            </FooterCol>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: 'rgba(200,215,255,0.06)',
            marginBottom: 24,
          }}
        />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '0.95rem',
              letterSpacing: '0.12em',
              color: 'rgba(200,215,255,0.22)',
            }}
          >
            &copy; {year} CINEXD — ALL RIGHTS RESERVED
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: 18 }}>
            {[
              { Icon: Globe,   label: 'Website'  },
              { Icon: Mail,    label: 'Contact' },
              { Icon: Film,    label: 'Letterboxd' },
            ].map(({ Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                style={{
                  background: 'none',
                  border: '1px solid rgba(0,245,255,0.12)',
                  padding: '7px',
                  cursor: 'pointer',
                  color: 'rgba(200,215,255,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--neon-cyan)';
                  e.currentTarget.style.borderColor = 'rgba(0,245,255,0.4)';
                  e.currentTarget.style.boxShadow = '0 0 10px rgba(0,245,255,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(200,215,255,0.35)';
                  e.currentTarget.style.borderColor = 'rgba(0,245,255,0.12)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

function FooterCol({ title, children }) {
  return (
    <div>
      <p
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '0.85rem',
          letterSpacing: '0.2em',
          color: 'var(--neon-cyan)',
          textShadow: '0 0 6px var(--neon-cyan)',
          marginBottom: 14,
        }}
      >
        {title}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {children}
      </div>
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      style={{
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.82rem',
        color: 'rgba(200,215,255,0.38)',
        textDecoration: 'none',
        transition: 'color 0.2s',
        letterSpacing: '0.02em',
      }}
      onMouseEnter={e => (e.currentTarget.style.color = 'rgba(200,215,255,0.8)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,215,255,0.38)')}
    >
      {children}
    </Link>
  );
}

export default Footer;
