import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) fetchRegistrations(u.email);
    });
    return () => unsubscribe();
  }, []);

  async function fetchRegistrations(email) {
    const q = query(collection(db, "registrations"), where("email", "==", email));
    const snap = await getDocs(q);
    setRegistrations(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  }

  if (!user) return <p className="text-center mt-5">Please login to view your profile.</p>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">👤 Profile</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <button className="btn btn-danger mb-4" onClick={() => signOut(auth)}>Logout</button>

      <h4>Your Registrations</h4>
      {registrations.length === 0 ? (
        <p>You have not registered for any events yet.</p>
      ) : (
        <ul className="list-group">
          {registrations.map(r => (
            <li key={r.id} className="list-group-item">
              {r.eventTitle} – {r.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
