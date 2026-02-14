import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../utils/localStorage';

function Sidebar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <h2>👋 {user?.name}</h2>
      <nav>
        <Link to="/dashboard">📊 Dashboard</Link>
        <Link to="/subjects">📚 Subjects & Topics</Link>
        <Link to="/analysis">📈 Analysis</Link>
        <Link to="/profile">👤 Profile</Link>
      </nav>
      <button className="btn logout-btn" onClick={handleLogout}>🚪 Logout</button>
    </div>
  );
}

export default Sidebar;
