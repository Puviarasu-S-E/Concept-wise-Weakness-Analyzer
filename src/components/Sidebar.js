import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuth, getUser } from '../utils/api';
import { useDarkMode } from '../context/DarkModeContext';

function Sidebar() {
  const navigate = useNavigate();
  const user = getUser();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const handleLogout = () => {
    clearAuth();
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
      <button className="btn dark-mode-btn" onClick={toggleDarkMode}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
      <button className="btn logout-btn" onClick={handleLogout}>🚪 Logout</button>
    </div>
  );
}

export default Sidebar;
