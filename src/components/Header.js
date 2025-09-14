
import React from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function Header() {
  const handleLogout = () => {
    signOut(auth).then(() => {
      alert("Logged out!");
    });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm" >
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🎟 Event Registration System</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav" >
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/events">Events</Link>
        </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add-event">➕ Add Event</Link>
            </li>
          
          </ul>
        </div>
      </div>
    </nav>
  );
}
