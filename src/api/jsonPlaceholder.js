import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

// Users
export const getUsers = () => api.get('/users');
export const getUserPosts = (userId) => api.get(`/users/${userId}/posts`);
export const getUserAlbums = (userId) => api.get(`/users/${userId}/albums`);

// Posts
export const getPost = (id) => api.get(`/posts/${id}`);
export const createPost = (data) => api.post('/posts', data);
export const updatePost = (id, data) => api.put(`/posts/${id}`, data);
export const deletePost = (id) => api.delete(`/posts/${id}`);

// Comments
export const getPostComments = (postId) => api.get(`/posts/${postId}/comments`);
export const createComment = (data) => api.post('/comments', data);
export const updateComment = (id, data) => api.put(`/comments/${id}`, data);
export const deleteComment = (id) => api.delete(`/comments/${id}`);

// Albums & Photos
export const getAlbumPhotos = (albumId) => api.get(`/albums/${albumId}/photos`);
export const getPhoto = (id) => api.get(`/photos/${id}`);

export default api;
