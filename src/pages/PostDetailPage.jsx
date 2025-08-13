import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPost, getPostComments, deleteComment } from '../api/jsonPlaceholder';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';

export default function PostDetailPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    getPost(postId).then(res => setPost(res.data));
    getPostComments(postId).then(res => setComments(res.data));
  }, [postId]);

  const handleDeleteComment = async (commentId) => {
    await deleteComment(commentId);
    setComments(comments.filter(c => c.id !== commentId));
  };

  const handleSaveComment = (newComment) => {
    setComments([newComment, ...comments]);
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <hr />
      <h4>Comments</h4>
      <CommentForm postId={parseInt(postId)} onSave={handleSaveComment} />
      <CommentList comments={comments} onDelete={handleDeleteComment} />
    </div>
  );
}
