// src/store/chat-store.ts

import { create } from 'zustand';
import { ChatState, Message } from '../types/index';
import { apiService } from '../services/api-service';

// UUID generation utility
const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * Chat Store - Global state management
 * Implements: State Management with Zustand
 */
export const useChatStore = create<ChatState>((set) => ({
  conversationId: null,
  messages: [],
  loading: false,
  error: null,

  setConversationId: (id: string) => set({ conversationId: id }),

  addMessage: (message: Message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  setLoading: (loading: boolean) => set({ loading }),

  setError: (error: string | null) => set({ error }),

  clearConversation: () =>
    set({
      conversationId: null,
      messages: [],
      error: null,
    }),

  initializeConversation: async () => {
    try {
      set({ loading: true, error: null });
      const conversationId = await apiService.createConversation();
      set({ conversationId, messages: [], loading: false });
    } catch (error) {
      set({
        error: 'Failed to initialize conversation',
        loading: false,
      });
    }
  },
}));

/**
 * Hook to send message
 */
export const useSendMessage = () => {
  return async (message: string) => {
    const { conversationId, setLoading, setError, addMessage } = useChatStore.getState();

    if (!conversationId) {
      setError('No active conversation');
      return null;
    }

    try {
      setLoading(true);
      setError(null);

      // Add user message immediately to UI
      const userMessage: Message = {
        id: uuidv4(),
        role: 'user',
        content: message,
        timestamp: new Date().toISOString(),
      };
      addMessage(userMessage);

      // Send to backend
      const response = await apiService.sendMessage(message, conversationId);

      if (!response.success) {
        throw new Error(response.error || 'Failed to get response');
      }

      // Add assistant message
      if (response.data?.message) {
        addMessage(response.data.message);
      }

      setLoading(false);
      return response.data?.message;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      setError(errorMessage);
      setLoading(false);
      return null;
    }
  };
};
