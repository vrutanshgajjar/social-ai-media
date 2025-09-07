import api from './axios';
export const textToImage = (prompt) => api.post('/generate/text-to-image', { prompt }).then(r => r.data);
