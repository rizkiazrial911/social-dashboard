import { Routes, Route } from 'react-router-dom';
import UsersPage from '../pages/UsersPage';
import UserPostsPage from '../pages/UserPostsPage';
import UserAlbumsPage from '../pages/UserAlbumsPage';
import PostDetailPage from '../pages/PostDetailPage';
import AlbumPhotosPage from '../pages/AlbumPhotosPage';
import PhotoDetailPage from '../pages/PhotoDetailPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<UsersPage />} />
      <Route path="/users/:userId/posts" element={<UserPostsPage />} />
      <Route path="/users/:userId/albums" element={<UserAlbumsPage />} />
      <Route path="/posts/:postId" element={<PostDetailPage />} />
      <Route path="/albums/:albumId/photos" element={<AlbumPhotosPage />} />
      <Route path="/photos/:photoId" element={<PhotoDetailPage />} />
    </Routes>
  );
}
