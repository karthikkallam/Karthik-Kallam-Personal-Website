import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import { TypeAnimation } from 'react-type-animation';

function Navbar({ theme }) {
  return (
    <nav className="navbar">
      {theme === 'chess-theme' ? (
        <Link className="chess-brand" to="/">
          <span className="chess-brand-piece" aria-hidden="true">♞</span>
          Karthik Kallam
        </Link>
      ) : (
        <h1 className="navbar-logo">
          <TypeAnimation
            sequence={[
              "Karthik Kallam", 3000,
              "Software Engineer", 3000,
              "Game Developer & Chess Enthusiast", 3000
            ]}
            wrapper="p"
            cursor={true}
            repeat={Infinity}
          />
        </h1>
      )}
      <ul className="nav-links">
        <li><NavLink end to="/">Home</NavLink></li>
        <li><NavLink to="/projects">Projects</NavLink></li>
        <li><NavLink to="/currently-making">Currently Making</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;
