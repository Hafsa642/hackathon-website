import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SuccessPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const title = state?.eventTitle || "the event";

  return (
    <div className="success">
      <h2>Thank you for registering!</h2>
      <p>Your registration for <strong>{title}</strong> was received.</p>
      <button className="btn" onClick={() => navigate("/")}>Return Home</button>
      <button className="btn btn-secondary" onClick={() => navigate("/events")}>View Events</button>
    </div>
  );
}
