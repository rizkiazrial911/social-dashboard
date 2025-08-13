import { useState } from 'react';
import { createComment, updateComment } from '../api/jsonPlaceholder';

export default function CommentForm({ existingComment, postId, onSave }) {
  const [name, setName] = useState(existingComment?.name || '');
  const [body, setBody] = useState(existingComment?.body || '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, body, postId };
    let res;
    if (existingComment) {
      res = await updateComment(existingComment.id, payload);
    } else {
      res = await createComment(payload);
    }
    onSave(res.data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input className="form-control mb-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <textarea className="form-control mb-2" placeholder="Comment" value={body} onChange={(e) => setBody(e.target.value)} />
      <button className="btn btn-success" type="submit">Save</button>
    </form>
  );
}
