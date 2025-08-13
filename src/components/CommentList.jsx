export default function CommentList({ comments, onDelete }) {
  return (
    <ul className="list-group">
      {comments.map(c => (
        <li key={c.id} className="list-group-item">
          <strong>{c.name}</strong>
          <p>{c.body}</p>
          <button className="btn btn-sm btn-danger" onClick={() => onDelete(c.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
