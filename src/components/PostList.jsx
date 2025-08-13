import { Link } from 'react-router-dom';

export default function PostList({ posts, onDelete }) {
  return (
    <ul className="list-group">
      {posts.map(post => (
        <li key={post.id} className="list-group-item">
          <h5>{post.title}</h5>
          <p>{post.body}</p>
          <Link to={`/posts/${post.id}`} className="btn btn-sm btn-outline-primary me-2">Detail</Link>
          <button className="btn btn-sm btn-warning me-2" onClick={() => onDelete(post.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
