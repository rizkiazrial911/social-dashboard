import { useEffect, useState } from 'react';
import { getUsers } from '../api/jsonPlaceholder';
import { Link } from 'react-router-dom';

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(res => setUsers(res.data));
  }, []);

  return (
    <ul className="list-group">
      {users.map(user => (
        <li key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
          {user.name}
          <div>
            <Link to={`/users/${user.id}/posts`} className="btn btn-sm btn-primary me-2">Posts</Link>
            <Link to={`/users/${user.id}/albums`} className="btn btn-sm btn-secondary">Albums</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
