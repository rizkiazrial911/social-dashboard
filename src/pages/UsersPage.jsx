import { useEffect, useState } from 'react';
import { getUsers } from '../api/jsonPlaceholder';
import { Link } from 'react-router-dom';

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(res => setUsers(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Users</h2>
      <ul className="list-group">
        {users.map(user => (
          <li key={user.id} className="list-group-item">
            {user.name}  
            <Link className="btn btn-sm btn-primary ms-2" to={`/users/${user.id}/posts`}>Posts</Link>
            <Link className="btn btn-sm btn-secondary ms-2" to={`/users/${user.id}/albums`}>Albums</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
