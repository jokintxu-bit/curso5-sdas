'use client';

import React from 'react';
import { BookMarked, Volume2, X } from 'lucide-react';
import { GlossaryItem } from '@/types/sda';
import { UiLang } from '@/lib/course';
import { speakText } from '@/lib/speech';

interface GlossaryModalProps {
  open: boolean;
  items: GlossaryItem[];
  lang?: UiLang;
  onClose: () => void;
}

export function GlossaryModal({ open, items, lang = 'es', onClose }: GlossaryModalProps) {
  if (!open) return null;
  const isEn = lang === 'en';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-title"
    >
      <div className="bg-parchment-50 border-2 border-teal-200 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col">
        <div className="px-5 py-4 bg-teal-50 border-b border-teal-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <h2 id="glossary-title" className="font-display font-bold text-lg text-teal-950">
                {isEn ? 'Visual Support Glossary (UDL)' : 'Glosario Visual de Apoyo (DUA)'}
              </h2>
              <p className="text-xs text-teal-800">
                {isEn
                  ? 'Key unit terms with Spanish support, clear examples and read-aloud'
                  : 'Palabras clave de la unidad con ejemplos claros y lectura en voz alta'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-teal-900 hover:bg-teal-100 transition-colors"
            aria-label={isEn ? 'Close glossary' : 'Cerrar glosario'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3">
          {items.map((item) => (
            <div
              key={item.term}
              className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-slate-900 text-base">
                    {item.term}
                  </h3>
                  {item.supportNote && (
                    <span className="inline-block text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full mt-0.5">
                      {item.supportNote}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(`${item.term}. ${item.definition}`, lang)}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-100 text-slate-700 hover:text-teal-900 transition-colors shrink-0"
                  title={isEn ? 'Listen to definition' : 'Escuchar definición'}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {isEn ? 'Listen' : 'Escuchar'}
                </button>
              </div>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">{item.definition}</p>
              <p className="text-xs text-slate-600 mt-2 bg-amber-50/80 border border-amber-200/70 rounded-lg px-3 py-2">
                <strong className="text-amber-900">{isEn ? 'Example:' : 'Ejemplo:'}</strong> {item.example}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
