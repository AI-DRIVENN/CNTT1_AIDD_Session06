import {useEffect, useRef, useState} from 'react';
import {formatDate} from './date.js';

export default function RoomsView({selectedDate, onDateChange, onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dateInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Lỗi tải dữ liệu');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError('Không tải được danh sách phòng họp');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  const openDatePicker = () => {
    const input = dateInputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="date-filter-wrap">
        <div className="date-pill" onClick={openDatePicker}>
          <span>Ngày: {formatDate(selectedDate)}</span>
          <input
            ref={dateInputRef}
            type="date"
            aria-label="Chọn ngày xem phòng họp"
            className="date-pill-input"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) onDateChange(event.target.value);
            }}
          />
        </div>
      </div>

      {error && <p className="status-message status-message-error">{error}</p>}
      {loading && <p className="muted-text">Đang tải danh sách phòng...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => {
            const bookings = room.bookings || [];
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                {bookings.length === 0 ? (
                  <p className="card-meta">Còn trống cả ngày</p>
                ) : (
                  <div className="card-slots">
                    {bookings.map((booking) => (
                      <p key={booking.id} className="card-meta">
                        {booking.start_time}–{booking.end_time} đã đặt
                      </p>
                    ))}
                  </div>
                )}
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(room.id, selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
