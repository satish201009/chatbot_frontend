// src/components/InputBox.tsx

import React, { useState, useRef, useEffect } from 'react';

interface InputBoxProps {
  onSend: (message: string) => Promise<any>;
  disabled: boolean;
  placeholder?: string;
}

/**
 * InputBox Component - Message input with send button
 * Implements: Component Pattern, Event handling
 */
export const InputBox: React.FC<InputBoxProps> = ({
  onSend,
  disabled,
  placeholder = 'Type your message...',
}) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = async () => {
    if (input.trim() && !disabled) {
      await onSend(input);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-300 bg-white p-4 md:p-6">
      <div className="flex gap-3">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className="flex-1 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed text-sm md:text-base"
        />
        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className="px-4 md:px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium whitespace-nowrap"
        >
          Send
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2">Press Shift + Enter for new line</p>
    </div>
  );
};
