import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function ABACDashboard() {
  const { user, logout } = useAuth();
  const [attributes, setAttributes] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Get user attributes
      const userRes = await API.get('/abac/user-attributes/');
      setAttributes(userRes.data);
      
      // Get department documents
      const docRes = await API.get('/abac/documents/');
      setDocuments(docRes.data.documents || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) return <div style={styles.loading}>Loading Dashboard...</div>;

  const currentHour = new Date().getHours();
  const isWorkingHours = currentHour >= 9 && currentHour <= 18;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <h1>🔑 ABAC Dashboard</h1>
          <span style={styles.badge}>Attribute-Based Access Control</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.userEmail}>{user?.email}</span>
          <span style={{...styles.roleBadge, background: '#dc3545'}}>ABAC</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <div style={styles.content}>
        <div style={styles.card}>
          <h2>👋 Welcome, {user?.username}!</h2>
          
          <div style={styles.attributes}>
            <h3>📊 Your Attributes:</h3>
            <div style={styles.attributesGrid}>
              <div style={styles.attributeItem}>
                <label>Department</label>
                <span style={styles.attributeValue}>{attributes?.department || user?.department || 'Not assigned'}</span>
              </div>
              <div style={styles.attributeItem}>
                <label>Clearance Level</label>
                <span style={{...styles.attributeValue, ...styles.clearanceBadge(attributes?.clearance_level || user?.clearance_level || 1)}}>
                  Level {attributes?.clearance_level || user?.clearance_level || 1}
                </span>
              </div>
              <div style={styles.attributeItem}>
                <label>Location</label>
                <span style={styles.attributeValue}>{attributes?.location || user?.location || 'Remote'}</span>
              </div>
              <div style={styles.attributeItem}>
                <label>Employee Type</label>
                <span style={styles.attributeValue}>{attributes?.employee_type || user?.employee_type || 'fulltime'}</span>
              </div>
              <div style={styles.attributeItem}>
                <label>Role</label>
                <span style={styles.attributeValue}>{attributes?.role || user?.role}</span>
              </div>
            </div>
          </div>

          <div style={styles.permissions}>
            <h3>🔐 ABAC Access Rules:</h3>
            <div style={styles.rulesGrid}>
              <div style={styles.ruleItem}>
                <span style={styles.ruleIcon}>🏢</span>
                <div>
                  <strong>Department Access</strong>
                  <p>Only documents from your department are visible</p>
                  <small>Your Dept: {attributes?.department || user?.department || 'N/A'}</small>
                </div>
              </div>
              <div style={styles.ruleItem}>
                <span style={styles.ruleIcon}>🔒</span>
                <div>
                  <strong>Clearance Level</strong>
                  <p>Need sufficient clearance for documents</p>
                  <small>Your Level: {attributes?.clearance_level || user?.clearance_level || 1}</small>
                </div>
              </div>
              <div style={styles.ruleItem}>
                <span style={styles.ruleIcon}>⏰</span>
                <div>
                  <strong>Time-Based Access</strong>
                  <p>Access only during working hours (9 AM - 6 PM)</p>
                  <small>Status: {isWorkingHours ? '✅ Access allowed' : '❌ Outside hours'}</small>
                </div>
              </div>
              <div style={styles.ruleItem}>
                <span style={styles.ruleIcon}>📍</span>
                <div>
                  <strong>Location-Based Access</strong>
                  <p>Some resources only for office employees</p>
                  <small>Your Location: {attributes?.location || user?.location || 'Remote'}</small>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.documents}>
            <h3>📄 Department Documents:</h3>
            {documents.length === 0 ? (
              <p style={styles.noDocs}>No documents in your department</p>
            ) : (
              <div style={styles.documentsGrid}>
                {documents.map((doc, i) => (
                  <div key={i} style={styles.documentCard}>
                    <h4>{doc.title}</h4>
                    <p>{doc.content}</p>
                    <div style={styles.docMeta}>
                      <span>🏢 {doc.department}</span>
                      <span style={{...styles.clearanceTag, background: doc.clearance_required <= (attributes?.clearance_level || user?.clearance_level || 1) ? '#28a745' : '#dc3545'}}>
                        Clearance: {doc.clearance_required}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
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
  badge: { padding: '3px 12px', borderRadius: '12px', background: '#dc3545', color: 'white', fontSize: '12px' },
  roleBadge: { padding: '5px 15px', borderRadius: '20px', color: 'white', fontSize: '12px', fontWeight: 'bold' },
  userEmail: { color: '#666', fontSize: '14px' },
  logoutBtn: { padding: '8px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  content: { padding: '30px', maxWidth: '1200px', margin: '0 auto' },
  card: { background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  attributes: { marginTop: '10px' },
  attributesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', margin: '15px 0' },
  attributeItem: { background: '#f8f9fa', padding: '10px 15px', borderRadius: '8px' },
  attributeValue: { display: 'block', fontWeight: 'bold', fontSize: '16px', marginTop: '5px', color: '#333' },
  clearanceBadge: (level) => ({
    display: 'inline-block',
    padding: '2px 12px',
    borderRadius: '12px',
    color: 'white',
    background: level >= 3 ? '#dc3545' : level >= 2 ? '#ffc107' : '#28a745'
  }),
  permissions: { marginTop: '20px' },
  rulesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '10px' },
  ruleItem: { display: 'flex', gap: '15px', background: '#f8f9fa', padding: '15px', borderRadius: '8px', alignItems: 'flex-start' },
  ruleIcon: { fontSize: '24px' },
  documents: { marginTop: '20px' },
  documentsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '10px' },
  documentCard: { background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee' },
  docMeta: { display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '12px', color: '#666' },
  clearanceTag: { padding: '2px 10px', borderRadius: '12px', color: 'white' },
  noDocs: { color: '#666', fontStyle: 'italic', padding: '20px', textAlign: 'center' }
};

export default ABACDashboard;