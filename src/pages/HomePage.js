// import React from "react";
// import { useNavigate } from "react-router-dom";

// export default function HomePage() {
//   const navigate = useNavigate();
//   return (
//     <div className="home">
//       <h2>Welcome to the Event Registration System</h2>
//       <p>View upcoming events and register quickly.</p>
//       <button className="btn btn-primary" onClick={() => navigate("/events")}>
//         View Events
//       </button>
//     </div>
//   );
// }
import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="text-center py-5">
      <h2 className="fw-bold text-dark">Welcome to the Event Registration System</h2>
      <p className="lead text-dark">Find exciting events and book your spot today.</p>
      <button
        className="btn btn-lg btn-success shadow"
        onClick={() => navigate("/events")}
      >
        🚀 View Events
      </button>
    </div>
  );
}
