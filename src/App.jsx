import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Login from './Login';
import Dashboard from './Dashboard';
import RBACDashboard from './assets/RBACDashboard';
import ACLDashboard from './assets/ACLDashboard';
import ABACDashboard from './assets/ABACDashboard';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
};

function Home() {
  return (
    <div style={styles.home}>
      <h1 style={styles.title}>🔐 Authorization Models Demo</h1>
      <p style={styles.subtitle}>Choose an authorization type to test:</p>
      <div style={styles.cards}>
        <Link to="/rbac-login" style={styles.card}>
          <div style={{...styles.icon, background: '#007bff'}}>🎭</div>
          <h2>RBAC</h2>
          <p>Role-Based Access Control</p>
          <small>Access based on user role</small>
        </Link>
        <Link to="/acl-login" style={styles.card}>
          <div style={{...styles.icon, background: '#28a745'}}>👤</div>
          <h2>ACL</h2>
          <p>Access Control List</p>
          <small>Access based on specific users</small>
        </Link>
        <Link to="/abac-login" style={styles.card}>
          <div style={{...styles.icon, background: '#dc3545'}}>🔑</div>
          <h2>ABAC</h2>
          <p>Attribute-Based Access Control</p>
          <small>Access based on attributes</small>
        </Link>
      </div>
      <div style={styles.info}>
        <p><strong>Test Credentials:</strong></p>
        <div style={styles.creds}>
          <div>🔵 Admin: admin@test.com / admin123</div>
          <div>🟡 HR: hr@test.com / hr123</div>
          <div>🟢 Employee: employee@test.com / emp123</div>
          <div>🔴 Umer: umer@company.com / 123456</div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  home: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f5f5f5', padding: '20px' },
  title: { fontSize: '36px', marginBottom: '5px', color: '#333' },
  subtitle: { fontSize: '18px', color: '#666', marginBottom: '30px' },
  cards: { display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' },
  card: { background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '220px', textAlign: 'center', textDecoration: 'none', color: '#333', transition: 'transform 0.2s' },
  icon: { fontSize: '40px', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px', color: 'white' },
  info: { marginTop: '40px', background: 'white', padding: '20px 30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '500px' },
  creds: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', marginTop: '10px', fontSize: '13px' }
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/rbac-login" element={<Login />} />
          <Route path="/acl-login" element={<Login />} />
          <Route path="/abac-login" element={<Login />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/rbac-dashboard" element={
            <ProtectedRoute><RBACDashboard /></ProtectedRoute>
          } />
          <Route path="/acl-dashboard" element={
            <ProtectedRoute><ACLDashboard /></ProtectedRoute>
          } />
          <Route path="/abac-dashboard" element={
            <ProtectedRoute><ABACDashboard /></ProtectedRoute>
          } />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;