'use client';

import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Maximize2,
  MessageSquare,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Scissors,
  Square,
  Timer,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { ClassroomResource, SdaDefinition } from '@/types/sda';
import { speakDialogue, speakSpanish, stopSpeaking } from '@/lib/speech';
import { ClassroomPrintJob } from './ClassroomPrintSheet';

interface ClassroomResourcePanelProps {
  sda: SdaDefinition;
  resources: ClassroomResource[];
  defaultOpen?: boolean;
  onPrintJob: (job: ClassroomPrintJob) => void;
}

const TIMER_PRESETS = [30, 45, 60, 90];

function DebateTimerWidget({ compact = false }: { compact?: boolean }) {
  const [duration, setDuration] = useState(45);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  function selectPreset(sec: number) {
    setRunning(false);
    setDuration(sec);
    setSecondsLeft(sec);
  }

  const pct = Math.round((secondsLeft / Math.max(duration, 1)) * 100);
  const barColor =
    secondsLeft === 0
      ? 'bg-rose-600'
      : secondsLeft <= 10
      ? 'bg-amber-500'
      : 'bg-emerald-500';
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      className={`rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      } space-y-3`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-indigo-700" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-900">
            Cronómetro de turnos de aula
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {TIMER_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => selectPreset(preset)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                duration === preset
                  ? 'bg-indigo-700 text-white border-indigo-800'
                  : 'bg-white text-indigo-800 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              {preset}s
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-2">
          <span
            className={`font-display font-extrabold tabular-nums ${
              compact ? 'text-3xl' : 'text-4xl sm:text-5xl'
            } ${
              secondsLeft === 0
                ? 'text-rose-700'
                : secondsLeft <= 10
                ? 'text-amber-700'
                : 'text-slate-900'
            }`}
          >
            {mm}:{ss}
          </span>
          {secondsLeft === 0 && (
            <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
              ¡Tiempo! Cambio de turno
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (secondsLeft === 0) setSecondsLeft(duration);
              setRunning((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-sm transition-colors"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pausar' : 'Iniciar'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(duration);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      <div className="h-2.5 w-full rounded-full bg-white border border-indigo-200 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ResourceContentBody({
  resource,
  showTeacherKeys,
  activeTurnIdx,
  onPlayTurnFrom,
  projected = false,
}: {
  resource: ClassroomResource;
  showTeacherKeys: boolean;
  activeTurnIdx: number | null;
  onPlayTurnFrom: (idx: number) => void;
  projected?: boolean;
}) {
  return (
    <div className={`space-y-4 ${projected ? 'text-base sm:text-lg' : 'text-sm'}`}>
      {/* Propósito de aula */}
      <p
        className={`leading-relaxed ${
          projected ? 'text-slate-700 text-base' : 'text-slate-700 text-xs sm:text-sm'
        }`}
      >
        {resource.classroomPurpose}
      </p>

      {/* Cronómetro interactivo si aplica */}
      {resource.hasTimer && <DebateTimerWidget compact={!projected} />}

      {/* Diálogo / Debate modelo */}
      {resource.dialogue && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3">
            <p className="font-display font-extrabold text-amber-950">
              {resource.dialogue.topic}
            </p>
            <p className="text-xs text-amber-900/80 mt-0.5">{resource.dialogue.setting}</p>
          </div>

          <div className="space-y-2.5">
            {resource.dialogue.turns.map((turn, idx) => {
              const isActive = activeTurnIdx === idx;
              const toneStyles =
                turn.tone === 'weak'
                  ? 'border-rose-200 bg-rose-50/60'
                  : turn.tone === 'strong'
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : turn.tone === 'highlight'
                  ? 'border-amber-300 bg-amber-50/80'
                  : 'border-slate-200 bg-slate-50/80';

              return (
                <div
                  key={idx}
                  className={`rounded-2xl border-2 p-3.5 sm:p-4 transition-all ${toneStyles} ${
                    isActive ? 'ring-2 ring-indigo-500 border-indigo-400 shadow-md scale-[1.01]' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display font-extrabold text-slate-900">
                        {turn.speaker}
                      </span>
                      {turn.roleBadge && showTeacherKeys && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/90 border border-slate-200 text-slate-700">
                          {turn.roleBadge}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onPlayTurnFrom(idx)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-bold transition-colors"
                      title="Escuchar desde esta intervención"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isActive ? 'Escuchando...' : 'Oír desde aquí'}</span>
                    </button>
                  </div>
                  <p className="text-slate-800 leading-relaxed">{turn.text}</p>
                  {turn.teacherNote && showTeacherKeys && (
                    <p className="mt-2 pt-2 border-t border-slate-200/80 text-xs text-indigo-900 bg-white/75 rounded-lg px-2.5 py-1.5">
                      <strong>Pista docente:</strong> {turn.teacherNote}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {resource.dialogue.closingQuestion && (
            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-3.5 text-indigo-950 font-semibold">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 block mb-0.5">
                Pregunta final al jurado de clase
              </span>
              {resource.dialogue.closingQuestion}
            </div>
          )}
        </div>
      )}

      {/* Texto / Reglamento proyectable */}
      {resource.readingText && (
        <div className="rounded-2xl border-2 border-slate-200 bg-slate-50/80 p-4 sm:p-5 space-y-2.5">
          <h4 className="font-display font-extrabold text-slate-900">
            {resource.readingText.headline}
          </h4>
          <div className="space-y-2">
            {resource.readingText.body.map((paragraph, idx) => (
              <p key={idx} className="text-slate-800 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          {resource.readingText.sourceNote && (
            <p className="text-xs italic text-slate-600 pt-1">
              {resource.readingText.sourceNote}
            </p>
          )}
        </div>
      )}

      {/* Baraja de tarjetas recortables */}
      {resource.cards && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Scissors className="w-4 h-4 text-teal-700 shrink-0" />
            <span>{resource.cards.instructions}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {resource.cards.items.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-3.5 space-y-1.5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                  <span className="text-indigo-800">{card.tag ?? 'Tarjeta'}</span>
                  {card.category && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {card.category}
                    </span>
                  )}
                </div>
                <p className="text-slate-900 font-medium leading-snug">{card.front}</p>
                {card.backHint && showTeacherKeys && (
                  <p className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 mt-1">
                    <strong>Clave:</strong> {card.backHint}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Plantilla / Ficha imprimible */}
      {resource.worksheet && (
        <div className="rounded-2xl border border-slate-200 bg-parchment-50/70 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-700">
            <FileText className="w-4 h-4 text-amber-700" />
            <span>Vista previa de la ficha imprimible</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            {resource.worksheet.instructions}
          </p>

          {resource.worksheet.topicsBank && resource.worksheet.topicsBank.length > 0 && (
            <div className="rounded-xl bg-white border border-amber-200 p-3 space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                Banco de mociones para sortear en clase
              </p>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-800">
                {resource.worksheet.topicsBank.map((topic, idx) => (
                  <li key={idx}>{topic}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2">
            {resource.worksheet.sections.map((section, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white border border-slate-200 p-3 space-y-1"
              >
                <p className="text-xs sm:text-sm font-bold text-slate-900">{section.label}</p>
                {section.hint && (
                  <p className="text-xs italic text-slate-600">{section.hint}</p>
                )}
                {section.checklist && (
                  <ul className="space-y-1 pt-1 text-xs text-slate-800">
                    {section.checklist.map((item, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <span className="inline-block w-3.5 h-3.5 rounded border border-slate-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preguntas de apertura proyectables */}
      {resource.openingQuestions && resource.openingQuestions.length > 0 && (
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-sky-700" />
            Preguntas para lanzar al grupo antes de los retos
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-sky-950">
            {resource.openingQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Nota docente (solo si activa clave docente) */}
      {resource.teacherTip && showTeacherKeys && (
        <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-950">
          <strong>Nota de gestión de aula:</strong> {resource.teacherTip}
        </div>
      )}
    </div>
  );
}

export function ClassroomResourcePanel({
  sda,
  resources,
  defaultOpen = true,
  onPrintJob,
}: ClassroomResourcePanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showTeacherKeys, setShowTeacherKeys] = useState(false);
  const [projectorOpen, setProjectorOpen] = useState(false);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number | null>(null);
  const [isReadingText, setIsReadingText] = useState(false);

  const resource = resources[selectedIdx] ?? resources[0];

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  if (!resource) return null;

  const hasAudio = Boolean(resource.dialogue || resource.readingText);
  const isPlayingAudio = activeTurnIdx !== null || isReadingText;

  function handleStopAudio() {
    stopSpeaking();
    setActiveTurnIdx(null);
    setIsReadingText(false);
  }

  function handlePlayAudio(startIndex = 0) {
    if (resource.dialogue) {
      setIsReadingText(false);
      speakDialogue(
        resource.dialogue.turns.map((t) => ({
          speaker: t.speaker,
          text: t.text,
          tone: t.tone,
        })),
        (idx) => setActiveTurnIdx(idx),
        startIndex
      );
    } else if (resource.readingText) {
      setActiveTurnIdx(null);
      setIsReadingText(true);
      const ok = speakSpanish(
        `${resource.readingText.headline}. ${resource.readingText.body.join(' ')}`
      );
      if (!ok) setIsReadingText(false);
    }
  }

  function handlePrintThisResource() {
    onPrintJob({
      sda,
      resources: [resource],
      extraPrintables: [],
      includeRubric: false,
      includeGlossary: false,
      includeTeacherKeys: showTeacherKeys,
    });
  }

  return (
    <>
      <section className="rounded-3xl border-2 border-indigo-200 bg-white shadow-card overflow-hidden">
        {/* Cabecera desplegable */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="w-full px-5 py-4 bg-gradient-to-r from-indigo-50 via-sky-50/70 to-amber-50/60 flex flex-wrap items-center justify-between gap-3 text-left hover:from-indigo-100/70 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-700 text-white flex items-center justify-center shrink-0 shadow-sm">
              {resource.kind === 'dialogue' ? (
                <MessageSquare className="w-5 h-5" />
              ) : (
                <BookOpen className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200">
                  Recurso de Aula listo para proyectar e imprimir
                </span>
                <span className="text-[11px] font-semibold text-slate-600">
                  {resources.length === 1
                    ? resource.sessionBadge
                    : `${resources.length} recursos incluidos`}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900 mt-0.5">
                {resource.title}
              </h3>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-800">
            <span>{isOpen ? 'Ocultar recurso' : 'Abrir material de aula'}</span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {isOpen && (
          <div className="p-5 space-y-4 border-t border-indigo-100">
            {/* Pestañas si hay varios recursos en esta estación */}
            {resources.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {resources.map((res, idx) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      handleStopAudio();
                      setSelectedIdx(idx);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      idx === selectedIdx
                        ? 'bg-indigo-700 text-white border-indigo-800 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                    }`}
                  >
                    {res.sessionBadge}: {res.title}
                  </button>
                ))}
              </div>
            )}

            {/* Barra de metadatos y acciones rápidas */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                {resource.grouping && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 font-semibold text-slate-700">
                    <Users className="w-3.5 h-3.5" />
                    {resource.grouping}
                  </span>
                )}
                {resource.durationRef && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 font-semibold text-amber-900">
                    {resource.durationRef}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {hasAudio && (
                  <button
                    type="button"
                    onClick={() => (isPlayingAudio ? handleStopAudio() : handlePlayAudio(0))}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      isPlayingAudio
                        ? 'bg-rose-600 text-white border-rose-700 hover:bg-rose-700'
                        : 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700'
                    }`}
                  >
                    {isPlayingAudio ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        <span>Detener audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Escuchar completo</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setProjectorOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Proyectar en pizarra</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTeacherKeys((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    showTeacherKeys
                      ? 'bg-amber-100 text-amber-950 border-amber-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                  title="Mostrar u ocultar pistas y respuestas docentes"
                >
                  {showTeacherKeys ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                  <span>{showTeacherKeys ? 'Ocultar clave docente' : 'Clave docente'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintThisResource}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir ficha</span>
                </button>
              </div>
            </div>

            <ResourceContentBody
              resource={resource}
              showTeacherKeys={showTeacherKeys}
              activeTurnIdx={activeTurnIdx}
              onPlayTurnFrom={(idx) => handlePlayAudio(idx)}
            />
          </div>
        )}
      </section>

      {/* MODO PROYECTOR DE PIZARRA DIGITAL (PANTALLA COMPLETA) */}
      {projectorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Modo pizarra: ${resource.title}`}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border-2 border-indigo-300">
            <div className="bg-slate-900 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Modo Pizarra Digital · {sda.code} · {resource.sessionBadge}
                </p>
                <h3 className="font-display font-extrabold text-lg sm:text-2xl">
                  {resource.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {hasAudio && (
                  <button
                    type="button"
                    onClick={() => (isPlayingAudio ? handleStopAudio() : handlePlayAudio(0))}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${
                      isPlayingAudio
                        ? 'bg-rose-600 hover:bg-rose-700 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    {isPlayingAudio ? (
                      <>
                        <Square className="w-4 h-4" />
                        <span>Detener audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        <span>Escuchar completo</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowTeacherKeys((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold border border-slate-700"
                >
                  {showTeacherKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>{showTeacherKeys ? 'Ocultar clave' : 'Clave docente'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintThisResource}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleStopAudio();
                    setProjectorOpen(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
                >
                  <X className="w-4 h-4" />
                  <span>Cerrar</span>
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              <ResourceContentBody
                resource={resource}
                showTeacherKeys={showTeacherKeys}
                activeTurnIdx={activeTurnIdx}
                onPlayTurnFrom={(idx) => handlePlayAudio(idx)}
                projected
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
