import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import API from './api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getLoginEndpoint = () => {
    const path = location.pathname;
    if (path.includes('rbac')) return '/rbac/login/';
    if (path.includes('acl')) return '/acl/login/';
    if (path.includes('abac')) return '/abac/login/';
    return '/login/';
  };

  const getDashboardPath = () => {
    const path = location.pathname;
    if (path.includes('rbac')) return '/rbac-dashboard';
    if (path.includes('acl')) return '/acl-dashboard';
    if (path.includes('abac')) return '/abac-dashboard';
    return '/dashboard';
  };

  const getAuthType = () => {
    if (location.pathname.includes('rbac')) return 'RBAC';
    if (location.pathname.includes('acl')) return 'ACL';
    if (location.pathname.includes('abac')) return 'ABAC';
    return 'Login';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Log what we're trying to send
    console.log('🔑 Login attempt:');
    console.log('  Email:', email);
    console.log('  Password:', password);
    console.log('  Endpoint:', getLoginEndpoint());
    
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const endpoint = getLoginEndpoint();
      
      const response = await API.post(endpoint, { 
        email: email.trim(), 
        password: password.trim() 
      });
      
      console.log('✅ Login successful:', response.data);
      
      const { user, tokens } = response.data;
      
      localStorage.setItem('access', tokens.access);
      localStorage.setItem('refresh', tokens.refresh);
      localStorage.setItem('user', JSON.stringify(user));
      
      const dashboardPath = getDashboardPath();
      console.log('🚀 Navigating to:', dashboardPath);
      
      // Use window.location for reliable redirect
      window.location.href = dashboardPath;
      
    } catch (error) {
      console.error('❌ Login error:', error);
      if (error.response) {
        setError(error.response.data?.error || 'Invalid credentials');
      } else if (error.request) {
        setError('Cannot connect to server. Make sure backend is running.');
      } else {
        setError(error.message || 'Login failed');
      }
    }
    setLoading(false);
  };

  const authType = getAuthType();

  const getColor = () => {
    if (authType === 'RBAC') return '#007bff';
    if (authType === 'ACL') return '#28a745';
    if (authType === 'ABAC') return '#dc3545';
    return '#007bff';
  };

  return (
    <div style={styles.container}>
      <div style={{...styles.card, borderTop: `4px solid ${getColor()}`}}>
        <h1 style={styles.title}>🔐 {authType} Login</h1>
        <p style={styles.subtitle}>{authType} - Access Control</p>
        
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
              autoComplete="email"
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
              autoComplete="current-password"
            />
          </div>
          
          {error && <div style={styles.error}>{error}</div>}
          
          <button 
            type="submit" 
            style={{...styles.button, background: getColor()}} 
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div style={styles.credentials}>
          <p style={styles.credTitle}><strong>Test Credentials:</strong></p>
          <div style={styles.credRow}>🔵 <strong>Admin:</strong> admin@test.com / admin123</div>
          <div style={styles.credRow}>🟡 <strong>HR:</strong> hr@test.com / hr123</div>
          <div style={styles.credRow}>🟢 <strong>Employee:</strong> employee@test.com / emp123</div>
          <div style={styles.credRow}>🔴 <strong>Umer:</strong> umer@company.com / 123456</div>
          <div style={styles.credRow}>🟠 <strong>Salar:</strong> salar@company.com / 123456</div>
          <div style={styles.credRow}>🟣 <strong>Faris:</strong> faris@company.com / 123456</div>
          <div style={styles.credRow}><small style={{color: '#999'}}>👆 Click on any credential and type it manually</small></div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#f0f2f5',
    padding: '20px',
  },
  card: {
    background: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '420px',
    maxWidth: '100%',
  },
  title: {
    textAlign: 'center',
    marginBottom: '5px',
    color: '#333',
    fontSize: '28px',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    fontSize: '14px',
    marginBottom: '30px',
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '500',
    color: '#555',
    fontSize: '14px',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
    outline: 'none',
    backgroundColor: 'white',
  },
  error: {
    color: 'red',
    marginBottom: '15px',
    padding: '10px',
    background: '#ffebee',
    borderRadius: '4px',
    textAlign: 'center',
  },
  button: {
    width: '100%',
    padding: '14px',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  credentials: {
    marginTop: '25px',
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '8px',
    fontSize: '13px',
  },
  credTitle: {
    marginBottom: '8px',
  },
  credRow: {
    padding: '3px 0',
    fontSize: '13px',
  }
};

export default Login;