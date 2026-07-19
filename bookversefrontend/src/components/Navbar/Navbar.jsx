import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/home" className="logo">
        📚 BookVerse
      </Link>

      <div className="nav-links">

        <NavLink to="/home">
          Home
        </NavLink>

        <NavLink to="/my-library">
          MyLibrary
        </NavLink>

        <NavLink to="/profile">
          Profile
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;