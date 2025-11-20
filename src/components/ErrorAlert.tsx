// src/components/ErrorAlert.tsx

import React from 'react';

interface ErrorAlertProps {
  message: string;
  onDismiss: () => void;
}

/**
 * ErrorAlert Component - Displays error messages
 * Implements: Component Pattern
 */
export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message, onDismiss }) => {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex justify-between items-center">
      <span>{message}</span>
      <button
        onClick={onDismiss}
        className="text-red-700 hover:text-red-900 font-bold text-lg"
      >
        ×
      </button>
    </div>
  );
};
