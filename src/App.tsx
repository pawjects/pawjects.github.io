import React, { useCallback } from 'react';
import { PawjectsPortal } from './components/PawjectsPortal';

export const App: React.FC = () => {
  const triggerHaptic = useCallback((intensity: 'light' | 'medium' = 'light') => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        if (intensity === 'light') navigator.vibrate(8);
        else if (intensity === 'medium') navigator.vibrate(14);
      } catch {
        // ignore unsupported vibration errors
      }
    }
  }, []);

  return <PawjectsPortal triggerHaptic={triggerHaptic} />;
};

export default App;
