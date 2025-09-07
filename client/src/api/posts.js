import api from './axios';
export const createPost = (data) => api.post('/posts', data).then(r => r.data);
export const getFeed = (page=1, limit=10) => api.get(`/feed?page=${page}&limit=${limit}`).then(r => r.data);
export const likePost = (id) => api.post(`/posts/${id}/like`).then(r => r.data);
export const unlikePost = (id) => api.post(`/posts/${id}/unlike`).then(r => r.data);
export const addComment = (id, text) => api.post(`/posts/${id}/comments`, { text }).then(r => r.data);
