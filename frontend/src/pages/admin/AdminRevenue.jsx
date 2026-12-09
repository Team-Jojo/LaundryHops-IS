import { useEffect, useState } from 'react';
import { api, errMsg } from '../../services/api';
import { formatMoney, prettyDate } from '../../constants';

const today = () => new Date().toISOString().slice(0, 10);

export default function AdminRevenue() {
  const [start, setStart] = useState(today());
  const [end, setEnd] = useState(today());
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const load = (from = start, to = end) => {
    setError('');
    api
      .get('/admin/revenue', { params: { start: from, end: to } })
      .then((res) => setReport(res.data))
      .catch((e) => setError(errMsg(e)));
  };

  useEffect(() => { load(today(), today()); }, []);

  return (
    <>
      <div className="page-header">
        <div><h1>Revenue Report</h1><p>Paid cash payments for a selected date range.</p></div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      <div className="card filter-bar">
        <div className="form-row">
          <div><label htmlFor="revenue-start">Start date</label><input id="revenue-start" type="date" value={start} onChange={(e) => setStart(e.target.value)} /></div>
          <div><label htmlFor="revenue-end">End date</label><input id="revenue-end" type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={() => load(start, end)}>Generate report</button>
        </div>
      </div>

      {!report ? <p className="muted">Loading revenue…</p> : (
        <>
          <div className="card stat-card">
            <span className="material-symbols-rounded stat-icon stat-text-green">payments</span>
            <div><div className="stat-value stat-text-green">{formatMoney(report.total)}</div><div className="stat-label">Paid revenue</div></div>
          </div>
          <div className="card table-wrap">
            {report.daily.length ? (
              <table>
                <thead><tr><th>Date</th><th>Method</th><th>Payments</th><th>Total</th></tr></thead>
                <tbody>{report.daily.map((row) => (
                  <tr key={`${row.date}-${row.method}`}>
                    <td>{prettyDate(row.date)}</td><td>{row.method}</td>
                    <td>{row.payment_count}</td><td className="price">{formatMoney(row.total_amount)}</td>
                  </tr>
                ))}</tbody>
              </table>
            ) : <div className="empty-state">No paid payments for this date range.</div>}
          </div>
        </>
      )}
    </>
  );
}
