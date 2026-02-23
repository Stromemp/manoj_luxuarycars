import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import carImage from '../assets/mclaren-w1-orange-side-profile.jpg';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await axios.post('http://localhost:8080/api/auth/admin/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('fullName', res.data.fullName);
      localStorage.setItem('email', res.data.email);
      navigate('/admin');
    } catch (err) {
      setMsg(err.response?.data?.error || 'Access denied. Admin credentials required.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>
        <div style={styles.adminBadge}>ADMIN</div>
        <h1 style={styles.brand}>LUXURY CARS</h1>
        <p style={styles.tagline}>Administration Portal</p>

        <form onSubmit={submit}>
          <input
            style={styles.input}
            placeholder="Admin Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            style={styles.input}
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button style={styles.button} disabled={loading}>
            {loading ? 'Authenticating...' : 'ADMIN LOGIN'}
          </button>
        </form>

        {msg && <div style={styles.message}>{msg}</div>}

        <p style={styles.switch}>
          <span style={styles.link} onClick={() => navigate('/login')}>← Back to User Login</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: '100vh',
    width: '100vw',
    backgroundImage: `url(${carImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Poppins, sans-serif',
    overflow: 'hidden'
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 100%)',
    backdropFilter: 'blur(2px)'
  },
  card: {
    position: 'relative',
    background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(10px)',
    padding: '35px',
    width: '380px',
    borderRadius: '18px',
    boxShadow: '0 25px 60px rgba(0,0,0,0.9)',
    textAlign: 'center',
    border: '1px solid rgba(212,175,55,0.3)'
  },
  adminBadge: {
    display: 'inline-block',
    background: 'linear-gradient(135deg, #d4af37, #f2d680)',
    color: '#000',
    padding: '4px 16px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 'bold',
    letterSpacing: '2px',
    marginBottom: '15px'
  },
  brand: {
    color: '#d4af37',
    letterSpacing: '3px',
    fontSize: '28px',
    marginBottom: '3px'
  },
  tagline: {
    color: '#999',
    fontSize: '13px',
    marginBottom: '25px',
    fontStyle: 'italic'
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '12px',
    borderRadius: '8px',
    border: '1px solid #333',
    background: '#111',
    color: '#fff',
    fontSize: '13px',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg,#d4af37,#f2d680)',
    border: 'none',
    borderRadius: '30px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '8px',
    color: '#000',
    fontSize: '14px'
  },
  message: {
    marginTop: '12px',
    color: '#e74c3c',
    fontSize: '13px'
  },
  switch: {
    marginTop: '15px',
    color: '#aaa',
    fontSize: '12px'
  },
  link: {
    color: '#d4af37',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};
