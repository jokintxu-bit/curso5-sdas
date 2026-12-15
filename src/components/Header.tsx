'use client';

import React from 'react';
import Image from 'next/image';
import {
  BookMarked,
  Compass,
  Eye,
  GraduationCap,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SdaDefinition, StudentSdaProgress } from '@/types/sda';
import { formatCourseLabel, formatShortGrade } from '@/lib/course';

interface HeaderProps {
  sda: SdaDefinition | null;
  progress: StudentSdaProgress | null;
  activeView: 'catalog' | 'home' | 'station' | 'simulator' | 'teacher';
  easyRead: boolean;
  classroomMode?: boolean;
  activeCourse?: string | null;
  onToggleEasyRead: () => void;
  onOpenGlossary: () => void;
  onGoCatalog: () => void;
  onGoHome: () => void;
  onOpenTeacher: () => void;
}

export function Header({
  sda,
  progress,
  activeView,
  easyRead,
  classroomMode = false,
  activeCourse = null,
  onToggleEasyRead,
  onOpenGlossary,
  onGoCatalog,
  onGoHome,
  onOpenTeacher,
}: HeaderProps) {
  const isCatalog = activeView === 'catalog' || !sda;
  const totalPoints = progress
    ? Object.values(progress.attempts).reduce((sum, a) => sum + a.pointsEarned, 0)
    : 0;
  const completedCount = progress?.completedStationIds.length ?? 0;
  const totalStations = sda?.stations.length ?? 0;

  return (
    <header className="sticky top-0 z-30 border-b border-amber-200/80 bg-parchment-50/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Identidad */}
        <button
          type="button"
          onClick={isCatalog ? onGoCatalog : onGoHome}
          className="flex items-center gap-3 text-left group focus:outline-none"
          aria-label={isCatalog ? 'Catálogo de Situaciones de Aprendizaje' : 'Volver al mapa de la SdA'}
        >
          {isCatalog ? (
            <div className="bg-white border border-slate-200/90 rounded-xl px-2.5 py-1.5 shadow-sm group-hover:border-amber-300 transition-colors shrink-0">
              <Image
                src="/images/asb-logo-color.png"
                alt="American School of Bilbao"
                width={712}
                height={229}
                priority
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <Compass className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                {isCatalog
                  ? activeCourse
                    ? `American School of Bilbao · ${formatCourseLabel(activeCourse)}`
                    : 'American School of Bilbao · LOMLOE'
                  : `${sda.code} · ${formatShortGrade(sda.grade)}`}
              </span>
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3 h-3" />
                Entorno seguro sin IA externa
              </span>
            </div>
            <h1 className="font-display font-extrabold text-slate-900 text-base sm:text-lg leading-tight">
              {isCatalog ? 'Selector de Situaciones de Aprendizaje' : sda.title}
            </h1>
          </div>
        </button>

        {/* Controles y progreso */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Botón volver al Selector Multi-SdA (oculto en modo aula de Google Classroom) */}
          {!isCatalog && !classroomMode && (
            <button
              type="button"
              onClick={onGoCatalog}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-amber-950 bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors"
              title="Cambiar de Situación de Aprendizaje"
            >
              <Layers className="w-4 h-4 text-amber-700" />
              <span>Otras SdA</span>
            </button>
          )}

          {!isCatalog && activeView !== 'home' && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-amber-50 hover:border-amber-300 transition-colors"
            >
              <Home className="w-4 h-4 text-amber-600" />
              <span className="hidden sm:inline">Mapa</span>
            </button>
          )}

          {/* Indicador de progreso (solo dentro de una SdA) */}
          {!isCatalog && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-amber-200 text-xs font-semibold text-amber-950">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>
                {completedCount}/{totalStations} estaciones
              </span>
              <span className="text-amber-300">|</span>
              <span>{totalPoints} pts</span>
            </div>
          )}

          {/* Botón Glosario DUA (dentro de una SdA) */}
          {!isCatalog && (
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 transition-colors"
              title="Abrir glosario visual de apoyo"
            >
              <BookMarked className="w-4 h-4 text-teal-700" />
              <span>Glosario</span>
            </button>
          )}

          {/* Toggle Lectura Fácil DUA */}
          <button
            type="button"
            onClick={onToggleEasyRead}
            aria-pressed={easyRead}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
              easyRead
                ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
            title="Activar apoyo de lectura fácil DUA (mayor espaciado y contraste)"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden md:inline">Lectura fácil</span>
          </button>

          {/* Acceso discreto al Panel Docente (dentro de una SdA) */}
          {!isCatalog && (
            <button
              type="button"
              onClick={onOpenTeacher}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                activeView === 'teacher'
                  ? 'bg-slate-800 text-white border-slate-900'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200 hover:text-slate-900'
              }`}
              title="Panel Docente por Criterios LOMLOE"
            >
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">Docente</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
