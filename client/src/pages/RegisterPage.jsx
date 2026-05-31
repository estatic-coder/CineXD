import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const RegisterPage = () => {
  const [name, setName]                   = useState('');
  const [email, setEmail]                 = useState('');
  const [password, setPassword]           = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register }                      = useContext(AuthContext);
  const navigate                          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      await register(name, email, password);
      toast.success('Registration successful!');
      navigate('/movies');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  const field = (label, type, value, onChange) => (
    <div style={{ marginBottom: 18 }}>
      <label className="neon-label">{label}</label>
      <input
        type={type}
        required
        className="neon-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ fontFamily: "'Poppins', sans-serif" }}
      />
    </div>
  );

  return (
    <div
      className="live-bg page-enter"
      style={{
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 440,
          background: 'rgba(13,13,26,0.92)',
          border: '1px solid rgba(255,45,120,0.2)',
          boxShadow: '0 0 40px rgba(255,45,120,0.08), 0 0 80px rgba(0,245,255,0.05)',
          padding: '44px 36px',
          backdropFilter: 'blur(16px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top accent */}
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: 2,
            background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-pink))',
            boxShadow: '0 0 12px var(--neon-pink)',
          }}
        />

        <h1
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '2.4rem',
            letterSpacing: '0.15em',
            textAlign: 'center',
            marginBottom: 36,
            color: '#fff',
            textShadow: '0 0 12px var(--neon-pink)',
          }}
        >
          CREATE ACCOUNT
        </h1>

        <form onSubmit={handleSubmit}>
          {field('FULL NAME', 'text', name, setName)}
          {field('EMAIL', 'email', email, setEmail)}
          {field('PASSWORD', 'password', password, setPassword)}
          {field('CONFIRM PASSWORD', 'password', confirmPassword, setConfirmPassword)}

          <button
            type="submit"
            className="btn-neon-pink"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.2rem', marginTop: 12 }}
          >
            REGISTER
          </button>
        </form>

        <p
          style={{
            marginTop: 28,
            textAlign: 'center',
            fontFamily: "'VT323', monospace",
            fontSize: '1.1rem',
            letterSpacing: '0.08em',
            color: 'rgba(200,220,255,0.4)',
          }}
        >
          ALREADY A MEMBER?{' '}
          <Link
            to="/login"
            style={{ color: 'var(--neon-cyan)', textDecoration: 'none', textShadow: '0 0 6px var(--neon-cyan)' }}
          >
            SIGN IN
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
