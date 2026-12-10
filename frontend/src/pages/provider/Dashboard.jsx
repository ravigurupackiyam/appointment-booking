import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client, { getErrors } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
// import { formatDate, formatTime, todayIn } from '../../utils/format';

function Dashboard() {
  const { user } = useAuth();
  const provider = user.provider;
  const tz = provider?.timezone;

  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const steps = [
    { done: true, label: 'Business profile created', to: '/provider/profile' },
    { done: Boolean(provider?.is_active), label: 'Accepting new bookings', to: '/provider/profile' },
    { done: Boolean(data?.hasService), label: 'Add at least one active service', to: '/provider/services' },
    { done: Boolean(data?.hasHours), label: 'Set your weekly hours', to: '/provider/availability' },
  ];
  const live = steps.every((s) => s.done); //return true only every done is true 

  return (
    <div>
      <h1>Welcome, {provider?.business_name}</h1>

      {live ? (
        <p className="success-text">
          You're live. <Link to={`/providers/${provider.id}`}>View your public page</Link>
        </p>
      ) : (
        <div className="card">
          <h3>Get ready for customers</h3>
          <p className="muted small">Customers can find you once every step is done.</p>
          <ul className="checklist">
            {steps.map((s) => (
              <li key={s.label}>
                <span className={`check ${s.done ? 'done' : ''}`}>{s.done ? '✓' : ''}</span>
                {s.done ? s.label : <Link to={s.to}>{s.label}</Link>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <h2>Still to come today</h2>
      {data?.today.length === 0 ? (
        <p className="muted">No more appointments today.</p>
      ) : (
        <div className="list">
          {data?.today.map((a) => (
            <div key={a.id} className="card appointment-head">
              <div>
                <strong>{formatTime(a.starts_at, tz)} – {formatTime(a.ends_at, tz)}</strong>
                <div className="muted">{a.service?.name} · {a.customer?.name}</div>
              </div>
              <span className="muted small">{formatDate(a.starts_at, tz)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard