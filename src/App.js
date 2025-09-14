import logo from './logo.svg';

import './App.css';
import { auth } from "./firebase";


import React from "react";

import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import EventsList from "./pages/EventsList";
import RegisterForm from "./pages/RegisterForm";
import SuccessPage from "./pages/SuccessPage";
import EventDetails from "./pages/EventDetails";
import AddEvent from "./pages/AddEvent";
import AdminPanel from './pages/AdminPanel';
import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      if (currentUser?.email === "youradminemail@gmail.com") {
        setIsAdmin(true);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/register/:eventId" element={<RegisterForm />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/events/:eventId" element={<EventDetails />} />
          <Route path="/add-event" element={<AddEvent />} />
          <Route path="/AdminPanel" element={ <AdminPanel />}/>
        </Routes>
      </main>
    </div>
  );
}
export default App;
