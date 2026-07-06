import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function ACLDashboard() {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      let endpoint = '';
      if (user?.email === 'umer@company.com') endpoint = '/acl/umer/';
      else if (user?.email === 'salar@company.com') endpoint = '/acl/salar/';
      else if (user?.email === 'faris@company.com') endpoint = '/acl/faris/';
      else endpoint = '/acl/employees/';
      
      const res = await API.get(endpoint);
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
          <h1>👤 ACL Dashboard</h1>
          <span style={styles.badge}>User-Based Access Control</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.userEmail}>{user?.email}</span>
          <span style={{...styles.roleBadge, background: '#28a745'}}>
            ACL: {user?.email?.split('@')[0]}
          </span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <div style={styles.content}>
        <div style={styles.card}>
          <h2>👋 Welcome, {user?.username}!</h2>
          <p style={styles.message}>{dashboardData?.message || 'Access granted based on user identity'}</p>
          
          <div style={styles.permissions}>
            <h3>ACL Permissions (User-Specific):</h3>
            <ul>
              {dashboardData?.permissions?.map((p, i) => (
                <li key={i} style={styles.permissionItem}>✅ {p}</li>
              ))}
              <li style={styles.permissionItem}>✅ Access granted to specific users only</li>
              {user?.email === 'umer@company.com' && <li style={styles.permissionItem}>✅ Full admin access (Umer only)</li>}
              {user?.email === 'salar@company.com' && <li style={styles.permissionItem}>✅ HR access (Salar only)</li>}
              {user?.email === 'faris@company.com' && <li style={styles.permissionItem}>✅ Employee access (Faris only)</li>}
            </ul>
          </div>

          {dashboardData?.users && (
            <div style={styles.userList}>
              <h3>📋 All Users (Umer Only):</h3>
              <table style={styles.table}>
                <thead>
                  <tr><th>Email</th><th>Username</th><th>Role</th></tr>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {dashboardData?.employees && (
            <div style={styles.userList}>
              <h3>📋 Employees List:</h3>
              <table style={styles.table}>
                <thead>
                  <tr><th>Email</th><th>Username</th><th>Department</th></tr>
                </thead>
                <tbody>
                  {dashboardData.employees.map(u => (
                    <tr key={u.id}>
                      <td>{u.email}</td>
                      <td>{u.username}</td>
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
  badge: { padding: '3px 12px', borderRadius: '12px', background: '#28a745', color: 'white', fontSize: '12px' },
  roleBadge: { padding: '5px 15px', borderRadius: '20px', color: 'white', fontSize: '12px', fontWeight: 'bold' },
  userEmail: { color: '#666', fontSize: '14px' },
  logoutBtn: { padding: '8px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  content: { padding: '30px', maxWidth: '1200px', margin: '0 auto' },
  card: { background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  message: { color: '#666', fontSize: '16px' },
  permissions: { marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' },
  permissionItem: { listStyle: 'none', padding: '3px 0', color: '#28a745' },
  userList: { marginTop: '20px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  roleTag: { padding: '2px 10px', borderRadius: '12px', color: 'white', fontSize: '11px' }
};

export default ACLDashboard;