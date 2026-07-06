import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import API from './api';

function Dashboard() {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get('/dashboard/');
      setData(res.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <h1>📊 Dashboard</h1>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.userEmail}>{user?.email}</span>
          <span style={{...styles.roleBadge, background: user?.role === 'admin' ? '#dc3545' : user?.role === 'hr' ? '#ffc107' : '#28a745'}}>
            {user?.role?.toUpperCase()}
          </span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      {/* Content */}
      <div style={styles.content}>
        <div style={styles.welcomeCard}>
          <h2>👋 Welcome, {user?.username || user?.email}!</h2>
          <p style={styles.message}>{data?.message || 'Welcome to your dashboard'}</p>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h4>Total Users</h4>
            <p style={styles.statNumber}>{data?.stats?.total_users || 0}</p>
          </div>
          <div style={styles.statCard}>
            <h4>Admins</h4>
            <p style={styles.statNumber}>{data?.stats?.admins || 0}</p>
          </div>
          <div style={styles.statCard}>
            <h4>HR</h4>
            <p style={styles.statNumber}>{data?.stats?.hr_count || 0}</p>
          </div>
          <div style={styles.statCard}>
            <h4>Employees</h4>
            <p style={styles.statNumber}>{data?.stats?.employees || 0}</p>
          </div>
        </div>

        {/* Role Info */}
        <div style={styles.roleCard}>
          <h3>Your Role: {user?.role?.toUpperCase()}</h3>
          <div style={styles.permissions}>
            <strong>Permissions:</strong>
            <ul>
              {data?.permissions?.map((p, i) => (
                <li key={i}>✅ {p}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* User List (Admin Only) */}
        {user?.role === 'admin' && data?.users && (
          <div style={styles.userList}>
            <h3>📋 All Users</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Username</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map(u => (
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

        {/* Employee List (HR Only) */}
        {user?.role === 'hr' && data?.employees && (
          <div style={styles.userList}>
            <h3>📋 Employees</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Username</th>
                  <th>Department</th>
                </tr>
              </thead>
              <tbody>
                {data.employees.map(u => (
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
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f5f5f5',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '18px',
    color: '#666',
  },
  header: {
    background: 'white',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    flexWrap: 'wrap',
    gap: '10px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    flexWrap: 'wrap',
  },
  userEmail: {
    color: '#666',
    fontSize: '14px',
  },
  roleBadge: {
    padding: '5px 15px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  logoutBtn: {
    padding: '8px 20px',
    background: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  content: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  welcomeCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '20px',
  },
  message: {
    color: '#666',
    fontSize: '16px',
    marginTop: '5px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px',
    marginBottom: '20px',
  },
  statCard: {
    background: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '28px',
    fontWeight: 'bold',
    margin: '5px 0',
    color: '#007bff',
  },
  roleCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '20px',
  },
  permissions: {
    marginTop: '10px',
  },
  userList: {
    background: 'white',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '10px',
  },
  roleTag: {
    padding: '2px 10px',
    borderRadius: '12px',
    color: 'white',
    fontSize: '11px',
  },
};

export default Dashboard;