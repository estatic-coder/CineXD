import React, { useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './NoireCarousel.css';
import { tmdbImg } from '../utils/tmdb';

const AUTO_ADVANCE_MS = 5000;  // auto-slide every 5 s

const NoireCarousel = ({ movies }) => {
  const carouselRef = useRef(null);
  const listRef     = useRef(null);
  const lockRef     = useRef(false);   // prevent double-clicks
  const autoRef     = useRef(null);    // auto-advance timer
  const navigate    = useNavigate();

  /* ── helpers ───────────────────────────────────────────────────── */
  const acquireLock = () => {
    if (lockRef.current) return false;
    lockRef.current = true;
    setTimeout(() => { lockRef.current = false; }, 1400);
    return true;
  };

  const resetAutoAdvance = useCallback(() => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(handleNext, AUTO_ADVANCE_MS);
  }, []); // eslint-disable-line

  /* ── auto-advance on mount ─────────────────────────────────────── */
  useEffect(() => {
    autoRef.current = setInterval(handleNext, AUTO_ADVANCE_MS);
    return () => clearInterval(autoRef.current);
  }, []); // eslint-disable-line

  /* ── next ──────────────────────────────────────────────────────── */
  const handleNext = () => {
    if (!acquireLock()) return;
    const c    = carouselRef.current;
    const list = listRef.current;
    if (!c || !list) return;
    const items = list.querySelectorAll('.item');
    list.appendChild(items[0]);
    c.classList.remove('prev', 'showDetail');
    c.classList.add('next');
    resetAutoAdvance();
  };

  /* ── prev ──────────────────────────────────────────────────────── */
  const handlePrev = () => {
    if (!acquireLock()) return;
    const c    = carouselRef.current;
    const list = listRef.current;
    if (!c || !list) return;
    const items = list.querySelectorAll('.item');
    list.prepend(items[items.length - 1]);
    c.classList.remove('next', 'showDetail');
    c.classList.add('prev');
    resetAutoAdvance();
  };

  /* ── detail ────────────────────────────────────────────────────── */
  const showDetail = () => {
    clearInterval(autoRef.current);      // pause auto-advance in detail view
    const c = carouselRef.current;
    if (!c) return;
    c.classList.remove('next', 'prev');
    c.classList.add('showDetail');
  };

  const hideDetail = () => {
    const c = carouselRef.current;
    if (!c) return;
    c.classList.remove('showDetail');
    resetAutoAdvance();                  // resume
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="carousel" style={{ flex: '1 1 0%' }} ref={carouselRef}>
      <div className="list" ref={listRef}>
        {movies.map((movie) => (
          <div className="item" key={movie._id + Math.random()}>
            <img
              src={tmdbImg(movie.poster)}
              alt={movie.title}
              onError={e => { e.target.src = 'https://placehold.co/400x600/0d0d1a/00f5ff?text=CINE+XD'; }}
            />

            {/* ── Introduce panel ───────────────────────────── */}
            <div className="introduce">
              <div className="title">TOP RATED</div>
              <div className="topic">{movie.title}</div>
              <div className="des">{movie.description}</div>
              <button className="seeMore" onClick={showDetail}>
                SEE MORE &#8599;
              </button>
            </div>

            {/* ── Detail panel ──────────────────────────────── */}
            <div className="detail">
              <div className="title">{movie.title}</div>
              <div className="des">{movie.description}</div>

              <div className="specifications">
                <div>
                  <p>Rating</p>
                  <p>{movie.averageRating > 0 ? movie.averageRating.toFixed(1) : '—'}</p>
                </div>
                <div>
                  <p>Year</p>
                  <p>{movie.releaseYear}</p>
                </div>
                <div>
                  <p>Director</p>
                  <p>{movie.director ? movie.director.split(' ').pop() : '—'}</p>
                </div>
              </div>

              <div className="checkout">
                <button onClick={() => navigate(`/movies/${movie._id}`)}>
                  READ REVIEWS
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Controls ──────────────────────────────────────────────── */}
      <div className="arrows">
        <button id="prev" onClick={handlePrev} aria-label="Previous">&#8592;</button>
        <button id="next" onClick={handleNext} aria-label="Next">&#8594;</button>
        <button id="back" onClick={hideDetail} aria-label="Back">
          &#8592; Back
        </button>
      </div>
    </div>
  );
};

export default NoireCarousel;
