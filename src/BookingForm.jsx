import {useEffect, useState} from 'react';
import {formatDate} from './date.js';

const DEFAULT_DATE = '2026-12-16';

export default function BookingForm({initialRoomId, initialDate}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: initialRoomId ? String(initialRoomId) : '1',
    owner: 'Nam',
    title: '',
    date: initialDate || DEFAULT_DATE,
    startTime: '09:00',
    endTime: '10:00',
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => {
        setIsError(true);
        setMessage('Không tải được danh sách phòng họp');
      });
  }, []);

  useEffect(() => {
    if (!initialRoomId && !initialDate) return;
    setForm((current) => ({
      ...current,
      roomId: initialRoomId ? String(initialRoomId) : current.roomId,
      date: initialDate || current.date,
    }));
    setMessage('');
    setIsError(false);
  }, [initialRoomId, initialDate]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    if (response.ok) {
      const selectedRoom = rooms.find((room) => String(room.id) === String(form.roomId));
      const roomLabel = selectedRoom ? selectedRoom.name : 'phòng đã chọn';
      setIsError(false);
      setMessage(
        `Đã đặt ${roomLabel} ngày ${formatDate(form.date)} (${form.startTime}–${form.endTime})`,
      );
      setForm((current) => ({...current, title: ''}));
    } else {
      setIsError(true);
      setMessage(result.error || 'Không thể đặt phòng');
    }
  };

  return (
    <section>
      <h1 className="page-title">Đặt phòng</h1>
      <form className="booking-card" onSubmit={submit}>
        <label className="form-field">
          <span>Phòng</span>
          <select {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>Nội dung</span>
          <input {...field('title')} placeholder="Ví dụ: Họp nhóm tuần" />
        </label>
        <label className="form-field">
          <span>
            Ngày ({formatDate(form.date)})
          </span>
          <input type="date" {...field('date')} />
        </label>
        <div className="form-row">
          <label className="form-field">
            <span>Từ</span>
            <input type="time" {...field('startTime')} />
          </label>
          <label className="form-field">
            <span>Đến</span>
            <input type="time" {...field('endTime')} />
          </label>
        </div>
        <button type="submit" className="btn-primary">
          Đặt phòng
        </button>
        {message && (
          <p className={`status-message ${isError ? 'status-message-error' : 'status-message-success'}`}>
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
