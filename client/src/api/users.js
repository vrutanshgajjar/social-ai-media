import api from './axios';
export const getProfile = (username) => api.get(`/users/${username}`).then(r => r.data);
export const follow = (username) => api.post(`/follow/${username}/follow`).then(r => r.data);
export const unfollow = (username) => api.post(`/follow/${username}/unfollow`).then(r => r.data);
