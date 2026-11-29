import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

// Example spaces – in a real app these would come from the API
const SPACES = [
  { id: 1, name: 'Quiet Study Room A' },
  { id: 2, name: 'Group Discussion Room B' },
  { id: 3, name: 'Computer Lab' },
  { id: 4, name: 'Meeting Room C' },
  { id: 5, name: 'Outdoor Reading Patio' },
];

function SpaceBookingPage() {
  const { user } = useAuth();

  // Controlled form state
  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!spaceId || !date || !startTime || !endTime) {
      setError('Please fill in all required fields.');
      return;
    }

    if (startTime >= endTime) {
      setError('End time must be after start time.');
      return;
    }

    setSubmitting(true);

    try {
      // In a full implementation you would POST to something like /bookings
      // For this assignment we demonstrate the controlled form + protected page
      const payload = {
        spaceId: Number(spaceId),
        date,
        startTime,
        endTime,
        notes: notes || undefined,
        userId: user?.userId || user?.id,
      };

      // Simulate API call
      console.log('Booking payload (ready to send to API):', payload);

      // Example of how you would call the real endpoint:
      // await api.createBooking(payload);

      setSuccess(
        `Booking requested for ${SPACES.find((s) => s.id === Number(spaceId))?.name} on ${date} (${startTime} – ${endTime}).`,
      );

      // Reset form
      setSpaceId('');
      setDate('');
      setStartTime('');
      setEndTime('');
      setNotes('');
    } catch (err) {
      setError(err.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="booking-page">
      <h1>Book a Space</h1>
      <p className="booking-sub">
        Reserve a study room or meeting space at the library
      </p>

      <form onSubmit={handleSubmit} className="booking-form">
        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <label>
          Space <span className="required">*</span>
          <select
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
            required
          >
            <option value="">Select a space</option>
            {SPACES.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date <span className="required">*</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </label>

        <div className="time-row">
          <label>
            Start time <span className="required">*</span>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </label>

          <label>
            End time <span className="required">*</span>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
            />
          </label>
        </div>

        <label>
          Notes (optional)
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Any special requirements?"
          />
        </label>

        <button type="submit" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Request Booking'}
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
