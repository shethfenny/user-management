import './dashboard.scss';
import { useMemo, useState } from 'react';

const SAMPLE_USERS = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
  { id: 3, name: 'Carla Gomez', email: 'carla@example.com', role: 'Viewer' },
  { id: 4, name: 'David Lee', email: 'david@example.com', role: 'User' },
  { id: 5, name: 'Emma Brown', email: 'emma@example.com', role: 'Admin' }
];

function Dashboard() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState(SAMPLE_USERS);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(u =>
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q)
    );
  }, [users, query]);

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <input
          className="search"
          placeholder="Search users by name, email or role..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="no-results">No matching users</div>}
      </div>
    </div>
  );
}

export default Dashboard;
