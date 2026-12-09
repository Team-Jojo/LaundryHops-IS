import { useEffect, useState } from 'react';
import { api, errMsg } from '../../services/api';
import { formatMoney, prettyDate } from '../../constants';

export default function AdminCustomers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/users').then((res) => setUsers(res.data.users)).catch((e) => setError(errMsg(e)));
  }, []);

  return (
    <>
      <div className="page-header"><div><h1>Customers</h1><p>Customer booking counts and lifetime paid value.</p></div></div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card table-wrap">
        {users.length ? (
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Total bookings</th><th>Active</th><th>Lifetime value</th><th>Last booking</th></tr></thead>
            <tbody>{users.map((u) => (
              <tr key={u.id}>
                <td>{u.full_name}</td><td>{u.email}</td><td>{u.phone || '-'}</td>
                <td>{u.total_bookings}</td><td>{u.active_bookings}</td>
                <td className="price">{formatMoney(u.lifetime_value)}</td>
                <td>{u.last_booking_date ? prettyDate(u.last_booking_date) : '-'}</td>
              </tr>
            ))}</tbody>
          </table>
        ) : <div className="empty-state">No customers found.</div>}
      </div>
    </>
  );
}
