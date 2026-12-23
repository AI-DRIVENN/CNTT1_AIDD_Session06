import {useCallback, useEffect, useState} from 'react';
import {formatDate} from './date.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [confirmingBooking, setConfirmingBooking] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/bookings?owner=Nam');
      if (!response.ok) throw new Error('Lỗi tải dữ liệu');
      const data = await response.json();
      setBookings(data);
    } catch {
      setError('Không tải được lịch đã đặt');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleConfirmCancel = async () => {
    if (!confirmingBooking) return;
    setSubmitting(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/bookings/${confirmingBooking.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch');
      } else {
        setMessage(
          `Đã hủy lịch "${confirmingBooking.title}" ngày ${formatDate(confirmingBooking.date)}`,
        );
        setConfirmingBooking(null);
        await loadBookings();
      }
    } catch {
      setError('Không thể hủy lịch');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {message && <p className="status-message status-message-success">{message}</p>}
      {error && <p className="status-message status-message-error">{error}</p>}
      {loading && <p className="muted-text">Đang tải lịch của bạn...</p>}

      {!loading && bookings.length === 0 && !error && (
        <p className="muted-text">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.room_name}</p>
                <p className="card-meta">
                  {formatDate(booking.date)} · {booking.start_time}–{booking.end_time}
                </p>
                <div>
                  <span className={`badge ${isCancelled ? 'badge-cancelled' : 'badge-active'}`}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => setConfirmingBooking(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmingBooking && (
        <div className="dialog-backdrop" role="presentation">
          <div
            className="dialog-card"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
          >
            <h2 id="cancel-dialog-title" className="card-title">
              Xác nhận hủy lịch
            </h2>
            <p className="card-meta">
              Bạn có chắc chắn muốn hủy lịch <strong>{confirmingBooking.title}</strong> tại{' '}
              {confirmingBooking.room_name} ngày {formatDate(confirmingBooking.date)} (
              {confirmingBooking.start_time}–{confirmingBooking.end_time}) không?
            </p>
            <div className="dialog-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={submitting}
                onClick={() => setConfirmingBooking(null)}
              >
                Giữ lại
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={submitting}
                onClick={handleConfirmCancel}
              >
                {submitting ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
