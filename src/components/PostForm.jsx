import { useState } from 'react';
import { createPost, updatePost } from '../api/jsonPlaceholder';

export default function PostForm({ existingPost, onSave }) {
  const [title, setTitle] = useState(existingPost?.title || '');
  const [body, setBody] = useState(existingPost?.body || '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (existingPost) {
      const res = await updatePost(existingPost.id, { title, body });
      onSave(res.data);
    } else {
      const res = await createPost({ title, body, userId: 1 });
      onSave(res.data);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input className="form-control mb-2" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <textarea className="form-control mb-2" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Body" />
      <button className="btn btn-success" type="submit">Save</button>
    </form>
  );
}
