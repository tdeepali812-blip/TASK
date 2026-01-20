import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const COLOR_OPTIONS = [
  { name: 'Blue', value: '#007bff' },
  { name: 'Green', value: '#28a745' },
  { name: 'Red', value: '#dc3545' },
  { name: 'Purple', value: '#6f42c1' },
  { name: 'Orange', value: '#fd7e14' },
  { name: 'Teal', value: '#20c997' },
];

const AddEvent = ({ onAdd }) => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [color, setColor] = useState(COLOR_OPTIONS[0].value);

  const handleSubmit = e => {
    e.preventDefault();
    if (!name || !date || !time) return;

    onAdd({ name, date, time, color });
    setName('');
    setDate('');
    setTime('');
    setColor(COLOR_OPTIONS[0].value);

    // Redirect to event list page after adding
    navigate('/');
  };

  return (
    <div className="container-fluid mt-4" style={{ width: '90vw', minWidth: '90vw' }}>
      <div className="card shadow-lg border-0 animate__animated animate__fadeIn">
        <div className="card-body">
          <h2 className="mb-4 text-primary"><i className="bi bi-plus-circle me-2"></i>Add Event</h2>
          <form onSubmit={handleSubmit} className="mb-3">
            <div className="mb-3">
              <label className="form-label">Event Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter event name"
              />
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Event Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Event Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Color Theme</label>
              <div className="mb-2">
                <input
                  type="color"
                  className="form-control form-control-color"
                  value={color}
                  onChange={e => setColor(e.target.value)}
                  title="Pick any color"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-success w-100 mt-2 animate__animated animate__pulse">
              <i className="bi bi-check-circle me-2"></i>Add Event
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEvent;
