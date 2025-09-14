import React, { useState } from "react";
import { db, serverTimestamp } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function AddEvent() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: ""
  });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "events"), {
        ...form,
        createdAt: serverTimestamp(),
      });
      alert("🎉 Event added successfully!");
      setForm({ title: "", description: "", date: "", location: "" });
    } catch (error) {
      alert("⚠️ Error: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4">➕ Add New Event</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Date</label>
          <input
            type="date"
            className="form-control"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-success w-100" disabled={loading}>
          {loading ? "Adding..." : "Add Event"}
        </button>
      </form>
    </div>
  );
}
