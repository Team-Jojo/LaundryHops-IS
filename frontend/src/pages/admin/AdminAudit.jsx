import { useEffect, useState } from 'react';
import { api, errMsg } from '../../services/api';
import { prettyDateTime } from '../../constants';

export default function AdminAudit() {
  const [logs, setLogs] = useState([]);
  const [table, setTable] = useState('');
  const [recordId, setRecordId] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    setError('');
    api.get('/admin/audit-logs', { params: {
      table: table || undefined,
      record_id: recordId || undefined,
      limit: 100,
    } }).then((res) => setLogs(res.data.logs)).catch((e) => setError(errMsg(e)));
  };

  useEffect(() => { load(); }, []);

  return (
    <>
      <div className="page-header"><div><h1>Audit Log</h1><p>Immutable database activity recorded by triggers.</p></div></div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card filter-bar">
        <div className="form-row">
          <div><label htmlFor="audit-table">Table</label><select id="audit-table" value={table} onChange={(e) => setTable(e.target.value)}>
            <option value="">All tables</option><option value="bookings">Bookings</option><option value="payments">Payments</option><option value="services">Services</option>
          </select></div>
          <div><label htmlFor="audit-record">Record ID</label><input id="audit-record" inputMode="numeric" value={recordId} onChange={(e) => setRecordId(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={load}>Filter</button>
        </div>
      </div>
      <div className="card table-wrap">
        {logs.length ? (
          <table>
            <thead><tr><th>Time</th><th>Table</th><th>Record</th><th>Action</th><th>Actor</th><th>Changes</th></tr></thead>
            <tbody>{logs.map((log) => (
              <tr key={log.id}>
                <td>{prettyDateTime(log.changed_at)}</td><td>{log.table_name}</td><td>{log.record_id}</td>
                <td>{log.action}</td><td>{log.changed_by_name || 'System'}</td>
                <td><details><summary>View JSON</summary><pre>{JSON.stringify({ old: log.old_data, new: log.new_data }, null, 2)}</pre></details></td>
              </tr>
            ))}</tbody>
          </table>
        ) : <div className="empty-state">No audit records found.</div>}
      </div>
    </>
  );
}
