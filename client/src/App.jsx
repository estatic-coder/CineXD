import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MoviesPage from './pages/MoviesPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  // Reset search query when navigating away from /movies
  React.useEffect(() => {
    if (location.pathname !== '/movies') setSearchQuery('');
  }, [location.pathname]);

  // Hide footer on full-screen pages to prevent scrolling / blank space
  const hideFooter = location.pathname === '/' || location.pathname === '/movies';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--dark-bg)',
        color: '#e8e8ff',
      }}
    >
      <Navbar onSearch={setSearchQuery} />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route path="/"           element={<LandingPage />} />
          <Route path="/login"      element={<LoginPage />} />
          <Route path="/register"   element={<RegisterPage />} />
          <Route path="/movies"     element={<MoviesPage searchQuery={searchQuery} />} />
          <Route path="/movies/:id" element={<MovieDetailsPage />} />
          <Route path="/profile"    element={<ProfilePage />} />
          <Route path="/admin"      element={<AdminDashboard />} />
        </Routes>
      </main>

      {!hideFooter && <Footer />}

      <ToastContainer
        theme="dark"
        position="bottom-right"
        autoClose={3000}
        toastStyle={{
          background: 'rgba(13,13,26,0.97)',
          border: '1px solid rgba(0,245,255,0.2)',
          boxShadow: '0 0 24px rgba(0,245,255,0.12)',
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.88rem',
          color: '#e8e8ff',
          borderRadius: 0,
        }}
      />
    </div>
  );
}

export default App;
