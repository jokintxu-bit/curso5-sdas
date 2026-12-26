/**
 * Lectura en voz alta 100% local (Web Speech API del navegador).
 * Medida DUA de accesibilidad para alumnado con DEA / dislexia, sin APIs externas.
 */
export function speakText(text: string, lang: 'es' | 'en' = 'es'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'en' ? 'en-US' : 'es-ES';
    utterance.rate = lang === 'en' ? 0.92 : 0.94;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function speakSpanish(text: string): boolean {
  return speakText(text, 'es');
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
