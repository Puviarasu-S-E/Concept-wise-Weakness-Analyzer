import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getCurrentUser, getSubjects, saveSubjects } from '../utils/localStorage';

function Profile() {
  const user = getCurrentUser();
  const [showExport, setShowExport] = useState(false);

  const exportData = () => {
    const subjects = getSubjects();
    const data = {
      user: { name: user.name, email: user.email },
      subjects: subjects,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `learning-progress-${Date.now()}.json`;
    a.click();
    setShowExport(true);
    setTimeout(() => setShowExport(false), 3000);
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure? This will delete all your subjects and topics!')) {
      saveSubjects([]);
      window.location.reload();
    }
  };

  const subjects = getSubjects();
  const allTopics = subjects.flatMap(s => s.topics || []);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1>👤 Profile & Settings</h1>
        
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div className="profile-info">
              <h2>{user?.name}</h2>
              <p>{user?.email}</p>
            </div>
          </div>
          
          <div className="profile-stats">
            <div className="profile-stat">
              <span className="stat-label">Subjects</span>
              <span className="stat-value">{subjects.length}</span>
            </div>
            <div className="profile-stat">
              <span className="stat-label">Topics</span>
              <span className="stat-value">{allTopics.length}</span>
            </div>
            <div className="profile-stat">
              <span className="stat-label">Strong</span>
              <span className="stat-value">{allTopics.filter(t => t.level === 'strong').length}</span>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h2>⚙️ Data Management</h2>
          <div className="settings-card">
            <div className="setting-item">
              <div>
                <h3>Export Data</h3>
                <p>Download your learning progress as JSON</p>
              </div>
              <button className="btn btn-success" onClick={exportData}>
                📥 Export
              </button>
            </div>
            {showExport && <div className="success">Data exported successfully!</div>}
            
            <div className="setting-item">
              <div>
                <h3>Clear All Data</h3>
                <p>Delete all subjects and topics (cannot be undone)</p>
              </div>
              <button className="btn btn-danger" onClick={clearAllData}>
                🗑️ Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
