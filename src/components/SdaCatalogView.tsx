'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  FileJson,
  Filter,
  GraduationCap,
  Layers,
  Link2,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { SdaCatalogEntry, StudentSdaProgress } from '@/types/sda';
import {
  DEFAULT_CLASSROOM_COURSES,
  extractCourseCode,
  formatCourseLabel,
  matchesSubjectFilter,
  SubjectFilter,
} from '@/lib/course';
import { DynamicIcon } from './Icons';

interface SdaCatalogViewProps {
  entries: SdaCatalogEntry[];
  progressBySda: Record<string, StudentSdaProgress>;
  selectedCourse: string;
  selectedSubject: SubjectFilter;
  onSelectCourse: (course: string) => void;
  onSelectSubject: (subject: SubjectFilter) => void;
  onSelectSda: (sdaId: string) => void;
}

const ACCENT_STYLES: Record<
  SdaCatalogEntry['accentColor'],
  { border: string; iconBg: string; badge: string; btn: string }
> = {
  amber: {
    border: 'border-amber-300 hover:border-amber-500',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    btn: 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white',
  },
  teal: {
    border: 'border-teal-300 hover:border-teal-500',
    iconBg: 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white',
    badge: 'bg-teal-100 text-teal-900 border-teal-200',
    btn: 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white',
  },
  indigo: {
    border: 'border-indigo-200 hover:border-indigo-400',
    iconBg: 'bg-indigo-100 text-indigo-800',
    badge: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  rose: {
    border: 'border-rose-200 hover:border-rose-400',
    iconBg: 'bg-rose-100 text-rose-800',
    badge: 'bg-rose-50 text-rose-900 border-rose-200',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  emerald: {
    border: 'border-emerald-200 hover:border-emerald-400',
    iconBg: 'bg-emerald-100 text-emerald-800',
    badge: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  sky: {
    border: 'border-sky-200 hover:border-sky-400',
    iconBg: 'bg-sky-100 text-sky-800',
    badge: 'bg-sky-50 text-sky-900 border-sky-200',
    btn: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  purple: {
    border: 'border-purple-200 hover:border-purple-400',
    iconBg: 'bg-purple-100 text-purple-800',
    badge: 'bg-purple-50 text-purple-900 border-purple-200',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
};

export function SdaCatalogView({
  entries,
  progressBySda,
  selectedCourse,
  selectedSubject,
  onSelectCourse,
  onSelectSubject,
  onSelectSda,
}: SdaCatalogViewProps) {
  const [selectedTrimester, setSelectedTrimester] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showHowToAdd, setShowHowToAdd] = useState(false);

  const isEn = selectedSubject === 'ict';
  const lang = isEn ? 'en' : 'es';

  const courseOptions = useMemo(() => {
    const set = new Set<string>(DEFAULT_CLASSROOM_COURSES);
    for (const entry of entries) {
      const code = extractCourseCode(entry.grade);
      if (code) set.add(code);
    }
    if (selectedCourse !== 'all') {
      set.add(selectedCourse);
    }
    return Array.from(set).sort((a, b) => {
      const na = Number(a);
      const nb = Number(b);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
      return a.localeCompare(b, 'es');
    });
  }, [entries, selectedCourse]);

  const subjectEntries = useMemo(
    () => entries.filter((entry) => matchesSubjectFilter(entry.subject, selectedSubject)),
    [entries, selectedSubject]
  );

  const trimesters = useMemo(
    () => Array.from(new Set(subjectEntries.map((e) => e.trimester.split('·')[0].trim()))),
    [subjectEntries]
  );

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subjectEntries.filter((entry) => {
      if (selectedCourse !== 'all') {
        const entryCourse = extractCourseCode(entry.grade);
        if (entryCourse !== selectedCourse) return false;
      }
      if (
        selectedTrimester !== 'all' &&
        !entry.trimester.startsWith(selectedTrimester)
      ) {
        return false;
      }
      if (q) {
        const hay = `${entry.code} ${entry.title} ${entry.subtitle} ${entry.thread} ${entry.subject} ${entry.grade}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [subjectEntries, selectedCourse, selectedTrimester, query]);

  const courseEntries = useMemo(() => {
    if (selectedCourse === 'all') return subjectEntries;
    return subjectEntries.filter((entry) => extractCourseCode(entry.grade) === selectedCourse);
  }, [subjectEntries, selectedCourse]);

  const availableCount = courseEntries.filter((e) => e.status === 'available').length;
  const upcomingCount = courseEntries.length - availableCount;

  function copyLinkToClipboard(relativePath: string, key: string) {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${relativePath}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    } else {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Ignore clipboard fallback errors
      }
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
  }

  function handleCopyCourseLink(courseCode: string) {
    const suffix = selectedSubject !== 'all' ? `&materia=${selectedSubject}` : '';
    copyLinkToClipboard(`/?curso=${encodeURIComponent(courseCode)}${suffix}`, `course:${courseCode}`);
  }

  function handleCopyIctLink() {
    copyLinkToClipboard('/?materia=ict&curso=5', 'ict:5');
  }

  function handleCopyClassroomSdaLink(sdaId: string) {
    copyLinkToClipboard(
      `/?sda=${encodeURIComponent(sdaId)}&modo=aula`,
      `sda:${sdaId}`
    );
  }

  return (
    <div className="space-y-7 pb-12">
      {/* HERO DEL SELECTOR MULTI-SDA */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-parchment-100 via-amber-50/75 to-teal-50/60 p-6 sm:p-8 shadow-journal">
        <div className="absolute -right-14 -top-14 w-60 h-60 rounded-full bg-amber-200/25 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-extrabold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5 text-amber-700" />
                {selectedCourse !== 'all'
                  ? `${isEn ? 'Catalog' : 'Catálogo'} · ${formatCourseLabel(selectedCourse, lang)}`
                  : isEn
                  ? 'ICT & Digital Literacy · IB PYP / LOMLOE'
                  : 'Plataforma Modular LOMLOE'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isEn
                  ? 'Deterministic Socratic Engine · No external AI'
                  : 'Motor Socrático Determinista · Sin IA externa'}
              </span>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 leading-tight">
              {isEn
                ? 'ICT & Digital Literacy Learning Library'
                : 'Biblioteca de Situaciones de Aprendizaje'}
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {isEn
                ? 'Choose today’s Learning Situation. Each mission saves progress locally and supports direct Google Classroom links with zero distractions.'
                : 'Elige la Situación de Aprendizaje que vais a trabajar hoy en clase. Cada aventura guarda su progreso por separado y permite compartir enlaces por curso o en modo aula para Google Classroom sin distracciones.'}
            </p>

            {/* Selector rápido de Materia: Lengua / ICT */}
            <div className="pt-1 flex flex-wrap items-center gap-2" role="group" aria-label={isEn ? 'Subject selector' : 'Selector de materia'}>
              {(
                [
                  { id: 'all', label: isEn ? 'All subjects' : 'Todas las materias' },
                  { id: 'lengua', label: 'Lengua Castellana' },
                  { id: 'ict', label: 'ICT & Digital Literacy (5.º)' },
                ] as const
              ).map((tab) => {
                const active = selectedSubject === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSelectSubject(tab.id);
                      setSelectedTrimester('all');
                      if (tab.id === 'ict' && selectedCourse !== 'all' && selectedCourse !== '5') {
                        onSelectCourse('5');
                      }
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white/90 text-slate-700 border-slate-300 hover:border-amber-400 hover:bg-amber-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white/95 border border-amber-200 p-4 sm:p-5 shadow-sm min-w-[250px] space-y-3">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-center sm:justify-start">
              <Image
                src="/images/asb-logo-color.png"
                alt="American School of Bilbao"
                width={712}
                height={229}
                className="h-10 w-auto object-contain"
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {selectedCourse !== 'all'
                  ? `${isEn ? 'Status' : 'Estado'} · ${formatCourseLabel(selectedCourse, lang)}`
                  : isEn
                  ? 'Catalog status'
                  : 'Estado del catálogo'}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold text-3xl text-amber-700">
                  {availableCount}
                </span>
                <span className="text-sm font-bold text-slate-700">
                  {isEn
                    ? availableCount === 1
                      ? 'active unit ready'
                      : 'active units ready'
                    : availableCount === 1
                    ? 'SdA activa lista para el aula'
                    : 'SdA activas listas'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {isEn
                  ? `+${upcomingCount} planned in the year roadmap`
                  : `+${upcomingCount} planificadas en el hilo conductor del curso`}
              </p>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
              <UserCheck className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>
                {isEn ? 'Teacher design:' : 'Diseño docente:'}{' '}
                <strong className="text-slate-800">Jokin Bitorika</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BARRA DE FILTROS Y BÚSQUEDA */}
      <section
        aria-label={isEn ? 'Learning Situations Filters' : 'Filtros de Situaciones de Aprendizaje'}
        className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Buscador */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search by code (ICT-1, ICT-7...), title, topic or Scratch...'
                  : 'Buscar por código (SA4, SA5...), título, tema o hilo conductor...'
              }
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-parchment-50 text-sm text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none"
            />
          </div>

          {/* Selectores de Curso y Trimestre */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 mr-1">
              <Filter className="w-3.5 h-3.5" />
              {isEn ? 'Filter:' : 'Filtrar:'}
            </div>

            <select
              aria-label={isEn ? 'Filter by grade' : 'Filtrar por curso'}
              value={selectedCourse}
              onChange={(e) => onSelectCourse(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 focus:border-amber-500 focus:outline-none"
            >
              <option value="all">{isEn ? 'All grades' : 'Todos los cursos'}</option>
              {courseOptions.map((courseCode) => (
                <option key={courseCode} value={courseCode}>
                  {formatCourseLabel(courseCode, lang)}
                </option>
              ))}
            </select>

            <select
              aria-label={isEn ? 'Filter by term' : 'Filtrar por trimestre'}
              value={selectedTrimester}
              onChange={(e) => setSelectedTrimester(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 focus:border-amber-500 focus:outline-none"
            >
              <option value="all">{isEn ? 'All terms' : 'Todos los trimestres'}</option>
              {trimesters.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Enlaces rápidos por curso para Google Classroom */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <strong className="text-slate-800">
                {isEn
                  ? 'Google Classroom quick links:'
                  : 'Enlaces por curso para Google Classroom:'}
              </strong>{' '}
              {isEn
                ? 'open the catalog filtered for your class.'
                : 'abren el catálogo filtrado al grupo correspondiente.'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isEn ? (
              <button
                type="button"
                onClick={handleCopyIctLink}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  copiedKey === 'ict:5'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-900 hover:border-amber-300'
                }`}
              >
                {copiedKey === 'ict:5' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied (/?materia=ict&amp;curso=5)</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Grade 5 · ICT (/?materia=ict&amp;curso=5)</span>
                  </>
                )}
              </button>
            ) : (
              courseOptions.map((courseCode) => {
                const key = `course:${courseCode}`;
                const isCopied = copiedKey === key;
                return (
                  <button
                    key={courseCode}
                    type="button"
                    onClick={() => handleCopyCourseLink(courseCode)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      isCopied
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-900 hover:border-amber-300'
                    }`}
                    title={`Copiar enlace de Google Classroom para ${formatCourseLabel(courseCode)} (/?curso=${courseCode})`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copiado (/?curso={courseCode})</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5" />
                        <span>
                          {formatCourseLabel(courseCode)} (/?curso={courseCode})
                        </span>
                      </>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* TARJETAS DE SITUACIONES DE APRENDIZAJE */}
      <section aria-labelledby="catalog-grid-title" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 id="catalog-grid-title" className="font-display font-extrabold text-xl text-slate-900">
            {isEn ? `Learning Situations (${filteredEntries.length})` : `Situaciones de Aprendizaje (${filteredEntries.length})`}
          </h3>
          {(selectedCourse !== 'all' ||
            selectedTrimester !== 'all' ||
            selectedSubject !== 'all' ||
            query.trim() !== '') && (
            <button
              type="button"
              onClick={() => {
                onSelectCourse('all');
                onSelectSubject('all');
                setSelectedTrimester('all');
                setQuery('');
              }}
              className="text-xs font-bold text-amber-700 hover:text-amber-900 underline"
            >
              {isEn ? 'Clear filters' : 'Limpiar filtros'}
            </button>
          )}
        </div>

        {filteredEntries.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-700">
              {isEn
                ? 'No Learning Situations found with the current filters.'
                : selectedCourse !== 'all'
                ? `No hay Situaciones de Aprendizaje disponibles todavía para ${formatCourseLabel(selectedCourse)} con los filtros actuales.`
                : 'No se encontró ninguna Situación de Aprendizaje con los filtros actuales.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCourse('all');
                onSelectSubject('all');
                setSelectedTrimester('all');
                setQuery('');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition-colors"
            >
              {isEn ? 'Show all Learning Situations' : 'Ver todas las Situaciones de Aprendizaje'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEntries.map((entry) => {
              const palette = ACCENT_STYLES[entry.accentColor] ?? ACCENT_STYLES.amber;
              const isAvailable = entry.status === 'available' && entry.sda;
              const prog = progressBySda[entry.id];
              const totalStations = entry.sda?.stations.length ?? 0;
              const completedStations = prog?.completedStationIds.length ?? 0;
              const simDone = Boolean(prog?.simulatorResult?.completed);
              const totalPoints = prog
                ? Object.values(prog.attempts).reduce((sum, a) => sum + a.pointsEarned, 0)
                : 0;
              const percent =
                totalStations > 0
                  ? Math.round(((completedStations + (simDone ? 1 : 0)) / (totalStations + 1)) * 100)
                  : 0;

              const entryIsEn = isEn || entry.subject.toLowerCase().includes('ict');
              return (
                <article
                  key={entry.id}
                  className={`rounded-3xl border-2 p-5 sm:p-6 flex flex-col justify-between transition-all ${
                    isAvailable
                      ? `bg-white ${palette.border} shadow-card hover:shadow-journal`
                      : 'bg-slate-50/90 border-dashed border-slate-300 opacity-85'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Cabecera tarjeta */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                          isAvailable ? palette.iconBg : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        <DynamicIcon name={entry.icon} className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            isAvailable
                              ? palette.badge
                              : 'bg-slate-200 text-slate-600 border-slate-300'
                          }`}
                        >
                          {entry.code}
                        </span>
                        {isAvailable ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {entryIsEn ? 'Available' : 'Disponible'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            {entryIsEn ? 'Coming soon' : 'Próximamente'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Título y descripción */}
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">
                        {entry.subject} · {entry.trimester}
                      </p>
                      <h4 className="font-display font-extrabold text-xl text-slate-900 mt-0.5 leading-snug">
                        {entry.title}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {entry.subtitle}
                      </p>
                    </div>

                    {/* Etiquetas de curso e hilo */}
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {entry.grade}
                      </span>
                      {isAvailable && entry.sda && (
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                          {entryIsEn
                            ? `${entry.sda.stations.length} stations + Final Studio`
                            : `${entry.sda.stations.length} estaciones + Simulador`}
                        </span>
                      )}
                    </div>

                    {/* Progreso en localStorage si está activa */}
                    {isAvailable && (
                      <div className="rounded-2xl bg-parchment-50 border border-amber-200/80 p-3 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                          <span className="inline-flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                            {completedStations}/{totalStations} {entryIsEn ? 'stations' : 'estaciones'} · {totalPoints} pts
                          </span>
                          <span className="text-amber-800">{percent}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-amber-100 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all"
                            style={{ width: `${Math.max(percent, 3)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    {isAvailable ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onSelectSda(entry.id)}
                          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-sm shadow-sm transition-all ${palette.btn}`}
                        >
                          <Compass className="w-4 h-4" />
                          <span>
                            {completedStations > 0
                              ? entryIsEn
                                ? 'Continue mission'
                                : 'Continuar misión'
                              : entryIsEn
                              ? 'Open Learning Situation'
                              : 'Abrir Situación de Aprendizaje'}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyClassroomSdaLink(entry.id)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                            copiedKey === `sda:${entry.id}`
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'text-slate-600 bg-slate-100 hover:bg-amber-50 hover:text-amber-900'
                          }`}
                          title={`Copiar enlace para Google Classroom (/?sda=${entry.id}&modo=aula)`}
                        >
                          {copiedKey === `sda:${entry.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>
                                {entryIsEn ? 'Copied' : 'Copiado'} (/?sda={entry.id}&amp;modo=aula)
                              </span>
                            </>
                          ) : (
                            <>
                              <Link2 className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                {entryIsEn ? 'Copy Classroom link' : 'Copiar enlace Classroom'} (/?sda={entry.id}&amp;modo=aula)
                              </span>
                            </>
                          )}
                        </button>
                      </>
                    ) : (
                      <div className="rounded-xl bg-white border border-slate-200 px-3 py-2.5 text-xs text-slate-600 flex items-center gap-2">
                        <FileJson className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>
                          {entryIsEn ? 'Activates automatically with' : 'Se activará automáticamente al añadir'}{' '}
                          <code className="font-mono font-bold text-slate-800">
                            {entry.expectedFile}
                          </code>
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* GUÍA RÁPIDA DOCENTE: CÓMO AÑADIR NUEVAS SDA SIN REESCRIBIR LA APP */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowHowToAdd((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <FileJson className="w-5 h-5 text-teal-700" />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                Arquitectura modular multi-curso preparada para crecer
              </p>
              <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                ¿Cómo añadir nuevas SdA de 3.º, 4.º, 5.º u otra materia sin reescribir la aplicación?
              </h3>
            </div>
          </div>
          {showHowToAdd ? (
            <ChevronUp className="w-5 h-5 text-slate-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500" />
          )}
        </button>

        {showHowToAdd && (
          <div className="px-5 pb-5 border-t border-slate-100 text-xs sm:text-sm text-slate-700 space-y-2.5 pt-4">
            <p>
              <strong>1. Crea el JSON de datos:</strong> guarda el nuevo archivo siguiendo el mismo
              esquema en <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">data/sa6.json</code>{' '}
              (o <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">data/3-sa5.json</code> para 3.º).
            </p>
            <p>
              <strong>2. Regístralo en una línea:</strong> impórtalo en{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">src/lib/sda-registry.ts</code>{' '}
              dentro de <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">SDA_REGISTRY</code>.
              El selector, los filtros por curso/trimestre, el motor socrático, la cola de refuerzo,
              el simulador final y el Panel Docente LOMLOE se generarán solos.
            </p>
            <p>
              <strong>3. Enlaces para Google Classroom:</strong> comparte por curso (
              <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">/?curso=3</code>,{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">/?curso=4</code> o{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">/?curso=5</code>) o por
              SdA en modo aula (
              <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono">/?sda=3-sa4&amp;modo=aula</code>
              ) para abrir directamente la misión del día ocultando el botón «Otras SdA».
            </p>
          </div>
        )}
      </section>

      {/* PIE INSTITUCIONAL: AUTORÍA Y TRANSPARENCIA EN EL USO DE IA */}
      <footer
        aria-label="Autoría institucional y nota de transparencia sobre IA"
        className="rounded-2xl border border-slate-200/90 bg-white/90 px-5 py-5 sm:px-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 shrink-0">
            <Image
              src="/images/asb-logo-azul.png"
              alt="American School of Bilbao"
              width={712}
              height={229}
              className="h-9 sm:h-10 w-auto object-contain opacity-95"
            />
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 md:text-right max-w-2xl">
            <p className="text-slate-800 font-semibold">
              Autoría y dirección pedagógica:{' '}
              <span className="font-bold text-slate-950">Jokin Bitorika</span> · American School of Bilbao
            </p>
            <p className="leading-relaxed">
              <strong className="text-slate-700">Nota de transparencia:</strong> plataforma y recursos
              interactivos desarrollados con apoyo de inteligencia artificial generativa bajo dirección,
              criterio pedagógico y revisión docente. En el aula funciona como entorno determinista, sin
              conexión a IA externa.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
