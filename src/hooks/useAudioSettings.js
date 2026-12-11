import { useCallback, useState } from 'react';
import { AudioEngine, speakWord } from '../lib/audio';

export function useAudioSettings(showToast, t) {
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [ttsEnabled, setTtsEnabled] = useState(true);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) {
        AudioEngine.playClick(true);
        showToast(t('toast.sfxOn'), 'success');
      } else {
        showToast(t('toast.sfxOff'), 'info');
      }
      return next;
    });
  }, [showToast, t]);

  const toggleTts = useCallback(() => {
    setTtsEnabled((prev) => {
      const next = !prev;
      if (!next && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (next) {
        speakWord('Pronunciation enabled', true);
        showToast(t('toast.ttsOn'), 'success');
      } else {
        showToast(t('toast.ttsOff'), 'info');
      }
      return next;
    });
  }, [showToast, t]);

  const speak = useCallback(
    (text) => {
      speakWord(text, ttsEnabled, (reason) => {
        if (reason === 'unsupported') {
          showToast(t('toast.ttsUnsupported'), 'error');
        } else {
          showToast(t('toast.ttsDisabledAttempt'), 'info');
        }
      });
    },
    [ttsEnabled, showToast, t]
  );

  const playClick = useCallback(() => AudioEngine.playClick(sfxEnabled), [sfxEnabled]);
  const playSuccess = useCallback(() => AudioEngine.playSuccess(sfxEnabled), [sfxEnabled]);
  const playError = useCallback(() => AudioEngine.playError(sfxEnabled), [sfxEnabled]);
  const playTick = useCallback(() => AudioEngine.playTick(sfxEnabled), [sfxEnabled]);

  return {
    sfxEnabled,
    ttsEnabled,
    toggleSfx,
    toggleTts,
    speak,
    playClick,
    playSuccess,
    playError,
    playTick,
  };
}
