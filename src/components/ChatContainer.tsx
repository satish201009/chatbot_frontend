// src/components/ChatContainer.tsx

'use client';

import React from 'react';
import { useChat } from '../hooks/useChat';
import { MessageList } from './MessageList';
import { InputBox } from './InputBox';
import { ErrorAlert } from './ErrorAlert';

/**
 * ChatContainer Component - Main chat interface
 * Implements: Container Component Pattern, Composition
 */
export const ChatContainer: React.FC = () => {
  const { messages, loading, error, sendMessage, setError, conversationId } = useChat();

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 md:p-6 shadow-lg">
        <h1 className="text-2xl md:text-3xl font-bold">AI Support Assistant</h1>
        <p className="text-blue-100 text-sm md:text-base">
          {conversationId ? `Chat ID: ${conversationId.slice(0, 8)}...` : 'Initializing...'}
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="px-4 md:px-6 pt-4">
          <ErrorAlert message={error} onDismiss={() => setError(null)} />
        </div>
      )}

      {/* Messages */}
      <MessageList messages={messages} loading={loading} />

      {/* Input */}
      <InputBox onSend={sendMessage} disabled={loading || !conversationId} />
    </div>
  );
};
