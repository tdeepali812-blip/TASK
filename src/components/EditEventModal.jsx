import React, { useState, useEffect } from 'react';

const EditEventModal = ({ show, event, onSave, onClose }) => {
  const [name, setName] = useState(event?.name || '');
  const [date, setDate] = useState(event?.date || '');

  useEffect(() => {
    setName(event?.name || '');
    setDate(event?.date || '');
  }, [event]);

  if (!show) return null;

  const handleSubmit = e => {
    e.preventDefault();
    onSave({ ...event, name, date });
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.4)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Event</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Event Name</label>
                <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Event Date</label>
                <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEventModal;