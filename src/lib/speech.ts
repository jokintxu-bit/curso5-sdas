/**
 * Lectura en voz alta 100% local (Web Speech API del navegador).
 * Medida DUA de accesibilidad para alumnado con DEA / dislexia, sin APIs externas.
 */
let activeDialogueSession = 0;

export function speakText(text: string, lang: 'es' | 'en' = 'es'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    activeDialogueSession += 1;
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

export interface DialogueAudioTurn {
  speaker: string;
  text: string;
  tone?: 'neutral' | 'weak' | 'strong' | 'highlight';
}

/**
 * Reproduce un diálogo o debate modelo turno a turno variando ligeramente tono y velocidad
 * según el rol de cada intervención, notificando el índice activo para resaltarlo en pantalla.
 */
export function speakDialogue(
  turns: DialogueAudioTurn[],
  onTurnChange?: (index: number | null) => void,
  startIndex = 0,
  lang: 'es' | 'en' = 'es'
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || turns.length === 0) {
    return false;
  }
  try {
    activeDialogueSession += 1;
    const sessionId = activeDialogueSession;
    window.speechSynthesis.cancel();

    const speakStep = (idx: number) => {
      if (sessionId !== activeDialogueSession) return;
      if (idx >= turns.length) {
        onTurnChange?.(null);
        return;
      }

      const turn = turns[idx];
      onTurnChange?.(idx);
      const utterance = new SpeechSynthesisUtterance(`${turn.speaker}. ${turn.text}`);
      utterance.lang = lang === 'en' ? 'en-US' : 'es-ES';

      if (turn.tone === 'weak') {
        utterance.rate = 1.03;
        utterance.pitch = 1.12;
      } else if (turn.tone === 'strong') {
        utterance.rate = 0.92;
        utterance.pitch = 0.94;
      } else if (turn.tone === 'highlight') {
        utterance.rate = 0.9;
        utterance.pitch = 1.04;
      } else {
        utterance.rate = 0.96;
        utterance.pitch = 1.0;
      }

      utterance.onend = () => {
        if (sessionId === activeDialogueSession) {
          speakStep(idx + 1);
        }
      };
      utterance.onerror = () => {
        if (sessionId === activeDialogueSession) {
          onTurnChange?.(null);
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakStep(Math.max(0, startIndex));
    return true;
  } catch {
    onTurnChange?.(null);
    return false;
  }
}

export function stopSpeaking(): void {
  activeDialogueSession += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
