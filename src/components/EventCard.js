import React from "react";
import { useNavigate } from "react-router-dom";

export default function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div className="card shadow-lg border-0 rounded-3 hover-card">
      <div className="card-body">
        <h5 className="card-title fw-bold text-primary">{event.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{event.date}</h6>
        <p className="card-text">{event.description}</p>
        <button
          className="btn btn-outline-success"
          onClick={() => navigate(`/register/${event.id}`)}
        >
          Register Now
        </button>
      </div>
    </div>
  );
}

