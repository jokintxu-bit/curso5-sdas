'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  FlaskConical,
  GraduationCap,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { SdaDefinition, StudentSdaProgress } from '@/types/sda';
import { UiLang } from '@/lib/course';
import { computeCriteriaAnalytics, CriterionStatus } from '@/lib/storage';

interface TeacherPanelProps {
  sda: SdaDefinition;
  progress: StudentSdaProgress;
  lang?: UiLang;
  onLoadDemo: () => void;
  onResetProgress: () => void;
  onBackToMap: () => void;
}

const TEACHER_PIN = '2026';

function StatusBadge({ status, lang = 'es' }: { status: CriterionStatus; lang?: UiLang }) {
  const isEn = lang === 'en';
  switch (status) {
    case 'consolidado':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isEn ? 'Consolidated' : 'Consolidado'}
        </span>
      );
    case 'con_andamiaje':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          {isEn ? 'With scaffolding' : 'Logro con andamiaje'}
        </span>
      );
    case 'intervencion':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900 border border-rose-300">
          <AlertTriangle className="w-3.5 h-3.5" />
          {isEn ? 'Needs intervention' : 'Intervención en aula'}
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          {isEn ? 'No evidence yet' : 'Sin evidencias aún'}
        </span>
      );
  }
}

export function TeacherPanel({
  sda,
  progress,
  lang = 'es',
  onLoadDemo,
  onResetProgress,
  onBackToMap,
}: TeacherPanelProps) {
  const isEn = lang === 'en';
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const analytics = computeCriteriaAnalytics(sda, progress);
  const consolidatedCount = analytics.filter((a) => a.status === 'consolidado').length;
  const scaffoldingCount = analytics.filter((a) => a.status === 'con_andamiaje').length;
  const interventionCount = analytics.filter((a) => a.status === 'intervencion').length;
  const totalAttempts = Object.keys(progress.attempts).length;
  const totalChallenges = sda.stations.reduce((sum, s) => sum + s.challenges.length, 0);

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pinInput.trim() === TEACHER_PIN) {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  }

  function handleExportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      sdaCode: sda.code,
      sdaTitle: sda.title,
      studentAlias: progress.studentAlias,
      criteriaSummary: analytics.map((a) => ({
        criterionId: a.criterion.id,
        competencyId: a.criterion.competencyId,
        oaId: a.criterion.oaId,
        saberBasico: a.criterion.saberBasico,
        firstTryCount: a.firstTryCount,
        withScaffoldingCount: a.withScaffoldingCount,
        needsSupportCount: a.needsSupportCount,
        status: a.status,
      })),
      simulatorResult: progress.simulatorResult,
      rawAttempts: progress.attempts,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `seguimiento-lomloe-${sda.code.toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto my-10 rounded-3xl bg-white border-2 border-slate-200 p-6 sm:p-8 shadow-card space-y-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Back to classroom' : 'Volver al aula'}
          </button>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            {isEn ? 'Protected view' : 'Vista protegida'}
          </span>
        </div>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-900 text-white flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="font-display font-extrabold text-xl text-slate-900">
            {isEn ? 'Teacher Panel · LOMLOE & ATL Tracking' : 'Panel Docente · Seguimiento LOMLOE'}
          </h2>
          <p className="text-sm text-slate-600">
            {isEn
              ? 'Enter the teacher access code to review evidence by assessment criteria and key concepts.'
              : 'Introduce el código docente para consultar las evidencias por criterios de evaluación y saberes básicos.'}
          </p>
        </div>

        <form onSubmit={handleUnlock} className="space-y-3">
          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              {isEn ? 'Teacher access code' : 'Código de acceso docente'}
            </span>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError(false);
              }}
              placeholder={isEn ? 'Enter code' : 'Introduce el código'}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold tracking-widest text-slate-900 focus:border-slate-800 focus:ring-2 focus:ring-slate-200 focus:outline-none"
            />
          </label>
          {pinError && (
            <p className="text-xs font-semibold text-rose-700">
              {isEn
                ? 'Incorrect code. Try the demo code shown below.'
                : 'Código incorrecto. Prueba con el código de demostración indicado abajo.'}
            </p>
          )}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
          >
            <Unlock className="w-4 h-4" />
            {isEn ? 'Enter Teacher Panel' : 'Entrar al Panel Docente'}
          </button>
        </form>

        <p className="text-[11px] text-center text-slate-500 bg-slate-50 rounded-xl px-3 py-2 border border-slate-200">
          {isEn ? 'Demo access code:' : 'Código de acceso para evaluación/demo:'}{' '}
          <strong className="text-slate-800">2026</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Cabecera docente */}
      <div className="rounded-3xl bg-slate-900 text-white p-6 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Exit teacher panel' : 'Salir del panel docente'}
          </button>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              {isEn ? 'Deterministic Engine · No external AI' : 'Motor Determinista · Sin IA externa'}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/30">
              <Database className="w-3.5 h-3.5" />
              localStorage (Firebase-ready)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl">
                {isEn
                  ? `LOMLOE & ATL Tracking Notebook · ${sda.code}`
                  : `Cuaderno de Seguimiento LOMLOE · ${sda.code}`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {isEn ? 'Current student:' : 'Alumnado actual:'}{' '}
                <strong className="text-white">{progress.studentAlias}</strong> ·{' '}
                {sda.subject} ({sda.grade})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={onLoadDemo}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              {isEn ? 'Load demo profile' : 'Cargar perfil demo'}
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              {isEn ? 'Export JSON' : 'Exportar JSON'}
            </button>
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-800 text-xs font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isEn ? 'Reset' : 'Reiniciar'}
            </button>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase">
            {isEn ? 'Collected evidence' : 'Evidencias recogidas'}
          </p>
          <p className="font-display font-extrabold text-2xl text-slate-900 mt-1">
            {totalAttempts} / {totalChallenges}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {progress.completedStationIds.length}/{sda.stations.length}{' '}
            {isEn ? 'stations complete' : 'estaciones completas'}
          </p>
        </div>
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 shadow-sm">
          <p className="text-xs font-bold text-emerald-800 uppercase">
            {isEn ? 'Consolidated criteria' : 'Criterios consolidados'}
          </p>
          <p className="font-display font-extrabold text-2xl text-emerald-900 mt-1">
            {consolidatedCount} / {sda.criteria.length}
          </p>
          <p className="text-xs text-emerald-700 mt-0.5">
            {isEn ? 'Strong first-try achievement' : 'Logro directo destacado'}
          </p>
        </div>
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 shadow-sm">
          <p className="text-xs font-bold text-amber-800 uppercase">
            {isEn ? 'With scaffolding' : 'Logro con andamiaje'}
          </p>
          <p className="font-display font-extrabold text-2xl text-amber-900 mt-1">
            {scaffoldingCount}
          </p>
          <p className="text-xs text-amber-700 mt-0.5">
            {isEn ? 'Solved after Socratic clues' : 'Resueltos tras diálogo socrático'}
          </p>
        </div>
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 shadow-sm">
          <p className="text-xs font-bold text-rose-800 uppercase">
            {isEn ? 'Needs intervention' : 'Requieren intervención'}
          </p>
          <p className="font-display font-extrabold text-2xl text-rose-900 mt-1">
            {interventionCount}
          </p>
          <p className="text-xs text-rose-700 mt-0.5">
            {isEn ? 'Priority classroom support' : 'Prioridad de apoyo en el aula'}
          </p>
        </div>
      </div>

      {/* TABLA PRINCIPAL POR CRITERIOS DE EVALUACIÓN Y SABERES BÁSICOS */}
      <section className="rounded-3xl bg-white border-2 border-slate-200 overflow-hidden shadow-card">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-extrabold text-lg text-slate-900">
              {isEn
                ? 'Tracking by Assessment Criteria & Core Knowledge'
                : 'Seguimiento por Criterios de Evaluación LOMLOE y Saberes Básicos'}
            </h3>
            <p className="text-xs text-slate-600">
              {isEn
                ? 'Breakdown between first-try success, Socratic scaffolding, and criteria needing teacher intervention.'
                : 'Desglose directo entre logro inicial (sin ayuda), logro con andamiaje socrático y criterios que requieren intervención docente.'}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-slate-100 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 border-b border-slate-200">
                <th className="p-3.5">{isEn ? 'LO · SC · Criterion' : 'OA · CE · Criterio'}</th>
                <th className="p-3.5">
                  {isEn ? `Core knowledge (${sda.code})` : `Saber básico (${sda.code})`}
                </th>
                <th className="p-3.5 text-center">
                  {isEn ? 'First try' : 'Logro inicial (1.ª)'}
                </th>
                <th className="p-3.5 text-center">
                  {isEn ? 'Socratic clues' : 'Con andamiaje socrático'}
                </th>
                <th className="p-3.5 text-center">
                  {isEn ? 'Reinforcement' : 'Cola refuerzo'}
                </th>
                <th className="p-3.5">{isEn ? 'Status' : 'Estado'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {analytics.map((row) => (
                <tr key={row.criterion.id} className="hover:bg-slate-50/70 align-top">
                  <td className="p-3.5 w-44">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">
                        {row.criterion.oaId}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-900">
                        {row.criterion.competencyId} · {row.criterion.id.split('-')[0]}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {row.criterion.descriptors.map((d) => (
                        <span
                          key={d}
                          className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="p-3.5 max-w-xs">
                    <p className="font-bold text-slate-900 text-xs sm:text-sm">
                      {row.criterion.saberBasico}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{row.criterion.oaTitle}</p>
                    {row.status === 'intervencion' && (
                      <div className="mt-2 rounded-lg bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-950">
                        <strong>
                          {isEn ? 'Classroom guide tip:' : 'Recomendación guía de aula:'}
                        </strong>{' '}
                        {row.criterion.teacherInterventionTip}
                      </div>
                    )}
                    {row.status === 'con_andamiaje' && (
                      <div className="mt-2 rounded-lg bg-amber-50 border border-amber-200 p-2 text-xs text-amber-950">
                        <strong>{isEn ? 'Suggested support:' : 'Apoyo sugerido:'}</strong>{' '}
                        {row.criterion.teacherInterventionTip}
                      </div>
                    )}
                  </td>

                  <td className="p-3.5 text-center">
                    <p className="font-display font-extrabold text-base text-emerald-700">
                      {row.firstTryCount} / {row.totalChallenges}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {row.attemptedCount > 0
                        ? `${row.initialRate}% ${isEn ? 'direct' : 'directos'}`
                        : '—'}
                    </p>
                  </td>

                  <td className="p-3.5 text-center">
                    <p className="font-display font-extrabold text-base text-amber-700">
                      {row.withScaffoldingCount}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {row.needsSupportCount > 0
                        ? `${row.needsSupportCount} ${
                            isEn ? 'persistent difficulty' : 'con dificultad persistente'
                          }`
                        : isEn
                        ? 'After guided clues'
                        : 'Tras pistas guiadas'}
                    </p>
                  </td>

                  <td className="p-3.5 text-center">
                    <p className="font-bold text-xs text-slate-800">
                      {row.reinforcementsTriggered > 0
                        ? `${row.reinforcementsPassed}/${row.reinforcementsTriggered} ${
                            isEn ? 'passed' : 'superados'
                          }`
                        : isEn
                        ? 'Not needed'
                        : 'No requerida'}
                    </p>
                  </td>

                  <td className="p-3.5">
                    <StatusBadge status={row.status} lang={lang} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* RESULTADO DEL PRODUCTO FINAL (SIMULADOR + DIANA) */}
      <section className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-card space-y-4">
        <h3 className="font-display font-extrabold text-lg text-slate-900">
          {isEn
            ? 'Final Product Evidence (Multimodal Studio & Metacognition)'
            : 'Evidencia del Producto Final (Simulador Multimodal y Metacognición)'}
        </h3>
        {progress.simulatorResult?.completed ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {isEn ? 'Analytic Rubric Score (1–4)' : 'Puntuación por Rúbrica Analítica (1–4)'}
              </p>
              {sda.rubric.map((rub) => {
                const sc = progress.simulatorResult?.dimensionScores[rub.id] ?? 0;
                return (
                  <div
                    key={rub.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-semibold text-slate-800">{rub.dimension}</span>
                    <span className="font-extrabold text-teal-800">
                      {isEn ? 'Level' : 'Nivel'} {sc} / 4
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {isEn
                  ? 'Self-Assessment Target & Exit Ticket'
                  : 'Diana de Autoevaluación y Ticket de Salida (Sesión 10)'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {sda.finalSimulator.metacognition.dianaAxes.map((ax) => (
                  <div
                    key={ax.id}
                    className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs"
                  >
                    <p className="text-indigo-900 font-semibold">{ax.label}</p>
                    <p className="font-display font-extrabold text-lg text-indigo-700 mt-0.5">
                      {progress.simulatorResult?.dianaRatings[ax.id] ?? '—'} / 4
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-parchment-100 border border-amber-200 p-3 text-xs text-slate-800">
                <strong>{isEn ? 'Exit ticket:' : 'Ticket de salida:'}</strong> “
                {progress.simulatorResult.exitTicketChoice}”
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-600">
            {isEn
              ? `The student has not completed ${sda.finalSimulator.title} yet.`
              : `El alumno aún no ha completado ${sda.finalSimulator.title}.`}
          </p>
        )}
      </section>
    </div>
  );
}
