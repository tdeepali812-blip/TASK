import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import EventList from './components/EventList';
import AddEvent from './components/AddEvent';
import EventDetails from './components/EventDetails';
import Calendar from './components/Calendar';

function App() {
  const [events, setEvents] = useState([]);

  // Add new event with unique ID
  const handleAddEvent = (event) => {
    setEvents([...events, { ...event, id: Date.now() }]);
  };

  // Delete event by ID
  const handleDeleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  // Update event by ID
  const handleEditEvent = (editedEvent) => {
    setEvents(events.map(ev => ev.id === editedEvent.id ? editedEvent : ev));
  };

  // Common full-width layout style
  const fullWidthStyle = { position: 'relative', left: 0, width: '99vw', minWidth: '99vw' };

  // Header gradient styles
  const headerGradient = {
    background: 'linear-gradient(90deg, #007bff 0%, #00c6ff 100%)',
    color: '#fff'
  };
  const titleGradient = {
    background: 'linear-gradient(90deg, #007bff 0%, #fd7e14 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent'
  };
  const subtitleGradient = {
    background: 'linear-gradient(90deg, #00c6ff 0%, #28a745 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent'
  };

  const [count,setCount]=useState(0);
  const [countNew,setCountNew]=useState(count);


  // arr =[{name:"1"},{name:"1"}]
  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow-sm w-100" style={fullWidthStyle}>
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">Event Manager</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Event List</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/add">Add Event</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/calendar">Calendar</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-gradient p-5 text-center rounded mb-4" style={headerGradient}>
        <h1 className="display-4 fw-bold mb-2" style={titleGradient}>Welcome to Event Manager</h1>
        <p className="lead" style={subtitleGradient}>Create, view, and manage your events with a beautiful and simple interface.</p>
      </header>

      {/* Main Content with Routes */}
      <main className="container mb-5">
        <Routes>
          <Route path="/" element={<EventList events={events} onDelete={handleDeleteEvent} onEdit={handleEditEvent} />} />
          <Route path="/add" element={<AddEvent onAdd={handleAddEvent} />} />
          <Route path="/calendar" element={<Calendar events={events} onAddEvent={handleAddEvent} />} />
          <Route path="/event/:id" element={<EventDetails events={events} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3 shadow-sm w-100" style={fullWidthStyle}>
        <div>© {new Date().getFullYear()} Event Manager. All rights reserved.</div>
      </footer>

{countNew} <br />
      
    </>
  );
}

export default App;
