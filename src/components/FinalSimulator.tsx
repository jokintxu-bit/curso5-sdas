'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  QrCode,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { SdaDefinition, SimulatorResultRecord } from '@/types/sda';
import { formatShortGrade, UiLang } from '@/lib/course';
import { DynamicIcon } from './Icons';
import { FreeBankIllustration } from './FreeBankIllustration';

interface FinalSimulatorProps {
  sda: SdaDefinition;
  lang?: UiLang;
  studentAlias: string;
  initialResult: SimulatorResultRecord | null;
  onSaveResult: (result: SimulatorResultRecord) => void;
  onBackToMap: () => void;
}

type SimPhase = 'setup' | 'decisions' | 'metacognition' | 'report';

export function FinalSimulator({
  sda,
  lang = 'es',
  studentAlias,
  initialResult,
  onSaveResult,
  onBackToMap,
}: FinalSimulatorProps) {
  const isEn = lang === 'en';
  const sim = sda.finalSimulator;

  const [phase, setPhase] = useState<SimPhase>(
    initialResult?.completed ? 'report' : 'setup'
  );
  const [formatId, setFormatId] = useState(
    initialResult?.formatId ?? sim.formats[0].id
  );
  const [topicId, setTopicId] = useState(
    initialResult?.topicId ?? sim.topics[0].id
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>(
    initialResult?.selections ?? {}
  );
  const defaultDianaRatings = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ax of sim.metacognition.dianaAxes) {
      map[ax.id] = 3;
    }
    return map;
  }, [sim.metacognition.dianaAxes]);

  const [dianaRatings, setDianaRatings] = useState<Record<string, number>>(
    initialResult?.dianaRatings ?? defaultDianaRatings
  );
  const [exitTicketChoice, setExitTicketChoice] = useState(
    initialResult?.exitTicketChoice ?? sim.metacognition.exitTicketChoices[0]
  );

  const selectedFormat = sim.formats.find((f) => f.id === formatId) ?? sim.formats[0];
  const selectedTopic = sim.topics.find((t) => t.id === topicId) ?? sim.topics[0];
  const currentStep = sim.steps[stepIdx];

  const selectedOptionsByStep = useMemo(() => {
    const map: Record<string, (typeof sim.steps)[0]['options'][0]> = {};
    for (const st of sim.steps) {
      const optId = selections[st.id];
      const found = st.options.find((o) => o.id === optId);
      if (found) map[st.id] = found;
    }
    return map;
  }, [selections, sim.steps]);

  const dimensionScores = useMemo(() => {
    const scores: Record<string, number> = {};
    for (const st of sim.steps) {
      const chosen = selectedOptionsByStep[st.id];
      scores[st.rubricDimensionId] = chosen ? chosen.score : 1;
    }
    return scores;
  }, [selectedOptionsByStep, sim.steps]);

  const averageScore = useMemo(() => {
    const vals = Object.values(dimensionScores);
    if (vals.length === 0) return 0;
    return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
  }, [dimensionScores]);

  function handlePickOption(stepId: string, optionId: string) {
    setSelections((prev) => ({ ...prev, [stepId]: optionId }));
  }

  function handleNextDecision() {
    if (stepIdx < sim.steps.length - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      setPhase('metacognition');
    }
  }

  function handleFinishMetacognition() {
    const record: SimulatorResultRecord = {
      completed: true,
      formatId,
      topicId,
      selections,
      dimensionScores,
      averageScore,
      dianaRatings,
      exitTicketChoice,
      completedAt: new Date().toISOString(),
    };
    onSaveResult(record);
    setPhase('report');
  }

  function handleRestartBuilder() {
    setPhase('setup');
    setStepIdx(0);
    setSelections({});
  }

  const finalImageOpt = useMemo(() => {
    for (let i = sim.steps.length - 1; i >= 0; i--) {
      const opt = selectedOptionsByStep[sim.steps[i].id];
      if (opt?.imageSvgId) return opt;
    }
    return undefined;
  }, [selectedOptionsByStep, sim.steps]);

  const selectedFormatIdx = Math.max(
    0,
    sim.formats.findIndex((f) => f.id === formatId)
  );
  const isDarkFormat = selectedFormatIdx === 2;
  const isDigitalFormat = selectedFormatIdx === 1;

  function getOverallBadge(avg: number) {
    if (avg >= 3.6) {
      return {
        label: isEn ? 'Level 4 · Advanced Product' : 'Nivel 4 · Producto Avanzado',
        color: 'bg-emerald-600 text-white',
      };
    }
    if (avg >= 2.8) {
      return {
        label: isEn ? 'Level 3 · Consolidated Product' : 'Nivel 3 · Producto Consolidado',
        color: 'bg-teal-600 text-white',
      };
    }
    if (avg >= 2.0) {
      return {
        label: isEn ? 'Level 2 · Developing' : 'Nivel 2 · En Desarrollo',
        color: 'bg-amber-600 text-white',
      };
    }
    return {
      label: isEn ? 'Level 1 · Beginning (Keep polishing!)' : 'Nivel 1 · En Inicio (¡Sigue puliendo!)',
      color: 'bg-orange-600 text-white',
    };
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Cabecera del Simulador */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50 to-sky-50 border-2 border-emerald-300 p-5 sm:p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900 hover:text-emerald-700"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Back to mission map' : 'Volver al mapa de la misión'}
          </button>
          <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
            {isEn ? `Final Product · ${sda.code}` : `Producto Final · ${sda.code}`}
          </span>
        </div>

        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-3">
          {sim.title}
        </h2>
        <p className="text-sm text-slate-700 mt-1 max-w-3xl">{sim.intro}</p>
      </div>

      {/* CONTENIDO PRINCIPAL: GRID EDITOR + VISTA PREVIA EN VIVO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COLUMNA IZQUIERDA: DECISIONES */}
        <div className="lg:col-span-7 space-y-5">
          {phase === 'setup' && (
            <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-card space-y-6">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {isEn
                    ? 'Step A · Choose your multimodal product format (UDL)'
                    : 'Paso A · Elige el formato multimodal de tu producto (DUA)'}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  {isEn
                    ? 'Just like in our class guide, you choose the medium where your ideas shine best.'
                    : 'Como en la guía de aula, tú decides el soporte en el que tu voz brilla mejor.'}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {sim.formats.map((fmt) => {
                    const active = formatId === fmt.id;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setFormatId(fmt.id)}
                        className={`text-left p-4 rounded-2xl border-2 transition-all ${
                          active
                            ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200'
                            : 'border-slate-200 bg-slate-50/70 hover:border-teal-300'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-teal-700 mb-2">
                          <DynamicIcon name={fmt.icon} className="w-5 h-5" />
                        </div>
                        <p className="font-display font-bold text-sm text-slate-900">{fmt.title}</p>
                        <p className="text-xs text-slate-600 mt-1">{fmt.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {isEn
                    ? 'Step B · Select your focus or scenario'
                    : 'Paso B · Selecciona el tema o causa que vas a trabajar'}
                </h3>
                <div className="mt-3 space-y-2.5">
                  {sim.topics.map((topic) => {
                    const active = topicId === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setTopicId(topic.id)}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 ${
                          active
                            ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-200'
                            : 'border-slate-200 bg-slate-50/70 hover:border-amber-300'
                        }`}
                      >
                        <span className="text-2xl leading-none mt-0.5">{topic.emoji}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <p className="font-display font-bold text-slate-900 text-sm sm:text-base">
                              {topic.title}
                            </p>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-amber-200 text-amber-900">
                              {topic.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">
                            <strong>Global:</strong> {topic.globalHook} · <strong>Personal:</strong>{' '}
                            {topic.personalHook}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setPhase('decisions')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-display font-bold text-sm shadow-md"
                >
                  <span>
                    {isEn ? 'Start building final product' : 'Empezar a construir el producto final'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {phase === 'decisions' && currentStep && (
            <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-card space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                  {isEn
                    ? `Decision ${stepIdx + 1} of ${sim.steps.length}`
                    : `Decisión ${stepIdx + 1} de ${sim.steps.length}`}
                </span>
                <div className="flex items-center gap-1">
                  {sim.steps.map((st, idx) => (
                    <span
                      key={st.id}
                      className={`h-2 rounded-full transition-all ${
                        idx < stepIdx
                          ? 'w-5 bg-emerald-500'
                          : idx === stepIdx
                          ? 'w-8 bg-teal-600'
                          : 'w-2.5 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  {currentStep.title}
                </h3>
                <p className="text-sm text-slate-700 mt-1">{currentStep.instruction}</p>
                <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{currentStep.tip}</span>
                </p>
              </div>

              <div className="space-y-2.5">
                {currentStep.options.map((opt) => {
                  const chosen = selections[currentStep.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePickOption(currentStep.id, opt.id)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                        chosen
                          ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-200'
                          : 'border-slate-200 bg-slate-50/70 hover:border-teal-300 hover:bg-white'
                      }`}
                    >
                      <p className="font-bold text-sm text-slate-900">{opt.label}</p>
                      <p className="text-xs text-slate-600 mt-1.5 italic bg-white/80 rounded-lg px-3 py-2 border border-slate-200/70">
                        “{opt.previewText}”
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx > 0) setStepIdx((p) => p - 1);
                    else setPhase('setup');
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50"
                >
                  {isEn ? 'Previous' : 'Anterior'}
                </button>
                <button
                  type="button"
                  disabled={!selections[currentStep.id]}
                  onClick={handleNextDecision}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm transition-all ${
                    selections[currentStep.id]
                      ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span>
                    {stepIdx < sim.steps.length - 1
                      ? isEn
                        ? 'Save & continue'
                        : 'Guardar y seguir'
                      : `${isEn ? 'Go to' : 'Ir a'} ${sim.metacognition.title}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {phase === 'metacognition' && (
            <div className="rounded-3xl bg-white border-2 border-indigo-200 p-5 sm:p-6 shadow-card space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-slate-900">
                    {sim.metacognition.title}
                  </h3>
                  <p className="text-xs text-slate-600">{sim.metacognition.dianaPrompt}</p>
                </div>
              </div>

              {/* Diana de autoevaluación */}
              <div className="space-y-3">
                {sim.metacognition.dianaAxes.map((axis) => {
                  const val = dianaRatings[axis.id] ?? 3;
                  return (
                    <div
                      key={axis.id}
                      className="rounded-2xl bg-indigo-50/50 border border-indigo-100 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <span className="text-sm font-bold text-slate-800">{axis.label}</span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() =>
                              setDianaRatings((prev) => ({ ...prev, [axis.id]: num }))
                            }
                            className={`w-9 h-9 rounded-xl font-bold text-sm border transition-all ${
                              val === num
                                ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm scale-105'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-100'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Ticket de salida */}
              <div className="pt-2">
                <p className="font-display font-bold text-sm text-slate-900 mb-2.5">
                  {sim.metacognition.exitTicketPrompt}
                </p>
                <div className="space-y-2">
                  {sim.metacognition.exitTicketChoices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setExitTicketChoice(choice)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 text-sm font-medium transition-all ${
                        exitTicketChoice === choice
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-950'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-indigo-300'
                      }`}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleFinishMetacognition}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-display font-bold text-sm shadow-md"
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {isEn
                      ? 'Finish & view Formative Assessment'
                      : 'Finalizar y ver Valoración Formativa'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {phase === 'report' && (
            <div className="rounded-3xl bg-white border-2 border-emerald-300 p-5 sm:p-7 shadow-journal space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Award className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      {isEn
                        ? `Formative Assessment · Rubric ${sda.code}`
                        : `Valoración Formativa · Rúbrica ${sda.code}`}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {isEn
                        ? `4-level descriptive feedback based on your ${sim.steps.length} key decisions`
                        : `Valoración descriptiva en 4 niveles basada en tus ${sim.steps.length} decisiones clave`}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold ${
                    getOverallBadge(averageScore).color
                  }`}
                >
                  {getOverallBadge(averageScore).label} ({averageScore}/4)
                </span>
              </div>

              <div className="space-y-3">
                {sim.steps.map((step) => {
                  const chosen = selectedOptionsByStep[step.id];
                  const rub = sda.rubric.find((r) => r.id === step.rubricDimensionId);
                  const score = chosen?.score ?? 1;
                  const levelObj = rub?.levels.find((l) => l.level === score);

                  return (
                    <div
                      key={step.id}
                      className="rounded-2xl border border-slate-200 bg-parchment-50 p-4"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <p className="font-display font-bold text-sm text-slate-900">
                          {rub?.dimension ?? step.title}
                        </p>
                        <span
                          className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                            score === 4
                              ? 'bg-emerald-100 text-emerald-900'
                              : score === 3
                              ? 'bg-teal-100 text-teal-900'
                              : score === 2
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-orange-100 text-orange-900'
                          }`}
                        >
                          {isEn ? 'Level' : 'Nivel'} {score} · {levelObj?.label}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 mt-1.5">
                        {chosen?.feedback ?? levelObj?.descriptor}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 text-sm text-indigo-950">
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  {isEn ? 'Your Exit Ticket' : 'Tu ticket de salida (Sesión 10)'}
                </p>
                <p className="mt-1 italic">“{exitTicketChoice}”</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestartBuilder}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold"
                >
                  <RotateCcw className="w-4 h-4" />
                  {isEn ? 'Improve my decisions' : 'Mejorar mis decisiones'}
                </button>
                <button
                  type="button"
                  onClick={onBackToMap}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isEn ? `Back to ${sda.code} map` : `Volver al mapa de ${sda.code}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA: VISTA PREVIA EN VIVO DEL PRODUCTO MULTIMODAL */}
        <aside className="lg:col-span-5 sticky top-24">
          <div
            className={`rounded-3xl border-2 p-5 sm:p-6 shadow-journal transition-all ${
              !isDigitalFormat && !isDarkFormat
                ? 'bg-parchment-100 border-amber-300'
                : isDigitalFormat
                ? 'bg-white border-sky-300'
                : 'bg-slate-900 text-slate-100 border-teal-500'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-current/10">
              <div className="flex items-center gap-2">
                <Compass
                  className={`w-5 h-5 ${
                    isDarkFormat ? 'text-teal-400' : 'text-amber-600'
                  }`}
                />
                <span className="text-xs font-extrabold uppercase tracking-wider opacity-80">
                  {isEn ? 'Live preview' : 'Vista previa'} · {selectedFormat.title}
                </span>
              </div>
              {isDigitalFormat && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                  <QrCode className="w-3.5 h-3.5" />
                  Digital
                </span>
              )}
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{selectedTopic.emoji}</span>
                <div>
                  <h4 className="font-display font-extrabold text-lg leading-tight">
                    {selectedTopic.title}
                  </h4>
                  <p className="text-xs opacity-75">
                    {isEn ? 'By' : 'Por'} {studentAlias || (isEn ? 'Student' : 'Estudiante')} ·{' '}
                    {formatShortGrade(sda.grade)} · {selectedTopic.badge}
                  </p>
                </div>
              </div>

              {/* Imagen multimodal */}
              {finalImageOpt && (
                <div className="space-y-1.5 pt-1">
                  <FreeBankIllustration
                    imageId={finalImageOpt.imageSvgId}
                    topicId={topicId}
                  />
                  <p className="text-[11px] opacity-80 italic">{finalImageOpt.attribution}</p>
                </div>
              )}

              {/* Bloques de texto que se van rellenando */}
              <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                {sim.steps.map((step) => {
                  const chosen = selectedOptionsByStep[step.id];
                  return (
                    <div
                      key={step.id}
                      className={`rounded-xl p-3 border ${
                        isDarkFormat
                          ? 'bg-slate-800/80 border-slate-700'
                          : 'bg-white/85 border-slate-200/80 text-slate-800'
                      }`}
                    >
                      <p className="text-[10px] font-extrabold uppercase tracking-wider opacity-65 mb-1">
                        {step.title}
                      </p>
                      {chosen ? (
                        <p>{chosen.previewText}</p>
                      ) : (
                        <p className="italic opacity-50">
                          {isEn ? 'Pending your decision...' : 'Pendiente de tu decisión...'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
