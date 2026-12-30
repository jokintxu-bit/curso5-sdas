'use client';

import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  FolderOpen,
  Heart,
  Lock,
  MapPin,
  Play,
  Printer,
  Sparkles,
  Star,
  User,
} from 'lucide-react';
import { SdaDefinition, StudentSdaProgress } from '@/types/sda';
import { UiLang } from '@/lib/course';
import { DynamicIcon } from './Icons';

interface MissionHomeProps {
  sda: SdaDefinition;
  progress: StudentSdaProgress;
  lang?: UiLang;
  onUpdateAlias: (alias: string) => void;
  onSelectStation: (stationId: string) => void;
  onOpenSimulator: () => void;
  onOpenResourcePack: () => void;
}

const ACCENT_MAP = {
  amber: {
    ring: 'border-amber-300 hover:border-amber-500',
    iconBg: 'bg-amber-100 text-amber-800',
    badge: 'bg-amber-100 text-amber-900',
    btn: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  teal: {
    ring: 'border-teal-300 hover:border-teal-500',
    iconBg: 'bg-teal-100 text-teal-800',
    badge: 'bg-teal-100 text-teal-900',
    btn: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  indigo: {
    ring: 'border-indigo-300 hover:border-indigo-500',
    iconBg: 'bg-indigo-100 text-indigo-800',
    badge: 'bg-indigo-100 text-indigo-900',
    btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  rose: {
    ring: 'border-rose-300 hover:border-rose-500',
    iconBg: 'bg-rose-100 text-rose-800',
    badge: 'bg-rose-100 text-rose-900',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  emerald: {
    ring: 'border-emerald-300 hover:border-emerald-500',
    iconBg: 'bg-emerald-100 text-emerald-800',
    badge: 'bg-emerald-100 text-emerald-900',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  sky: {
    ring: 'border-sky-300 hover:border-sky-500',
    iconBg: 'bg-sky-100 text-sky-800',
    badge: 'bg-sky-100 text-sky-900',
    btn: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  purple: {
    ring: 'border-purple-300 hover:border-purple-500',
    iconBg: 'bg-purple-100 text-purple-800',
    badge: 'bg-purple-100 text-purple-900',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
};

export function MissionHome({
  sda,
  progress,
  lang = 'es',
  onUpdateAlias,
  onSelectStation,
  onOpenSimulator,
  onOpenResourcePack,
}: MissionHomeProps) {
  const [showRubric, setShowRubric] = useState(false);
  const isEn = lang === 'en';

  const stationResourcesCount = sda.stations.reduce(
    (sum, st) => sum + (st.classroomResources?.length ?? 0),
    0
  );
  const extraPrintablesCount = sda.extraPrintables?.length ?? 0;
  const totalClassroomSheets = stationResourcesCount + extraPrintablesCount + 2; // + Rúbrica + Glosario

  const allStationsDone = sda.stations.every((s) =>
    progress.completedStationIds.includes(s.id)
  );
  const completedCount = progress.completedStationIds.length;
  const percentComplete = Math.round(
    ((completedCount + (progress.simulatorResult?.completed ? 1 : 0)) /
      (sda.stations.length + 1)) *
      100
  );

  return (
    <div className="space-y-8 pb-12">
      {/* HERO: LA MISIÓN / RETO DE LA SDA */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-parchment-100 via-amber-50/80 to-orange-50/70 p-6 sm:p-8 shadow-journal">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-amber-200/30 blur-2xl pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-extrabold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-amber-700" />
              {sda.mission.badge}
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 leading-tight">
              {sda.mission.headline}
            </h2>

            <p className="text-slate-700 text-base leading-relaxed">
              {sda.mission.contextStory}
            </p>

            {/* Tarjeta del Reto */}
            <div className="rounded-2xl bg-white/95 border-2 border-orange-300 p-4 sm:p-5 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {isEn ? `Your Big Challenge · ${sda.code}` : `Tu gran reto · ${sda.code}`}
              </p>
              <p className="font-display font-bold text-slate-900 text-lg mt-1">
                {sda.mission.challengeQuestion}
              </p>
              <div className="mt-3 pt-3 border-t border-amber-100 flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-slate-700">
                <span className="font-bold text-amber-900 shrink-0">
                  {isEn ? 'Final product:' : 'Producto final:'}
                </span>
                <span>{sda.mission.finalProductDescription}</span>
              </div>
            </div>
          </div>

          {/* Tarjeta lateral: Credencial de Explorador + Pausa Emocional */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl bg-white border border-amber-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <User className="w-4 h-4 text-amber-600" />
                {isEn ? 'Mission Badge' : 'Credencial de la Misión'}
              </div>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  {isEn
                    ? 'Your name or nickname (saved only on this device):'
                    : 'Tu nombre o apodo (se guarda solo en este dispositivo):'}
                </span>
                <input
                  type="text"
                  value={progress.studentAlias}
                  onChange={(e) => onUpdateAlias(e.target.value)}
                  maxLength={32}
                  placeholder={isEn ? 'e.g. Alex, Nora...' : 'Ej. Alex, Nora...'}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-parchment-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none"
                />
              </label>

              {/* Barra de progreso total */}
              <div className="pt-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                  <span>{isEn ? 'Mission progress' : 'Progreso de la misión'}</span>
                  <span className="text-amber-700">{percentComplete}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-amber-100 overflow-hidden border border-amber-200">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${Math.max(percentComplete, 4)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Pausa Emocional de la guía */}
            <div className="rounded-2xl bg-rose-50/90 border border-rose-200 p-4 text-sm text-rose-950">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-700 mb-1">
                <Heart className="w-3.5 h-3.5" />
                {isEn ? `Well-being & Family Note · ${sda.code}` : `Pausa emocional · ${sda.code}`}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">{sda.mission.emotionalPause}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CAJA DE RECURSOS DE AULA E IMPRESIÓN (MODELOS DEL GÉNERO, FICHAS, TARJETAS Y RÚBRICA) */}
      <section className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-white to-sky-50/80 p-5 sm:p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-700 text-white flex items-center justify-center shrink-0 shadow-sm">
            <FolderOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200">
                {isEn
                  ? `Classroom Resource Kit · ${sda.code}`
                  : `Caja de Recursos de Aula · ${sda.code}`}
              </span>
              {stationResourcesCount > 0 && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                  {isEn
                    ? `Full pack ready (${totalClassroomSheets} sheets)`
                    : `Pack completo A1–A10 listo (${totalClassroomSheets} documentos)`}
                </span>
              )}
            </div>
            <h3 className="font-display font-extrabold text-lg text-slate-900 mt-1">
              {stationResourcesCount > 0
                ? isEn
                  ? 'Model texts, audio, cut-out cards, printable worksheets & rubric'
                  : 'Modelos del género, audio, tarjetas recortables, fichas imprimibles y rúbrica'
                : isEn
                ? 'Official rubric and multilingual UDL glossary ready to print'
                : 'Rúbrica oficial y glosario multilingüe DUA listos para imprimir'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 max-w-2xl">
              {stationResourcesCount > 0
                ? isEn
                  ? 'All classroom materials ready to project, listen to, or print cleanly in A4 without leaving the platform.'
                  : 'Todo el material necesario para dar las 10 sesiones sin salir de la plataforma: debate modelo con audio, modo pizarra, cronómetro de turnos, fichas A1–A10, refuerzo, ampliación y prueba breve.'
                : isEn
                ? 'Open the viewer to inspect or print a clean PDF of the final product rubric and multilingual glossary.'
                : 'Abre el visor para consultar o imprimir en PDF limpio la rúbrica oficial del producto final y el glosario multilingüe DUA.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenResourcePack}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-700 hover:bg-indigo-800 text-white font-display font-bold text-sm shadow-sm transition-colors shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>{isEn ? 'Open Resource Kit' : 'Abrir Caja de Recursos'}</span>
        </button>
      </section>

      {/* MAPA VISUAL DE ESTACIONES DE APRENDIZAJE */}
      <section aria-labelledby="map-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {isEn
                ? `Route of ${sda.stations.length} Stations + Final Studio`
                : `Ruta de ${sda.stations.length} Estaciones + Taller Final`}
            </p>
            <h2 id="map-heading" className="font-display font-extrabold text-2xl text-slate-900">
              {isEn ? `Station Map · ${sda.code}` : `Mapa de Estaciones · ${sda.code}`}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            {sda.mission.campBaseNote}
          </p>
        </div>

        {/* Grid de Estaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sda.stations.map((station, index) => {
            const isCompleted = progress.completedStationIds.includes(station.id);
            const isUnlocked = index <= progress.unlockedStationIndex || isCompleted;
            const isCurrent = isUnlocked && !isCompleted;
            const palette = ACCENT_MAP[station.accentColor] ?? ACCENT_MAP.amber;

            const stationAttempts = station.challenges
              .map((c) => progress.attempts[c.id])
              .filter(Boolean);
            const firstTryCount = stationAttempts.filter((a) => a.outcome === 'first_try').length;

            return (
              <div
                key={station.id}
                className={`relative rounded-2xl border-2 p-5 flex flex-col justify-between transition-all ${
                  isCompleted
                    ? 'bg-white border-emerald-300 shadow-card'
                    : isCurrent
                    ? `bg-white ${palette.ring} shadow-journal ring-2 ring-amber-200/70`
                    : 'bg-slate-100/80 border-slate-200 opacity-80'
                }`}
              >
                <div>
                  {/* Cabecera tarjeta estación */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          isCompleted
                            ? 'bg-emerald-100 text-emerald-700'
                            : isUnlocked
                            ? palette.iconBg
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {isUnlocked ? (
                          <DynamicIcon name={station.icon} className="w-5 h-5" />
                        ) : (
                          <Lock className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                          {isEn ? 'Station' : 'Estación'} {station.order} · {station.phase}
                        </span>
                        <h3 className="font-display font-bold text-slate-900 text-base leading-snug">
                          {station.title}
                        </h3>
                      </div>
                    </div>

                    {isCompleted && (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    )}
                  </div>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {station.subtitle}
                  </p>

                  {/* Etiquetas curriculares */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isUnlocked ? palette.badge : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {station.sessionsRef}
                    </span>
                    {station.oaIds.map((oa) => (
                      <span
                        key={oa}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {oa}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pie de tarjeta: estado y acción */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  {isCompleted ? (
                    <div className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                      <span>
                        {firstTryCount}/{station.challenges.length}{' '}
                        {isEn ? 'first try' : 'a la primera'}
                      </span>
                    </div>
                  ) : isCurrent ? (
                    <span className="text-xs font-bold text-amber-700">
                      {station.challenges.length}{' '}
                      {isEn ? 'interactive challenges' : 'retos interactivos'}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-500">
                      {isEn
                        ? `Complete Station ${station.order - 1}`
                        : `Completa la estación ${station.order - 1}`}
                    </span>
                  )}

                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => onSelectStation(station.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shadow-sm transition-colors ${
                        isCompleted
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                          : palette.btn
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      {isCompleted
                        ? isEn
                          ? 'Review'
                          : 'Repasar'
                        : isEn
                        ? 'Explore'
                        : 'Explorar'}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                      <Lock className="w-3.5 h-3.5" />
                      {isEn ? 'Locked' : 'Bloqueada'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* HITO FINAL: SIMULADOR / CONSTRUCTOR DEL PRODUCTO FINAL */}
        <div
          className={`rounded-3xl border-2 p-6 sm:p-7 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-5 ${
            allStationsDone
              ? 'bg-gradient-to-r from-emerald-50 via-teal-50 to-sky-50 border-emerald-400 shadow-journal'
              : 'bg-slate-100/90 border-dashed border-slate-300'
          }`}
        >
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                allStationsDone
                  ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md'
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {allStationsDone ? <Award className="w-7 h-7" /> : <Lock className="w-6 h-6" />}
            </div>
            <div>
              <span
                className={`text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  allStationsDone
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {isEn
                  ? `Final Station · Unit Product (${sda.code})`
                  : `Estación Final · Producto de la SdA (${sda.code})`}
              </span>
              <h3 className="font-display font-extrabold text-xl text-slate-900 mt-1">
                {sda.finalSimulator.title}
              </h3>
              <p className="text-sm text-slate-700 mt-1 max-w-2xl">
                {allStationsDone
                  ? sda.finalSimulator.subtitle
                  : isEn
                  ? `Unlock this studio by completing all ${sda.stations.length} stations to gather every tool for your final product.`
                  : `Desbloquea este taller completando las ${sda.stations.length} estaciones para reunir todas las herramientas de tu producto final.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!allStationsDone}
            onClick={onOpenSimulator}
            className={`px-5 py-3 rounded-xl font-display font-bold text-sm shrink-0 transition-all inline-flex items-center gap-2 ${
              allStationsDone
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {progress.simulatorResult?.completed
              ? isEn
                ? 'View or improve my product'
                : 'Ver o mejorar mi producto'
              : allStationsDone
              ? isEn
                ? 'Open Final Studio'
                : 'Abrir Taller Final'
              : isEn
              ? `${sda.stations.length - completedCount} stations left`
              : `Faltan ${sda.stations.length - completedCount} estaciones`}
          </button>
        </div>
      </section>

      {/* CONSEJO DOCENTE DE LA GUÍA: RÚBRICA VISIBLE DESDE EL DÍA 1 */}
      <section className="rounded-2xl border border-amber-200 bg-white overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowRubric((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-amber-50/60 transition-colors"
        >
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              {isEn
                ? `Transparency from Day 1 · Official Rubric ${sda.code}`
                : `Transparencia desde el primer día · Rúbrica oficial ${sda.code}`}
            </span>
            <h3 className="font-display font-bold text-slate-900 text-base">
              {isEn
                ? `What makes "${sda.mission.finalProductTitle}" reach the Advanced level?`
                : `¿Qué hace que «${sda.mission.finalProductTitle}» alcance el nivel Avanzado?`}
            </h3>
          </div>
          {showRubric ? (
            <ChevronUp className="w-5 h-5 text-slate-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500" />
          )}
        </button>

        {showRubric && (
          <div className="px-5 pb-5 border-t border-amber-100 overflow-x-auto">
            <table className="w-full text-left border-collapse mt-4 min-w-[680px]">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-slate-600 bg-parchment-100">
                  <th className="p-2.5 rounded-tl-lg font-bold">
                    {isEn ? 'Dimension' : 'Dimensión'}
                  </th>
                  <th className="p-2.5 font-bold">
                    {isEn ? '1 · Beginning' : '1 · En inicio'}
                  </th>
                  <th className="p-2.5 font-bold">
                    {isEn ? '2 · Developing' : '2 · En desarrollo'}
                  </th>
                  <th className="p-2.5 font-bold">
                    {isEn ? '3 · Consolidated' : '3 · Consolidado'}
                  </th>
                  <th className="p-2.5 rounded-tr-lg font-bold text-emerald-800">
                    {isEn ? '4 · Advanced' : '4 · Avanzado'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {sda.rubric.map((row) => (
                  <tr key={row.id}>
                    <td className="p-2.5 font-bold text-slate-900 align-top w-40">
                      {row.dimension}
                    </td>
                    {row.levels.map((lvl) => (
                      <td
                        key={lvl.level}
                        className={`p-2.5 align-top ${
                          lvl.level === 4 ? 'bg-emerald-50/50 text-emerald-950 font-medium' : ''
                        }`}
                      >
                        {lvl.descriptor}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
