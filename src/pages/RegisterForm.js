import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, collection, addDoc } from "firebase/firestore";
import { db, serverTimestamp } from "../firebase";

export default function RegisterForm() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loadingEvent, setLoadingEvent] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadEvent() {
      try {
        const ref = doc(db, "events", eventId);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setEvent({ id: snap.id, ...snap.data() });
        } else {
          setEvent(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingEvent(false);
      }
    }
    loadEvent();
  }, [eventId]);

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      errs.email = "Email is invalid";
    }
    if (!form.phone.trim()) {
      errs.phone = "Phone is required";
    } else if (!/^[0-9+\-\s]{6,20}$/.test(form.phone)) {
      errs.phone = "Phone seems invalid";
    }
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, "registrations"), {
        eventId: eventId,
        eventTitle: event?.title || null,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        timestamp: serverTimestamp()
      });
      setForm({ name: "", email: "", phone: "" });
      navigate("/success", { state: { eventTitle: event?.title } });
    } catch (err) {
      console.error("Error saving registration:", err);
      alert("There was an error saving your registration. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingEvent) return <p>Loading event...</p>;
  if (!event) return <p>Event not found. Check the events list.</p>;

  return (
    <div className="form-page">
      <h2>Register for: {event.title}</h2>
      <p><strong>Date:</strong> {event.date}</p>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            type="text"
            placeholder="Your full name"
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>

        <label>
          Email
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            type="email"
            placeholder="you@example.com"
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </label>

        <label>
          Phone
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            type="text"
            placeholder="0300-1234567"
          />
          {errors.phone && <small className="error">{errors.phone}</small>}
        </label>

        <div className="form-actions">
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Registration"}
          </button>
        </div>
      </form>
    </div>
  );
}
