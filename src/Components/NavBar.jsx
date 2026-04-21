import React from 'react';
import { NavLink } from "react-router-dom";
import '../assets/Nav.css';

const links = [
  { path: '/', text: 'BOOKS' },
  { path: '/categories', text: 'CATEGORIES' },
];

const NavBar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">BOOKSTORE CMS</h1>

      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.text}>
            <NavLink 
              to={link.path}
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              {link.text}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;