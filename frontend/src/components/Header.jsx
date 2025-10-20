import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const Header = () => {
  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">Acme Forms Co.</Link>
      </div>
      <nav className="nav-links">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
};

export default Header;

