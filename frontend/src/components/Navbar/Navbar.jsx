import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Assuming you have a CSS file for styling

const Navbar = ({ setShowLogin }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">FoodApp</Link>
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
        <li>
          <button onClick={() => setShowLogin(true)}>Login</button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;