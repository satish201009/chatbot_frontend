// src/config/api.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  HEALTH: `${API_URL}/health`,
  CREATE_CHAT: `${API_URL}/chat/new`,
  SEND_MESSAGE: `${API_URL}/chat`,
  GET_HISTORY: (conversationId: string) => `${API_URL}/chat/${conversationId}/history`,
  GET_METADATA: (conversationId: string) => `${API_URL}/chat/${conversationId}/metadata`,
};

export default API_URL;
