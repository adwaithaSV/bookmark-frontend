import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/bookmarks" className="navbar-brand">Bookmark Manager</Link>
      {token && <button onClick={logout} className="logout-button">Logout</button>}
    </nav>
  );
}

export default Navbar;