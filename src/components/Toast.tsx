import React from 'react';
import { useEventify } from '../context/EventifyContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useEventify();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-lg right-lg z-50 bg-light-on-surface text-light-surface px-lg py-md rounded-md shadow-lg flex items-center gap-sm max-w-sm"
    >
      <span className="material-symbols-outlined text-[18px] text-light-success shrink-0" aria-hidden="true">
        check_circle
      </span>
      <span className="font-body text-body-md">{toastMessage}</span>
    </div>
  );
};
