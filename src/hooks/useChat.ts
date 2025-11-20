// src/hooks/useChat.ts

import { useEffect } from 'react';
import { useChatStore, useSendMessage } from '../store/chat-store';

/**
 * Custom Hook for chat functionality
 * Implements: Hook Pattern for reusability
 */
export const useChat = () => {
  const {
    conversationId,
    messages,
    loading,
    error,
    initializeConversation,
    clearConversation,
    setError,
  } = useChatStore();

  const sendMessage = useSendMessage();

  // Initialize conversation on mount
  useEffect(() => {
    if (!conversationId) {
      initializeConversation();
    }
  }, []);

  return {
    conversationId,
    messages,
    loading,
    error,
    sendMessage,
    clearConversation,
    setError,
  };
};
