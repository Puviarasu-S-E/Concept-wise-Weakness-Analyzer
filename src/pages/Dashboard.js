import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getSubjectsAPI } from '../utils/api';

function Dashboard() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    getSubjectsAPI().then(data => setSubjects(Array.isArray(data) ? data : []));
  }, []);

  const allTopics = subjects.flatMap(s => s.topics || []);
  const weakTopics = allTopics.filter(t => t.level === 'weak').length;
  const averageTopics = allTopics.filter(t => t.level === 'average').length;
  const strongTopics = allTopics.filter(t => t.level === 'strong').length;
  const completionRate = allTopics.length > 0
    ? ((strongTopics / allTopics.length) * 100).toFixed(1)
    : 0;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1>🏠 Dashboard</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Subjects</h3>
            <div className="number">{subjects.length}</div>
          </div>
          <div className="stat-card">
            <h3>Total Topics</h3>
            <div className="number">{allTopics.length}</div>
          </div>
          <div className="stat-card">
            <h3>Weak Topics</h3>
            <div className="number" style={{ color: '#f44336' }}>{weakTopics}</div>
          </div>
          <div className="stat-card">
            <h3>Average Topics</h3>
            <div className="number" style={{ color: '#ff9800' }}>{averageTopics}</div>
          </div>
          <div className="stat-card">
            <h3>Strong Topics</h3>
            <div className="number" style={{ color: '#4caf50' }}>{strongTopics}</div>
          </div>
          <div className="stat-card">
            <h3>Completion Rate</h3>
            <div className="number" style={{ color: '#667eea' }}>{completionRate}%</div>
          </div>
        </div>

        <div className="quick-insights">
          <h2>💡 Quick Insights</h2>
          <div className="insight-card">
            {weakTopics > 0 ? (
              <p>⚠️ You have <strong>{weakTopics}</strong> weak topics that need attention.</p>
            ) : (
              <p>✅ Great! No weak topics found.</p>
            )}
            {strongTopics > allTopics.length / 2 && allTopics.length > 0 && (
              <p>🎉 Excellent! More than half of your topics are strong.</p>
            )}
            {allTopics.length === 0 && (
              <p>🚀 Get started by adding your first subject and topics!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
