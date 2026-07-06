import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from './api';

function ABACLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/abac/login/', { email, password });
      const { user, tokens, message } = res.data;
      
      localStorage.setItem('access', tokens.access);
      localStorage.setItem('refresh', tokens.refresh);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('auth_type', 'ABAC');
      
      navigate('/abac-dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={{...styles.card, borderTop: '4px solid #dc3545'}}>
        <h1 style={styles.title}>🔑 ABAC Login</h1>
        <p style={styles.subtitle}>Attribute-Based Access Control</p>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Loading...' : 'Login'}
          </button>
        </form>
        <div style={styles.info}>
          <p><strong>ABAC Demo Users (Attributes):</strong></p>
          <small>🔴 Umer: umer@company.com / 123456 (Dept: IT, Clearance: 3)</small><br/>
          <small>🟡 Salar: salar@company.com / 123456 (Dept: HR, Clearance: 2)</small><br/>
          <small>🟢 Faris: faris@company.com / 123456 (Dept: Eng, Clearance: 1)</small>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' },
  card: { background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '400px' },
  title: { textAlign: 'center', marginBottom: '5px', color: '#333' },
  subtitle: { textAlign: 'center', color: '#666', fontSize: '14px', marginBottom: '20px' },
  input: { width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
  error: { color: 'red', marginBottom: '15px', textAlign: 'center' },
  button: { width: '100%', padding: '12px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  info: { marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '4px', fontSize: '13px' }
};

export default ABACLogin;