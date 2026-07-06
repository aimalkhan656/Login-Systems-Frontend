import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function RBACDashboard() {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get('/rbac/admin/');
      setDashboardData(res.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) return <div style={styles.loading}>Loading Dashboard...</div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <h1>🎭 RBAC Dashboard</h1>
          <span style={styles.badge}>Role-Based Access Control</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.userEmail}>{user?.email}</span>
          <span style={{...styles.roleBadge, background: user?.role === 'admin' ? '#dc3545' : user?.role === 'hr' ? '#ffc107' : '#28a745'}}>
            {user?.role?.toUpperCase()}
          </span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <div style={styles.content}>
        <div style={styles.card}>
          <h2>👋 Welcome, {user?.username}!</h2>
          <p style={styles.message}>{dashboardData?.message || 'Welcome to your dashboard'}</p>
          
          <div style={styles.permissions}>
            <h3>Your Permissions (RBAC):</h3>
            <ul>
              {dashboardData?.permissions?.map((p, i) => (
                <li key={i} style={styles.permissionItem}>✅ {p}</li>
              ))}
            </ul>
          </div>

          <div style={styles.stats}>
            <h3>System Statistics:</h3>
            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <h4>Total Users</h4>
                <p style={styles.statNumber}>{dashboardData?.users?.length || 0}</p>
              </div>
              <div style={styles.statCard}>
                <h4>Admins</h4>
                <p style={styles.statNumber}>{dashboardData?.users?.filter(u => u.role === 'admin').length || 0}</p>
              </div>
              <div style={styles.statCard}>
                <h4>HR</h4>
                <p style={styles.statNumber}>{dashboardData?.users?.filter(u => u.role === 'hr').length || 0}</p>
              </div>
              <div style={styles.statCard}>
                <h4>Employees</h4>
                <p style={styles.statNumber}>{dashboardData?.users?.filter(u => u.role === 'employee').length || 0}</p>
              </div>
            </div>
          </div>

          {dashboardData?.users && (
            <div style={styles.userList}>
              <h3>📋 All Users:</h3>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Department</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.users.map(u => (
                    <tr key={u.id}>
                      <td>{u.email}</td>
                      <td>{u.username}</td>
                      <td>
                        <span style={{...styles.roleTag, background: u.role === 'admin' ? '#dc3545' : u.role === 'hr' ? '#ffc107' : '#28a745'}}>
                          {u.role}
                        </span>
                      </td>
                      <td>{u.department || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#f5f5f5' },
  loading: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontSize: '18px' },
  header: { background: 'white', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flexWrap: 'wrap' },
  headerLeft: { display: 'flex', alignItems: 'center', gap: '15px' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '15px' },
  badge: { padding: '3px 12px', borderRadius: '12px', background: '#007bff', color: 'white', fontSize: '12px' },
  roleBadge: { padding: '5px 15px', borderRadius: '20px', color: 'white', fontSize: '12px', fontWeight: 'bold' },
  userEmail: { color: '#666', fontSize: '14px' },
  logoutBtn: { padding: '8px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  content: { padding: '30px', maxWidth: '1200px', margin: '0 auto' },
  card: { background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  message: { color: '#666', fontSize: '16px' },
  permissions: { marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' },
  permissionItem: { listStyle: 'none', padding: '3px 0', color: '#28a745' },
  stats: { marginTop: '20px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginTop: '10px' },
  statCard: { background: '#f8f9fa', padding: '15px', borderRadius: '8px', textAlign: 'center' },
  statNumber: { fontSize: '28px', fontWeight: 'bold', margin: '5px 0', color: '#007bff' },
  userList: { marginTop: '20px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  roleTag: { padding: '2px 10px', borderRadius: '12px', color: 'white', fontSize: '11px' }
};

export default RBACDashboard;