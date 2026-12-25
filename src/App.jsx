import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import EventDetails from "./pages/EventDetails";
import CreateEvent from "./pages/CreateEvent";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("createdEvents");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("createdEvents", JSON.stringify(events));
  }, [events]);

  function addEvent(newEvent) {
    setEvents((previousEvents) => [newEvent, ...previousEvents]);
  }

  return (
    <>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home createdEvents={events} />} />

          <Route
            path="/events/:id"
            element={<EventDetails createdEvents={events} />}
          />

          <Route path="/create" element={<CreateEvent addEvent={addEvent} />} />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
