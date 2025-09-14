import React, { useState, useEffect } from "react";
// Import db if you want Firestore later
import { db } from "../firebase";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";

export default function AdminPanel() {
  const [events, setEvents] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalRegistrations, setTotalRegistrations] = useState(0);

  // Dummy data fallback
  const dummyEvents = [
    { id: "1", name: "Hackathon 2025" },
    { id: "2", name: "Tech Talk" },
    { id: "3", name: "Workshop on AI" },
  ];
  const dummyUsers = 15;
  const dummyRegistrations = 42;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch events
        const snapshot = await getDocs(collection(db, "events"));
        if (!snapshot.empty) {
          setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } else {
          setEvents(dummyEvents);
        }

        // Fetch users
        const usersSnapshot = await getDocs(collection(db, "users"));
        if (!usersSnapshot.empty) setTotalUsers(usersSnapshot.size);
        else setTotalUsers(dummyUsers);

        // Fetch registrations
        const regSnapshot = await getDocs(collection(db, "registrations"));
        if (!regSnapshot.empty) setTotalRegistrations(regSnapshot.size);
        else setTotalRegistrations(dummyRegistrations);
      } catch (error) {
        console.log("Firestore error:", error);
        setEvents(dummyEvents);
        setTotalUsers(dummyUsers);
        setTotalRegistrations(dummyRegistrations);
      }
    };

    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteDoc(doc(db, "events", id));
      setEvents(events.filter(event => event.id !== id));
      alert("Event deleted successfully.");
    } catch (error) {
      console.log("Delete failed, using dummy remove:", error);
      alert("Failed to delete event. Please try again.");
      setEvents(events.filter(event => event.id !== id));
    }
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">
        <div className="card card-blue">
          <h2>Total Events</h2>
          <p>{events.length}</p>
        </div>
        <div className="card card-green">
          <h2>Total Users</h2>
          <p>{totalUsers}</p>
        </div>
        <div className="card card-yellow">
          <h2>Total Registrations</h2>
          <p>{totalRegistrations}</p>
        </div>
      </div>

      {/* Events List */}
      <h2 className="text-2xl font-bold mb-2">Manage Events</h2>
      <ul className="events-list">
        {events.map(event => (
          <li key={event.id}>
            {event.name}
            <button className="manage-btn" onClick={() => handleDelete(event.id)} aria-label="Delete event">🗑️ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
