import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EventDetails = ({ events }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === Number(id));

  if (!event) return <div className="container mt-4">Event not found.</div>;

  return (
    <div className="container-fluid mt-4" style={{ width: '99vw', minWidth: '99vw' }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="mb-4 text-primary"><i className="bi bi-info-circle me-2"></i>Event Details</h2>
          <h4 className="mb-3"><i className="bi bi-calendar-event me-2"></i>{event.name}</h4>
          <p className="mb-2"><strong><i className="bi bi-clock me-2"></i>Date:</strong> {event.date}</p>
          <button className="btn btn-outline-secondary mt-3" onClick={() => navigate(-1)}>
            <i className="bi bi-arrow-left me-2"></i>Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;