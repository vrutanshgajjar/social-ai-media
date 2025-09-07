import api from './axios';
export const createConversation = (participantIds=[]) => api.post('/conversations', { participantIds }).then(r => r.data);
export const getConversations = () => api.get('/conversations').then(r => r.data);
export const getMessages = (conversationId) => api.get(`/messages/${conversationId}`).then(r => r.data);
export const sendMessage = (conversationId, text) => api.post(`/messages/${conversationId}`, { text }).then(r => r.data);
