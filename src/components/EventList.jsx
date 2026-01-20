import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EditEventModal from './EditEventModal';

const EventList = ({ events, onDelete, onEdit }) => {
  const [search, setSearch] = useState('');
  const [editingEvent, setEditingEvent] = useState(null);

  // Filter events by name or date search
  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(search.toLowerCase()) || event.date.includes(search)
  );

  // Common styles for full-width layout
  const fullWidthStyle = { width: '90vw', minWidth: '90vw' };
  const navStyle = { position: 'relative', left: 0, ...fullWidthStyle };

  return (
    <>
      {/* Main Content */}
      <div className="container-fluid mt-4" style={fullWidthStyle}>
        <div className="card shadow-lg border-0 animate__animated animate__fadeIn">
          <div className="card-body">
            {/* Header with Search */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="mb-0 text-primary"><i className="bi bi-list-ul me-2"></i>Event List</h2>
              <input
                type="text"
                className="form-control w-50"
                placeholder="Search by name or date..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            {/* Events Grid */}
            <div className="row">
              {filteredEvents.length === 0 && (
                <div className="col-12">
                  <div className="alert alert-info">No events found.</div>
                </div>
              )}
              {filteredEvents.map(event => {
                const eventColor = event.color || '#007bff';
                const cardLeftStyle = { borderLeft: `8px solid ${eventColor}` };
                const linkStyle = { color: eventColor };
                const badgeStyle = { background: eventColor };

                return (
                  <div key={event.id} className="col-md-6 mb-3">
                    <div className="card shadow-lg border-0 animate__animated animate__fadeIn" style={cardLeftStyle}>
                      <div className="card-body d-flex justify-content-between align-items-center">
                        <div>
                          <h5 className="card-title mb-1">
                            <Link to={`/event/${event.id}`} className="text-decoration-none" style={linkStyle}>
                              <i className="bi bi-calendar-event me-2"></i>{event.name}
                            </Link>
                          </h5>
                          <p className="card-text mb-1">
                            <i className="bi bi-clock me-2"></i>{event.date}
                            {event.time && <span className="ms-2"><i className="bi bi-alarm"></i> {event.time}</span>}
                          </p>
                          <span className="badge rounded-pill" style={badgeStyle}>
                            {event.color ? 'Custom Theme' : 'Default'}
                          </span>
                        </div>
                        <div className="d-flex gap-2">
                          <button className="btn btn-outline-primary btn-sm" onClick={() => setEditingEvent(event)}>
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(event.id)}>
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Edit Modal */}
            <EditEventModal
              show={!!editingEvent}
              event={editingEvent}
              onSave={edited => { onEdit(edited); setEditingEvent(null); }}
              onClose={() => setEditingEvent(null)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default EventList;
