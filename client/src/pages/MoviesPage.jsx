import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NoireCarousel from '../components/NoireCarousel';

const MoviesPage = ({ searchQuery = '' }) => {
  const [movies, setMovies]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/movies')
      .then(({ data }) => setMovies(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Filter by search query from Navbar
  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Ensure at least 5 items for carousel
  let carouselMovies = [...filtered];
  while (carouselMovies.length > 0 && carouselMovies.length < 5) {
    carouselMovies = [...carouselMovies, ...filtered];
  }

  const containerStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <div className="live-bg" style={containerStyle}>
      {loading ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'VT323', monospace",
            fontSize: '2rem',
            letterSpacing: '0.2em',
            color: 'var(--neon-cyan)',
            textShadow: '0 0 12px var(--neon-cyan)',
          }}
        >
          LOADING...
        </div>
      ) : carouselMovies.length > 0 ? (
        <NoireCarousel movies={carouselMovies.slice(0, 15)} />
      ) : (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'VT323', monospace",
            letterSpacing: '0.15em',
          }}
        >
          <p style={{ fontSize: '3rem', color: 'var(--neon-pink)', textShadow: '0 0 12px var(--neon-pink)' }}>
            NO RESULTS
          </p>
          <p style={{ fontSize: '1.3rem', color: 'rgba(200,220,255,0.4)', marginTop: 8 }}>
            No films matched &ldquo;{searchQuery}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
};

export default MoviesPage;
