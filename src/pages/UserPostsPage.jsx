import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserPosts, deletePost } from '../api/jsonPlaceholder';
import PostList from '../components/PostList';
import PostForm from '../components/PostForm';

export default function UserPostsPage() {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);

  const fetchPosts = () => {
    getUserPosts(userId).then(res => setPosts(res.data));
  };

  useEffect(() => {
    fetchPosts();
  }, [userId]);

  const handleDelete = async (postId) => {
    await deletePost(postId);
    setPosts(posts.filter(p => p.id !== postId));
  };

  const handleSave = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="container mt-4">
      <h2>User {userId} Posts</h2>
      <PostForm userId={parseInt(userId)} onSave={handleSave} />
      <hr />
      <PostList posts={posts} onDelete={handleDelete} />
    </div>
  );
}
