'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  HelpCircle,
  RefreshCw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  ChallengeAttemptRecord,
  ChallengeItem,
  ChallengeOption,
  SdaDefinition,
  StationDefinition,
} from '@/types/sda';
import { DynamicIcon } from './Icons';
import { SocraticDialogCard } from './SocraticDialogCard';
import { UiLang } from '@/lib/course';
import { speakText, stopSpeaking } from '@/lib/speech';
import { ClassroomPrintJob } from './ClassroomPrintSheet';
import { ClassroomResourcePanel } from './ClassroomResourcePanel';

interface StationWorkspaceProps {
  sda: SdaDefinition;
  station: StationDefinition;
  nextStationTitle?: string;
  lang?: UiLang;
  onRecordAttempt: (attempt: ChallengeAttemptRecord) => void;
  onCompleteStation: (stationId: string) => void;
  onPrintJob: (job: ClassroomPrintJob) => void;
  onBackToMap: () => void;
  onGoNext?: () => void;
}

type StageMode = 'main' | 'reinforcement' | 'summary';

export function StationWorkspace({
  sda,
  station,
  nextStationTitle,
  lang = 'es',
  onRecordAttempt,
  onCompleteStation,
  onPrintJob,
  onBackToMap,
  onGoNext,
}: StationWorkspaceProps) {
  const isEn = lang === 'en';
  const [stageMode, setStageMode] = useState<StageMode>('main');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [showPoster, setShowPoster] = useState(true);

  // Estado del reto actual (fase principal)
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [hasFailedCurrent, setHasFailedCurrent] = useState(false);
  const [wrongHintBrief, setWrongHintBrief] = useState('');
  const [socraticActive, setSocraticActive] = useState(false);
  const [socraticCompletedCount, setSocraticCompletedCount] = useState(0);
  const [socraticUnlockedRetry, setSocraticUnlockedRetry] = useState(false);
  const [challengeSolved, setChallengeSolved] = useState(false);

  // Cola de refuerzo: guarda los retos fallados para re-evaluar con un caso distinto antes de completar la estación
  const [reinforcementQueue, setReinforcementQueue] = useState<ChallengeItem[]>([]);
  const [reinforcementIdx, setReinforcementIdx] = useState(0);
  const [refSelectedOptId, setRefSelectedOptId] = useState<string | null>(null);
  const [refFailedOnce, setRefFailedOnce] = useState(false);
  const [refSolved, setRefSolved] = useState(false);

  // Resumen local de resultados de esta sesión en la estación
  const [sessionRecords, setSessionRecords] = useState<Record<string, ChallengeAttemptRecord>>({});

  const currentChallenge = station.challenges[challengeIdx];
  const currentRefChallenge = reinforcementQueue[reinforcementIdx];

  const totalStepsCount = station.challenges.length + reinforcementQueue.length;
  const completedStepsCount = useMemo(() => {
    if (stageMode === 'summary') return totalStepsCount;
    if (stageMode === 'main') return challengeIdx + (challengeSolved ? 1 : 0);
    return station.challenges.length + reinforcementIdx + (refSolved ? 1 : 0);
  }, [stageMode, totalStepsCount, challengeIdx, challengeSolved, station.challenges.length, reinforcementIdx, refSolved]);

  function resetMainChallengeUI() {
    stopSpeaking();
    setSelectedOptId(null);
    setHasFailedCurrent(false);
    setWrongHintBrief('');
    setSocraticActive(false);
    setSocraticCompletedCount(0);
    setSocraticUnlockedRetry(false);
    setChallengeSolved(false);
  }

  function handleSelectMainOption(opt: ChallengeOption) {
    if (challengeSolved || socraticActive) return;
    setSelectedOptId(opt.id);

    if (opt.isCorrect) {
      setChallengeSolved(true);
      const isFirstTry = !hasFailedCurrent;
      const pointsEarned = isFirstTry
        ? currentChallenge.points
        : Math.round(currentChallenge.points * 0.75);

      const record: ChallengeAttemptRecord = {
        challengeId: currentChallenge.id,
        stationId: station.id,
        criterionId: currentChallenge.criterionId,
        oaId: currentChallenge.oaId,
        conceptTag: currentChallenge.conceptTag,
        conceptLabel: currentChallenge.conceptLabel,
        firstTryCorrect: isFirstTry,
        socraticDialogTriggered: hasFailedCurrent,
        socraticStepsCompleted: socraticCompletedCount,
        reinforcementRequired: hasFailedCurrent,
        reinforcementPassed: !hasFailedCurrent,
        outcome: isFirstTry ? 'first_try' : 'with_scaffolding',
        pointsEarned,
        maxPoints: currentChallenge.points,
        timestamp: new Date().toISOString(),
      };

      setSessionRecords((prev) => ({ ...prev, [currentChallenge.id]: record }));
      onRecordAttempt(record);
    } else {
      // Fallo: nunca revelamos la respuesta correcta; activamos el Diálogo Socrático y encolamos refuerzo
      setHasFailedCurrent(true);
      setWrongHintBrief(opt.wrongHintBrief);
      setSocraticActive(true);
      setSocraticUnlockedRetry(false);
      setReinforcementQueue((prev) =>
        prev.some((item) => item.id === currentChallenge.id)
          ? prev
          : [...prev, currentChallenge]
      );
    }
  }

  function handleSocraticComplete(stepsDone: number) {
    setSocraticCompletedCount((prev) => Math.max(prev, stepsDone));
    setSocraticActive(false);
    setSocraticUnlockedRetry(true);
    setSelectedOptId(null);
  }

  function handleNextAfterMain() {
    stopSpeaking();
    if (challengeIdx < station.challenges.length - 1) {
      setChallengeIdx((prev) => prev + 1);
      resetMainChallengeUI();
    } else if (reinforcementQueue.length > 0) {
      // Pasamos a la cola de refuerzo antes de dar por superada la estación
      setStageMode('reinforcement');
      setReinforcementIdx(0);
      setRefSelectedOptId(null);
      setRefFailedOnce(false);
      setRefSolved(false);
    } else {
      finishStation();
    }
  }

  function handleSelectRefOption(opt: ChallengeOption) {
    if (refSolved || !currentRefChallenge) return;
    setRefSelectedOptId(opt.id);

    if (opt.isCorrect) {
      setRefSolved(true);
      const prevRec = sessionRecords[currentRefChallenge.id];
      const updatedRecord: ChallengeAttemptRecord = {
        challengeId: currentRefChallenge.id,
        stationId: station.id,
        criterionId: currentRefChallenge.criterionId,
        oaId: currentRefChallenge.oaId,
        conceptTag: currentRefChallenge.conceptTag,
        conceptLabel: currentRefChallenge.conceptLabel,
        firstTryCorrect: false,
        socraticDialogTriggered: true,
        socraticStepsCompleted: prevRec?.socraticStepsCompleted ?? currentRefChallenge.socraticTree.length,
        reinforcementRequired: true,
        reinforcementPassed: true,
        reinforcementFirstTry: !refFailedOnce,
        outcome: refFailedOnce ? 'needs_support' : 'with_scaffolding',
        pointsEarned: refFailedOnce
          ? Math.round(currentRefChallenge.points * 0.5)
          : Math.round(currentRefChallenge.points * 0.8),
        maxPoints: currentRefChallenge.points,
        timestamp: new Date().toISOString(),
      };
      setSessionRecords((prev) => ({ ...prev, [currentRefChallenge.id]: updatedRecord }));
      onRecordAttempt(updatedRecord);
    } else {
      setRefFailedOnce(true);
    }
  }

  function handleNextAfterReinforcement() {
    stopSpeaking();
    if (reinforcementIdx < reinforcementQueue.length - 1) {
      setReinforcementIdx((prev) => prev + 1);
      setRefSelectedOptId(null);
      setRefFailedOnce(false);
      setRefSolved(false);
    } else {
      finishStation();
    }
  }

  function finishStation() {
    stopSpeaking();
    setStageMode('summary');
    onCompleteStation(station.id);
  }

  const firstTrySummaryCount = Object.values(sessionRecords).filter(
    (r) => r.outcome === 'first_try'
  ).length;
  const scaffoldSummaryCount = Object.values(sessionRecords).filter(
    (r) => r.outcome === 'with_scaffolding'
  ).length;
  const supportSummaryCount = Object.values(sessionRecords).filter(
    (r) => r.outcome === 'needs_support'
  ).length;

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Cabecera de Estación */}
      <div className="rounded-3xl bg-white border-2 border-amber-200 p-5 sm:p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBackToMap();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-amber-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Back to mission map' : 'Volver al mapa de la misión'}
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
              {isEn ? 'Station' : 'Estación'} {station.order} · {station.phase}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              {station.sessionsRef}
            </span>
            {reinforcementQueue.length > 0 && stageMode !== 'summary' && (
              <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300">
                <RefreshCw className="w-3.5 h-3.5" />
                {isEn ? 'Reinforcement queue' : 'Cola de refuerzo'}: {reinforcementQueue.length}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <DynamicIcon name={station.icon} className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
              {station.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{station.introStory}</p>
          </div>
        </div>

        {/* Barra de progreso de retos + cola de refuerzo */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
            <span>
              {stageMode === 'main'
                ? isEn
                  ? `Challenge ${challengeIdx + 1} of ${station.challenges.length}`
                  : `Reto ${challengeIdx + 1} de ${station.challenges.length}`
                : stageMode === 'reinforcement'
                ? isEn
                  ? `Reinforcement Mission ${reinforcementIdx + 1} of ${reinforcementQueue.length}`
                  : `Misión de Refuerzo ${reinforcementIdx + 1} de ${reinforcementQueue.length}`
                : isEn
                ? 'Station completed!'
                : '¡Estación completada!'}
            </span>
            <span>
              {completedStepsCount}/{totalStepsCount}{' '}
              {isEn ? 'steps completed' : 'pasos superados'}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
              style={{
                width: `${Math.round((completedStepsCount / Math.max(totalStepsCount, 1)) * 100)}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* CAJA DE RECURSOS DE AULA DE LA ESTACIÓN (MODELO DEL GÉNERO, AUDIO, PIZARRA, FICHAS) */}
      {stageMode !== 'summary' &&
        station.classroomResources &&
        station.classroomResources.length > 0 && (
          <ClassroomResourcePanel
            sda={sda}
            resources={station.classroomResources}
            defaultOpen
            onPrintJob={onPrintJob}
          />
        )}

      {/* CARTEL DE AULA VISIBLE (DUA: andamiaje siempre disponible) */}
      {stageMode !== 'summary' && (
        <div className="rounded-2xl border border-teal-200 bg-teal-50/70 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPoster((v) => !v)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-teal-100/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-teal-700" />
              <span className="font-display font-bold text-sm text-teal-950">
                {station.helperPoster.title}
              </span>
              <span className="hidden sm:inline text-xs text-teal-700">
                — {station.helperPoster.subtitle}
              </span>
            </div>
            {showPoster ? (
              <ChevronUp className="w-4 h-4 text-teal-700" />
            ) : (
              <ChevronDown className="w-4 h-4 text-teal-700" />
            )}
          </button>

          {showPoster && (
            <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {station.helperPoster.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/95 border border-teal-200/80 p-3 text-xs"
                >
                  <p className="font-bold text-teal-900">{item.label}</p>
                  <p className="text-slate-700 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FASE 1: RETO PRINCIPAL CON TUTOR SOCRÁTICO */}
      {stageMode === 'main' && currentChallenge && (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-7 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-900">
                {currentChallenge.typeLabel}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {currentChallenge.oaId} · {isEn ? 'Criterion' : 'Criterio'}{' '}
                {currentChallenge.criterionId.split('-')[0]}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  `${currentChallenge.prompt} ${currentChallenge.contextCard?.body ?? ''}`,
                  lang
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-950 text-xs font-bold transition-colors"
              title={isEn ? 'Listen to challenge' : 'Escuchar el reto en voz alta'}
            >
              <Volume2 className="w-4 h-4" />
              {isEn ? 'Listen' : 'Escuchar reto'}
            </button>
          </div>

          <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">
            {currentChallenge.prompt}
          </h3>

          {/* Tarjeta de contexto / borrador / fuente */}
          {currentChallenge.contextCard && (
            <div className="mt-4 rounded-2xl bg-parchment-100 border border-amber-200 p-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                {currentChallenge.contextCard.badge}
              </span>
              <p className="font-display font-bold text-slate-900 text-sm mt-0.5">
                {currentChallenge.contextCard.title}
              </p>
              <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                {currentChallenge.contextCard.body}
              </p>
            </div>
          )}

          {/* Aviso amable tras completar el árbol socrático */}
          {socraticUnlockedRetry && !challengeSolved && (
            <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-sm text-emerald-950 flex items-center gap-2.5 font-medium">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                {isEn
                  ? 'Great detective work! Now apply what you discovered and select the right answer.'
                  : '¡Genial investigación! Ahora aplica lo que acabas de deducir y selecciona la respuesta correcta.'}
              </span>
            </div>
          )}

          {/* Opciones de respuesta */}
          <div className="mt-5 space-y-3">
            {currentChallenge.options.map((opt) => {
              const isSelected = selectedOptId === opt.id;
              let cardClass =
                'border-slate-200 bg-slate-50/70 hover:bg-amber-50/60 hover:border-amber-400 text-slate-800';

              if (challengeSolved && opt.isCorrect) {
                cardClass =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200';
              } else if (isSelected && !opt.isCorrect) {
                cardClass = 'border-orange-400 bg-orange-50 text-orange-950';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={challengeSolved || socraticActive}
                  onClick={() => handleSelectMainOption(opt)}
                  className={`w-full text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-medium transition-all flex items-start gap-3.5 ${cardClass} ${
                    (challengeSolved && !opt.isCorrect) || socraticActive
                      ? 'opacity-65 cursor-default'
                      : ''
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold uppercase shrink-0 mt-0.5 ${
                      challengeSolved && opt.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="leading-relaxed">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {/* MOTOR SOCRÁTICO ACTIVO CUANDO EL ALUMNO FALLA */}
          {socraticActive && (
            <SocraticDialogCard
              key={`${currentChallenge.id}-${socraticCompletedCount}`}
              steps={currentChallenge.socraticTree}
              wrongHintBrief={wrongHintBrief}
              lang={lang}
              onComplete={handleSocraticComplete}
            />
          )}

          {/* REFUERZO POSITIVO AL RESOLVER EL RETO */}
          {challengeSolved && (
            <div className="mt-6 rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-900 font-display font-extrabold text-lg">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  {!hasFailedCurrent
                    ? isEn
                      ? 'First-try success!'
                      : '¡Acertaste a la primera!'
                    : isEn
                    ? 'You figured it out with the clues!'
                    : '¡Lo dedujiste tú mismo con las pistas!'}
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-600 text-white">
                  +{!hasFailedCurrent ? currentChallenge.points : Math.round(currentChallenge.points * 0.75)} pts ·{' '}
                  {isEn ? 'Criterion' : 'Criterio'} {currentChallenge.criterionId.split('-')[0]}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {currentChallenge.positiveFeedback}
              </p>

              <div className="rounded-xl bg-white/90 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-teal-950 flex items-start gap-2">
                <Compass className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <p>
                  <strong>
                    {isEn ? 'Connection to your final product:' : 'Conexión con tu producto final:'}
                  </strong>{' '}
                  {currentChallenge.missionConnection}
                </p>
              </div>

              {hasFailedCurrent && (
                <p className="text-xs font-semibold text-orange-900 bg-orange-50 border border-orange-200 rounded-xl px-3.5 py-2 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 shrink-0" />
                  {isEn
                    ? 'We saved this concept in your reinforcement queue to practice with a new case at the end of the station.'
                    : 'Hemos guardado este concepto en tu cola de refuerzo para practicarlo con un caso nuevo al final de la estación.'}
                </p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextAfterMain}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm shadow-sm transition-colors"
                >
                  <span>
                    {challengeIdx < station.challenges.length - 1
                      ? isEn
                        ? 'Next challenge'
                        : 'Siguiente reto'
                      : reinforcementQueue.length > 0
                      ? isEn
                        ? 'Go to Reinforcement Mission'
                        : 'Ir a la Misión de Refuerzo'
                      : isEn
                      ? 'Complete station'
                      : 'Completar estación'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FASE 2: COLA DE REFUERZO (CASO DISTINTO PARA CONCEPTOS FALLADOS) */}
      {stageMode === 'reinforcement' && currentRefChallenge && (
        <div className="rounded-3xl bg-white border-2 border-orange-300 p-5 sm:p-7 shadow-journal">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-100 text-orange-950 border border-orange-300">
              <RefreshCw className="w-3.5 h-3.5" />
              {isEn ? 'Reinforcement Queue · New case' : 'Cola de Refuerzo · Caso nuevo'} (
              {reinforcementIdx + 1}/{reinforcementQueue.length})
            </span>
            <button
              type="button"
              onClick={() => speakText(currentRefChallenge.reinforcementChallenge.prompt, lang)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-100 text-slate-700 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4" />
              {isEn ? 'Listen' : 'Escuchar'}
            </button>
          </div>

          <p className="text-xs font-semibold text-orange-800 mb-1">
            {isEn
              ? 'Let’s check what you learned with a different case:'
              : 'Comprobamos con una situación diferente lo aprendido sobre:'}{' '}
            <strong>{currentRefChallenge.conceptLabel}</strong>
          </p>

          <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">
            {currentRefChallenge.reinforcementChallenge.prompt}
          </h3>

          <div className="mt-5 space-y-3">
            {currentRefChallenge.reinforcementChallenge.options.map((opt) => {
              const isSelected = refSelectedOptId === opt.id;
              let cls =
                'border-slate-200 bg-slate-50/70 hover:bg-orange-50/60 hover:border-orange-400 text-slate-800';
              if (refSolved && opt.isCorrect) {
                cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200';
              } else if (isSelected && !opt.isCorrect) {
                cls = 'border-orange-400 bg-orange-50 text-orange-950';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={refSolved}
                  onClick={() => handleSelectRefOption(opt)}
                  className={`w-full text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-medium transition-all flex items-start gap-3.5 ${cls}`}
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white border border-slate-300 text-xs font-extrabold uppercase shrink-0 mt-0.5 text-slate-700">
                    {opt.id}
                  </span>
                  <span>{opt.text}</span>
                </button>
              );
            })}
          </div>

          {refFailedOnce && !refSolved && (
            <div className="mt-4 rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 text-sm text-amber-950 flex items-start gap-2.5">
              <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  {isEn ? "Let's look closer!" : '¡Vamos a mirar más de cerca!'}
                </p>
                <p className="mt-1">{currentRefChallenge.reinforcementChallenge.socraticMiniHint}</p>
              </div>
            </div>
          )}

          {refSolved && (
            <div className="mt-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5 space-y-3">
              <div className="flex items-center gap-2 font-display font-extrabold text-emerald-900 text-lg">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                {isEn ? 'Reinforcement passed!' : '¡Refuerzo superado!'}
              </div>
              <p className="text-sm sm:text-base text-slate-800">
                {currentRefChallenge.reinforcementChallenge.positiveFeedback}
              </p>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleNextAfterReinforcement}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm"
                >
                  <span>
                    {reinforcementIdx < reinforcementQueue.length - 1
                      ? isEn
                        ? 'Next reinforcement case'
                        : 'Siguiente caso de refuerzo'
                      : isEn
                      ? 'Finish station'
                      : 'Cerrar estación con éxito'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FASE 3: RESUMEN DE ESTACIÓN COMPLETADA */}
      {stageMode === 'summary' && (
        <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-parchment-50 to-amber-50 border-2 border-emerald-300 p-6 sm:p-8 shadow-journal space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md">
              <Trophy className="w-8 h-8" />
            </div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">
              {isEn ? `Station ${station.order} completed` : `Estación ${station.order} completada`}
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              {isEn ? `Great work in ${station.title}!` : `¡Gran trabajo en ${station.title}!`}
            </h3>
            <p className="text-sm text-slate-700 max-w-xl mx-auto">
              {isEn
                ? 'You added key tools for your final product and unlocked the next stage of the mission.'
                : 'Has sumado herramientas clave para tu producto final y ya has desbloqueado la siguiente etapa de la misión.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white border border-emerald-200 p-4 text-center">
              <p className="text-2xl font-display font-extrabold text-emerald-700">
                {firstTrySummaryCount}
              </p>
              <p className="text-xs font-bold text-slate-600 mt-1">
                {isEn ? 'Solved on first try' : 'Logrados a la primera'}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-amber-200 p-4 text-center">
              <p className="text-2xl font-display font-extrabold text-amber-700">
                {scaffoldSummaryCount}
              </p>
              <p className="text-xs font-bold text-slate-600 mt-1">
                {isEn ? 'Solved with Socratic clues' : 'Resueltos con pistas socráticas'}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 text-center">
              <p className="text-2xl font-display font-extrabold text-sky-700">
                {reinforcementQueue.length}
              </p>
              <p className="text-xs font-bold text-slate-600 mt-1">
                {isEn ? 'Reinforcement cases passed' : 'Casos de refuerzo superados'}
                {supportSummaryCount > 0
                  ? isEn
                    ? ' (keep practicing in class)'
                    : ' (seguir practicando en clase)'
                  : ''}
              </p>
            </div>
          </div>

          {/* Reto Estrella (Ampliación DUA / Altas Capacidades) */}
          {station.starReflection && (
            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 flex items-start gap-3">
              <Star className="w-5 h-5 text-indigo-600 fill-amber-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                  {station.starReflection.title}{' '}
                  {isEn
                    ? '(Open reflection / Family Carpool Talk)'
                    : '(Reto abierto para seguir pensando)'}
                </p>
                <p className="text-sm text-indigo-950 mt-1">{station.starReflection.prompt}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onBackToMap}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
            >
              {isEn ? 'Back to map' : 'Volver al mapa'}
            </button>
            {onGoNext && (
              <button
                type="button"
                onClick={onGoNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-display font-bold text-sm shadow-md"
              >
                <span>
                  {isEn ? 'Go to:' : 'Ir a:'}{' '}
                  {nextStationTitle ?? (isEn ? 'Next stage' : 'Siguiente etapa')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
