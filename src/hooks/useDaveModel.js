import { useCallback, useEffect, useState } from 'react';
import {
  DAVE_MODE_UPDATED_EVENT,
  DAVE_THINKING_UPDATED_EVENT,
  getSavedDaveMode,
  getSavedDaveThinking,
  saveDaveMode,
  saveDaveThinkingLevel,
} from '@/utils/daveChat';

export function useDaveModel() {
  const [thinkingLevel, setThinkingLevel] = useState(getSavedDaveThinking);
  const [daveMode, setDaveMode] = useState(getSavedDaveMode);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const syncThinking = (e) => {
      const nextThinking = e?.detail?.thinkingLevel || getSavedDaveThinking();
      setThinkingLevel(nextThinking);
    };
    const syncMode = (e) => {
      const nextMode = e?.detail?.mode || getSavedDaveMode();
      setDaveMode(nextMode);
    };
    window.addEventListener(DAVE_THINKING_UPDATED_EVENT, syncThinking);
    window.addEventListener(DAVE_MODE_UPDATED_EVENT, syncMode);
    return () => {
      window.removeEventListener(DAVE_THINKING_UPDATED_EVENT, syncThinking);
      window.removeEventListener(DAVE_MODE_UPDATED_EVENT, syncMode);
    };
  }, []);

  const changeThinkingLevel = useCallback((nextLevel) => {
    const saved = saveDaveThinkingLevel(nextLevel);
    setThinkingLevel(saved);
  }, []);

  const changeDaveMode = useCallback((nextMode) => {
    const saved = saveDaveMode(nextMode);
    setDaveMode(saved);
  }, []);

  return {
    thinkingLevel,
    changeThinkingLevel,
    daveMode,
    changeDaveMode,
  };
}
