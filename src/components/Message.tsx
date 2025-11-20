// src/components/Message.tsx

import React from 'react';
import { Message as MessageType } from '../types/index';
import { formatTimestamp } from '../utils/date';
import { cn } from '../utils/cn';

interface MessageProps {
  message: MessageType;
}

/**
 * Message Component - Displays individual chat message
 * Implements: Component Pattern, Composition
 */
export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={cn('flex mb-4', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-xs lg:max-w-md xl:max-w-lg px-4 py-2 rounded-lg shadow-sm',
          isUser
            ? 'bg-blue-500 text-white rounded-br-none'
            : 'bg-gray-200 text-gray-900 rounded-bl-none'
        )}
      >
        <p className="text-sm md:text-base break-words whitespace-pre-wrap">{message.content}</p>
        <span className={cn('text-xs mt-1 block', isUser ? 'text-blue-100' : 'text-gray-500')}>
          {formatTimestamp(message.timestamp)}
        </span>
      </div>
    </div>
  );
};
