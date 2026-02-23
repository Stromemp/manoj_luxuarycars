import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/auth.css';
import carImage from '../assets/mclaren-w1-orange-side-profile.jpg';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('fullName', res.data.fullName);
      localStorage.setItem('email', res.data.email);
      navigate('/');
    } catch (err) {
      setMsg('Invalid credentials');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <h1 style={styles.brand}>LUXURY CARS</h1>
        <p style={styles.tagline}>Drive Your Dream</p>

        <form onSubmit={submit}>
          <input
            style={styles.input}
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            style={styles.input}
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button style={styles.button}>LOGIN</button>
        </form>

        {msg && <div style={styles.message}>{msg}</div>}

        <p style={styles.switch}>
          New here? <span style={styles.link} onClick={() => navigate('/signup')}>Create an account</span>
        </p>
        <p style={{ ...styles.switch, marginTop: '8px' }}>
          <span style={styles.link} onClick={() => navigate('/admin/login')}>Admin Login →</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: '100vh',
    width: '100vw',
    backgroundImage:
      `url(${carImage})`,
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
    background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 100%)',
    backdropFilter: 'blur(1px)'
  },
  card: {
    position: 'relative',
    background: 'rgba(0,0,0,0.65)',
    backdropFilter: 'blur(10px)',
    padding: '35px',
    width: '380px',
    borderRadius: '18px',
    boxShadow: '0 25px 60px rgba(0,0,0,0.9)',
    textAlign: 'center'
  },
  brand: {
    color: '#d4af37',
    letterSpacing: '3px',
    fontSize: '28px',
    marginBottom: '3px'
  },
  tagline: {
    color: '#ccc',
    fontSize: '14px',
    marginBottom: '20px'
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
    marginTop: '8px'
  },
  message: {
    marginTop: '12px',
    color: '#d4af37',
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
