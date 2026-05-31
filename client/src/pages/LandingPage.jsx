import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, ChevronRight } from 'lucide-react';

/* ── Floating particles ─────────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      hue: Math.random() > 0.5 ? 185 : 330,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, 0.7)`;
        ctx.shadowColor = `hsl(${p.hue}, 100%, 60%)`;
        ctx.shadowBlur = 8;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="particles-canvas" />;
}

/* ── Landing Page ───────────────────────────────────────────────── */
const LandingPage = () => (
  <div
    className="live-bg page-enter"
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      width: '100%',
    }}
  >
    {/* Particles */}
    <ParticleCanvas />

    {/* Vignette overlay */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(6,6,14,0.85) 100%)',
      }}
    />

    {/* Content */}
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 1.5rem',
        width: '100%',
        maxWidth: '56rem',
        margin: '0 auto',
      }}
    >


      {/* Neon sign */}
      <h1 className="neon-sign" style={{ userSelect: 'none', textAlign: 'center' }}>
        CI<span className="neon-pink-letter">N</span>E
      </h1>

      {/* Floor glow */}
      <div
        className="neon-floor-glow"
        style={{ position: 'relative', marginTop: '-20px', marginLeft: 'auto', marginRight: 'auto' }}
      />

      {/* Tagline */}
      <p
        style={{
          marginTop: '2.5rem',
          fontSize: '1.05rem',
          maxWidth: '36rem',
          marginLeft: 'auto',
          marginRight: 'auto',
          lineHeight: 1.7,
          color: 'rgba(200,220,255,0.65)',
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 300,
        }}
      >
        Discover, rate &amp; dissect every frame. The underground cinema
        archive — powered by neon &amp; nostalgia.
      </p>

      {/* CTA buttons */}
      <div
        style={{
          marginTop: '2.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
        }}
      >
        <Link to="/movies" className="btn-neon-pink">
          <Play size={18} fill="currentColor" />
          Browse Films
        </Link>
        <Link to="/register" className="btn-neon-cyan">
          Join the Club
          <ChevronRight size={18} />
        </Link>
      </div>
    </div>

    {/* Bottom divider */}
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
      <hr className="neon-divider" />
    </div>
  </div>
);

export default LandingPage;
