import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsView from './RoomsView.jsx';
import MyBookingsView from './MyBookingsView.jsx';

const NAV_ITEMS = [
  {id: 'book', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('book');
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [bookingPreset, setBookingPreset] = useState({roomId: null, date: null});

  const handleBookRoom = (roomId, date) => {
    setBookingPreset({roomId, date});
    setActiveTab('book');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">Đặt phòng họp</div>
          <nav className="nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${activeTab === item.id ? 'nav-item-active' : ''}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-container">
        {activeTab === 'book' && (
          <BookingForm initialRoomId={bookingPreset.roomId} initialDate={bookingPreset.date} />
        )}
        {activeTab === 'rooms' && (
          <RoomsView
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            onBookRoom={handleBookRoom}
          />
        )}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
