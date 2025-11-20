// src/types/index.ts

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatResponse {
  success: boolean;
  data?: {
    message: Message;
    conversationId: string;
  };
  error?: string;
  statusCode: number;
}

export interface ConversationMetadata {
  id: string;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ChatState {
  conversationId: string | null;
  messages: Message[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setConversationId: (id: string) => void;
  addMessage: (message: Message) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearConversation: () => void;
  initializeConversation: () => Promise<void>;
}
