import React, { useState } from 'react';
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
const Calendar = ({ events, onAddEvent }) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [newEvent, setNewEvent] = useState({ name: '', description: '', time: '', color: '#007bff' });
  const [editingIndex, setEditingIndex] = useState(null);
  const getMonthName = (month, year) => new Date(year, month).toLocaleString('default', { month: 'long' });
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(y => y - 1);
    } else {
      setCurrentMonth(m => m - 1);
    }
  };
  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(y => y + 1);
    } else {
      setCurrentMonth(m => m + 1);
    }
  };
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const eventsForDay = (date) => events.filter(e => e.date === date);
  const handleDayClick = (date) => {
    setSelectedDate(date);
    setShowModal(true);
  };
  const handleAdd = () => {
    if (newEvent.name && selectedDate) {
      if (editingIndex !== null) {
        const dayEvents = eventsForDay(selectedDate);
        const eventToEdit = dayEvents[editingIndex];
        if (eventToEdit) {
          onAddEvent({ ...eventToEdit, ...newEvent, date: selectedDate });
        }
      } else {
        onAddEvent({ ...newEvent, date: selectedDate, color: newEvent.color });
      }
      setShowModal(false);
      setNewEvent({ name: '', description: '', time: '', color: '#007bff' });
      setEditingIndex(null);
    }
  };
  const handleEdit = (ev, idx) => {
    setNewEvent({ name: ev.name, description: ev.description, time: ev.time, color: ev.color });
    setEditingIndex(idx);
    setShowModal(true);
  };
  const handleDelete = (ev) => {
    if (window.confirm('Delete this event?')) {
      onAddEvent({ ...ev, delete: true });
      setShowModal(false);
      setNewEvent({ name: '', description: '', time: '', color: '#007bff' });
      setEditingIndex(null);
    }
  };
  const resetForm = () => {
    setNewEvent({ name: '', description: '', time: '', color: '#007bff' });
    setEditingIndex(null);
  };
  return (
    <div className="calendar-container p-4 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold" style={{ background: 'linear-gradient(90deg, #007bff 0%, #fd7e14 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Event Calendar</h3>
        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-outline-primary" onClick={handlePrevMonth}>&lt;</button>
          <span className="fw-bold" style={{ minWidth: '120px' }}>{getMonthName(currentMonth, currentYear)} {currentYear}</span>
          <button className="btn btn-outline-primary" onClick={handleNextMonth}>&gt;</button>
        </div>
      </div>

      <div className="calendar-grid bg-white rounded shadow p-3 mb-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
        {/* Weekday headers */}
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
          <div key={day} className="fw-bold text-center" style={{ background: '#e9ecef', borderRadius: '4px', padding: '4px 0' }}>{day}</div>
        ))}
        {/* Empty slots before first day */}
        {[...Array(firstDay).keys()].map(i => <div key={`empty-${i}`}></div>)}
        {/* Days of month */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
          const dayEvents = eventsForDay(dateStr);
          return (
            <div key={i} className="calendar-day border rounded p-2" style={{ cursor: 'pointer', minHeight: '80px', background: '#f8f9fa' }} onClick={() => handleDayClick(dateStr)}>
              <div className="fw-bold text-center">{i + 1}</div>
              {dayEvents.map((ev, idx) => (
                <div key={ev.name} className="mt-1 p-1 rounded position-relative" style={{ background: ev.color, color: '#fff', fontSize: '0.9rem' }}>
                  <div>{ev.name}</div>
                  <div style={{ fontSize: '0.8rem' }}>{ev.description}</div>
                  <div style={{ fontSize: '0.8rem' }}>{ev.time}</div>
                  <div className="position-absolute top-0 end-0 d-flex gap-1">
                    <button className="btn btn-sm btn-light" style={{ color: ev.color }} onClick={e => { e.stopPropagation(); handleEdit(ev, idx); }}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={e => { e.stopPropagation(); handleDelete(ev); }}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {/* Modal for adding/editing event */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Event on {selectedDate}</h5>
                <button type="button" className="btn-close" onClick={() => { setShowModal(false); resetForm(); }}></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Event Name"
                  value={newEvent.name}
                  onChange={e => setNewEvent({ ...newEvent, name: e.target.value })}
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Description"
                  value={newEvent.description}
                  onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
                />
                <input
                  type="time"
                  className="form-control mb-2"
                  value={newEvent.time}
                  onChange={e => setNewEvent({ ...newEvent, time: e.target.value })}
                />
                <label className="form-label">Color Theme</label>
                <input
                  type="color"
                  className="form-control form-control-color mb-2"
                  value={newEvent.color}
                  onChange={e => setNewEvent({ ...newEvent, color: e.target.value })}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleAdd}>
                  {editingIndex !== null ? 'Save Changes' : 'Add Event'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Calendar;