'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { SocraticStep, SocraticStepOption } from '@/types/sda';
import { UiLang } from '@/lib/course';
import { speakText } from '@/lib/speech';

interface SocraticDialogCardProps {
  steps: SocraticStep[];
  wrongHintBrief: string;
  lang?: UiLang;
  onComplete: (stepsCompleted: number) => void;
}

/**
 * Motor Socrático Determinista (100% libre de IA generativa externa).
 * Nunca da la respuesta directa: guía al alumno con 2-3 preguntas encadenadas
 * para que observe pistas, descarte errores y deduzca la respuesta por sí mismo.
 */
export function SocraticDialogCard({
  steps,
  wrongHintBrief,
  lang = 'es',
  onComplete,
}: SocraticDialogCardProps) {
  const isEn = lang === 'en';
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [stepFeedback, setStepFeedback] = useState<{
    text: string;
    isRight: boolean;
  } | null>(null);
  const [stepCleared, setStepCleared] = useState(false);

  const currentStep = steps[currentStepIdx];
  const isLastStep = currentStepIdx === steps.length - 1;

  function handleSelectOption(opt: SocraticStepOption) {
    setSelectedOptionId(opt.id);
    setStepFeedback({
      text: opt.feedback,
      isRight: opt.isRightDirection,
    });
    if (opt.isRightDirection) {
      setStepCleared(true);
    }
  }

  function handleNext() {
    if (isLastStep) {
      onComplete(steps.length);
      return;
    }
    setCurrentStepIdx((prev) => prev + 1);
    setSelectedOptionId(null);
    setStepFeedback(null);
    setStepCleared(false);
  }

  if (!currentStep) return null;

  return (
    <div
      className="mt-5 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-orange-50/70 to-yellow-50/60 p-5 sm:p-6 shadow-journal animate-fadeIn"
      role="region"
      aria-label={isEn ? "Socratic Tutor: Let's investigate together" : 'Tutor socrático: Investiguemos juntos'}
    >
      {/* Cabecera cálida */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-sm shrink-0">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-orange-800 bg-orange-100 px-2.5 py-0.5 rounded-full border border-orange-200">
                {isEn ? 'Socratic Tutor' : 'Tutor Socrático'}
              </span>
              <span className="text-xs font-semibold text-amber-900">
                {isEn
                  ? `Clue ${currentStepIdx + 1} of ${steps.length}`
                  : `Pista ${currentStepIdx + 1} de ${steps.length}`}
              </span>
            </div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-amber-950 mt-0.5">
              {isEn ? "Let's investigate together!" : '¡Investiguemos juntos!'}
            </h3>
          </div>
        </div>

        {/* Progreso de pasos socráticos */}
        <div className="flex items-center gap-1.5">
          {steps.map((s, i) => (
            <span
              key={s.id}
              className={`h-2.5 rounded-full transition-all ${
                i < currentStepIdx
                  ? 'w-6 bg-emerald-500'
                  : i === currentStepIdx
                  ? 'w-8 bg-amber-500'
                  : 'w-2.5 bg-amber-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Pista inicial sobre el error sin dar la respuesta */}
      {currentStepIdx === 0 && wrongHintBrief && (
        <div className="mt-4 rounded-xl bg-white/85 border border-amber-200 px-4 py-3 text-sm text-slate-700 flex items-start gap-2.5">
          <HelpCircle className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
          <p>
            <strong className="text-orange-900">
              {isEn ? 'First observation:' : 'Primera observación:'}
            </strong>{' '}
            {wrongHintBrief}{' '}
            {isEn
              ? "Let's check clues step by step so you discover it yourself."
              : 'Vamos a descartar pistas poco a poco para que lo descubras tú mismo.'}
          </p>
        </div>
      )}

      {/* Pregunta socrática actual */}
      <div className="mt-4 rounded-xl bg-white border border-amber-200/90 p-4 sm:p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
              {currentStep.stepTitle}
            </p>
            <p className="font-display font-bold text-slate-900 text-base sm:text-lg mt-1 leading-snug">
              {currentStep.question}
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakText(currentStep.question, lang)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-200 shrink-0"
            title={isEn ? 'Listen to guiding question' : 'Escuchar pregunta guía'}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isEn ? 'Listen' : 'Escuchar'}</span>
          </button>
        </div>

        {currentStep.clue && (
          <div className="mt-3 flex items-center gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg px-3 py-2">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{currentStep.clue}</span>
          </div>
        )}

        {/* Opciones guiadas */}
        <div className="mt-4 space-y-2.5">
          {currentStep.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const styleClass = isSelected
              ? opt.isRightDirection
                ? 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200'
                : 'border-orange-400 bg-orange-50 text-orange-950'
              : 'border-slate-200 bg-slate-50/70 hover:bg-amber-50/70 hover:border-amber-300 text-slate-800';

            return (
              <button
                key={opt.id}
                type="button"
                disabled={stepCleared}
                onClick={() => handleSelectOption(opt)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm sm:text-base font-medium transition-all flex items-start gap-3 ${styleClass} ${
                  stepCleared && !isSelected ? 'opacity-60' : ''
                }`}
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-300 text-xs font-bold text-slate-700 shrink-0 mt-0.5 uppercase">
                  {opt.id}
                </span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback del paso socrático */}
        {stepFeedback && (
          <div
            className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium border flex items-start gap-2.5 ${
              stepFeedback.isRight
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-orange-50 border-orange-300 text-orange-950'
            }`}
          >
            <Sparkles
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                stepFeedback.isRight ? 'text-emerald-600' : 'text-orange-600'
              }`}
            />
            <div>
              <p>{stepFeedback.text}</p>
              {!stepFeedback.isRight && (
                <p className="text-xs text-orange-800 mt-1">
                  {isEn
                    ? 'Try another clue above to keep moving forward.'
                    : 'Prueba con otra pista aquí arriba para seguir avanzando.'}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Botón continuar al siguiente paso o volver al reto */}
        {stepCleared && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-sm shadow-sm transition-all"
            >
              {isLastStep ? (
                <>
                  <span>
                    {isEn ? "I've got it! Back to challenge" : '¡Ya tengo la clave! Volver al reto'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>{isEn ? 'Next clue' : 'Siguiente pista'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
