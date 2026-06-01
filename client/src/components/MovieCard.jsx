import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { tmdbImg } from '../utils/tmdb';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movies/${movie._id}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="neon-card" style={{ borderRadius: 0 }}>
        {/* Poster */}
        <div style={{ position: 'relative', aspectRatio: '2/3', overflow: 'hidden', background: '#000' }}>
          <img
            src={tmdbImg(movie.poster) || 'https://placehold.co/400x600/0a0a1a/00f5ff?text=NO+POSTER'}
            alt={movie.title}
            onError={e => { e.currentTarget.src = 'https://placehold.co/400x600/0a0a1a/00f5ff?text=NO+POSTER'; }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: 'grayscale(40%)',
              transition: 'filter 0.4s, transform 0.4s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.filter = 'grayscale(0%)';
              e.currentTarget.style.transform = 'scale(1.06)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.filter = 'grayscale(40%)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          />
          {/* Overlay on hover */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(6,6,14,0.9) 0%, rgba(6,6,14,0.1) 60%, transparent 100%)',
            }}
          />
          {/* Genre chip */}
          {movie.genre && movie.genre[0] && (
            <span
              className="neon-tag"
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                fontSize: '0.8rem',
              }}
            >
              {movie.genre[0].toUpperCase()}
            </span>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '12px 14px 14px' }}>
          <h3
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '1.2rem',
              letterSpacing: '0.08em',
              color: '#e8e8ff',
              margin: '0 0 6px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {movie.title.toUpperCase()}
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '1rem',
                color: 'rgba(200,220,255,0.45)',
                letterSpacing: '0.08em',
              }}
            >
              {movie.releaseYear}
            </span>
            <div
              className="star-glow"
              style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.95rem', fontFamily: "'VT323', monospace" }}
            >
              <Star size={13} fill="currentColor" />
              {movie.averageRating > 0 ? movie.averageRating.toFixed(1) : '—'}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
