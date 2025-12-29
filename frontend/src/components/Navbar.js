import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiSun, FiMoon } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ isAdmin = false }) => {
  const { user, logout, theme, toggleTheme } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={isAdmin ? "/admin" : "/home"} className="navbar-logo">
          {isAdmin ? 'Civic Reporter Admin' : 'Civic Reporter'}
        </Link>
        <div className="navbar-menu">
          {!isAdmin && user && (
            <>
              <Link to="/home" className="navbar-link">Home</Link>
              <Link to="/my-reports" className="navbar-link">My Reports</Link>
              <Link to="/analytics" className="navbar-link">Analytics</Link>
            </>
          )}
          {isAdmin && (
            <Link to="/admin" className="navbar-link">Dashboard</Link>
          )}
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
          <button onClick={handleLogout} className="navbar-link logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

