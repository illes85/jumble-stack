import { useEffect, useCallback } from 'react';

export const useKeyboardInput = (callback) => {
  const handleKeyDown = useCallback((event) => {
    // Only trigger callback if a game is active
    // This can be passed as a condition to the hook if needed
    callback(event.key);
  }, [callback]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};
