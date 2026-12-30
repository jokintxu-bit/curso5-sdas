'use client';

import React, { useEffect, useState } from 'react';
import {
  ChallengeAttemptRecord,
  SdaCatalogEntry,
  SimulatorResultRecord,
  StudentSdaProgress,
} from '@/types/sda';
import {
  createDemoStudentProgress,
  createEmptyProgress,
  progressRepository,
} from '@/lib/storage';
import { getSdaById } from '@/lib/sda-registry';
import {
  getSdaLang,
  normalizeCourseParam,
  normalizeSubjectParam,
  SubjectFilter,
} from '@/lib/course';
import { Header } from './Header';
import { GlossaryModal } from './GlossaryModal';
import { SdaCatalogView } from './SdaCatalogView';
import { MissionHome } from './MissionHome';
import { StationWorkspace } from './StationWorkspace';
import { FinalSimulator } from './FinalSimulator';
import { TeacherPanel } from './TeacherPanel';
import {
  ClassroomPrintJob,
  ClassroomPrintSheet,
  triggerClassroomPrint,
} from './ClassroomPrintSheet';
import { ClassroomResourcePackModal } from './ClassroomResourcePackModal';

interface SdaAppShellProps {
  catalogEntries: SdaCatalogEntry[];
}

type AppView = 'catalog' | 'home' | 'station' | 'simulator' | 'teacher';

export function SdaAppShell({ catalogEntries }: SdaAppShellProps) {
  const [selectedSdaId, setSelectedSdaId] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>('all');
  const [classroomMode, setClassroomMode] = useState<boolean>(false);
  const [progressBySda, setProgressBySda] = useState<Record<string, StudentSdaProgress>>({});
  const [hydrated, setHydrated] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('catalog');
  const [activeStationId, setActiveStationId] = useState<string | null>(null);
  const [easyRead, setEasyRead] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [resourcePackOpen, setResourcePackOpen] = useState(false);
  const [printJob, setPrintJob] = useState<ClassroomPrintJob | null>(null);

  function handlePrintJob(job: ClassroomPrintJob) {
    setPrintJob(job);
    triggerClassroomPrint();
  }

  // Hidrata progreso de todas las SdA activas y respeta enlaces de Classroom:
  // /?curso=4, /?curso=5, /?materia=ict&curso=5, /?sda=<id> y /?sda=<id>&modo=aula
  useEffect(() => {
    const map: Record<string, StudentSdaProgress> = {};
    for (const entry of catalogEntries) {
      if (entry.status === 'available') {
        map[entry.id] = progressRepository.load(entry.id);
      }
    }
    setProgressBySda(map);

    const params = new URLSearchParams(window.location.search);
    const sdaParam = params.get('sda');
    const courseParam = normalizeCourseParam(params.get('curso'));
    const subjectParam = normalizeSubjectParam(params.get('materia') ?? params.get('subject'));
    const modoAula = params.get('modo')?.trim().toLowerCase() === 'aula';

    setSelectedCourse(courseParam ?? 'all');
    setSelectedSubject(subjectParam);
    setClassroomMode(modoAula);

    if (sdaParam && getSdaById(sdaParam)) {
      setSelectedSdaId(sdaParam);
      setActiveView('home');
    } else {
      setSelectedSdaId(null);
      setActiveView('catalog');
    }

    setHydrated(true);
  }, [catalogEntries]);

  function syncUrl(options: {
    sdaId: string | null;
    course: string;
    subject: SubjectFilter;
    modoAula: boolean;
  }) {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (options.sdaId) {
      params.set('sda', options.sdaId);
    }
    if (options.subject && options.subject !== 'all') {
      params.set('materia', options.subject);
    }
    if (options.course && options.course !== 'all') {
      params.set('curso', options.course);
    }
    if (options.modoAula) {
      params.set('modo', 'aula');
    }
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `/?${qs}` : '/');
  }

  function handleSelectCourse(course: string) {
    setSelectedCourse(course);
    syncUrl({ sdaId: selectedSdaId, course, subject: selectedSubject, modoAula: classroomMode });
  }

  function handleSelectSubject(subject: SubjectFilter) {
    setSelectedSubject(subject);
    syncUrl({ sdaId: selectedSdaId, course: selectedCourse, subject, modoAula: classroomMode });
  }

  function handleSelectSda(sdaId: string) {
    const sda = getSdaById(sdaId);
    if (!sda) return;
    setSelectedSdaId(sdaId);
    setProgressBySda((prev) => ({
      ...prev,
      [sdaId]: prev[sdaId] ?? progressRepository.load(sdaId),
    }));
    setActiveStationId(null);
    setActiveView('home');
    syncUrl({ sdaId, course: selectedCourse, subject: selectedSubject, modoAula: classroomMode });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleGoCatalog() {
    if (classroomMode) return;
    setSelectedSdaId(null);
    setActiveStationId(null);
    setActiveView('catalog');
    syncUrl({ sdaId: null, course: selectedCourse, subject: selectedSubject, modoAula: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const activeSda = selectedSdaId ? getSdaById(selectedSdaId) : null;
  const activeLang = activeSda ? getSdaLang(activeSda) : selectedSubject === 'ict' ? 'en' : 'es';
  const activeProgress =
    activeSda && progressBySda[activeSda.id]
      ? progressBySda[activeSda.id]
      : activeSda
      ? createEmptyProgress(activeSda.id)
      : null;

  function commitProgress(updater: (prev: StudentSdaProgress) => StudentSdaProgress) {
    if (!activeSda) return;
    const sdaId = activeSda.id;
    setProgressBySda((prevMap) => {
      const current = prevMap[sdaId] ?? createEmptyProgress(sdaId);
      const next = updater(current);
      progressRepository.save(next);
      return { ...prevMap, [sdaId]: next };
    });
  }

  function handleUpdateAlias(alias: string) {
    commitProgress((prev) => ({ ...prev, studentAlias: alias }));
  }

  function handleRecordAttempt(attempt: ChallengeAttemptRecord) {
    commitProgress((prev) => ({
      ...prev,
      attempts: {
        ...prev.attempts,
        [attempt.challengeId]: attempt,
      },
    }));
  }

  function handleCompleteStation(stationId: string) {
    if (!activeSda) return;
    const idx = activeSda.stations.findIndex((s) => s.id === stationId);
    commitProgress((prev) => {
      const completed = prev.completedStationIds.includes(stationId)
        ? prev.completedStationIds
        : [...prev.completedStationIds, stationId];
      const nextUnlocked = Math.max(prev.unlockedStationIndex, idx + 1);
      return {
        ...prev,
        completedStationIds: completed,
        unlockedStationIndex: nextUnlocked,
      };
    });
  }

  function handleSaveSimulator(result: SimulatorResultRecord) {
    commitProgress((prev) => ({
      ...prev,
      simulatorResult: result,
    }));
  }

  function handleLoadDemo() {
    if (!activeSda) return;
    const demo = createDemoStudentProgress(activeSda);
    progressRepository.save(demo);
    setProgressBySda((prev) => ({ ...prev, [activeSda.id]: demo }));
  }

  function handleResetProgress() {
    if (!activeSda) return;
    const fresh = progressRepository.reset(activeSda.id);
    setProgressBySda((prev) => ({ ...prev, [activeSda.id]: fresh }));
  }

  const activeStation =
    activeSda && activeStationId
      ? activeSda.stations.find((s) => s.id === activeStationId) ?? null
      : null;
  const activeStationIdx =
    activeSda && activeStation
      ? activeSda.stations.findIndex((s) => s.id === activeStation.id)
      : -1;
  const nextStation =
    activeSda && activeStationIdx >= 0 && activeStationIdx < activeSda.stations.length - 1
      ? activeSda.stations[activeStationIdx + 1]
      : null;

  return (
    <>
      <div
        className={`app-screen-shell min-h-screen bg-parchment-50 text-slate-900 transition-all ${
          easyRead ? 'easy-read-mode' : ''
        }`}
      >
        <Header
          sda={activeSda}
          progress={activeProgress}
          activeView={activeView}
          easyRead={easyRead}
          classroomMode={classroomMode}
          activeCourse={selectedCourse !== 'all' ? selectedCourse : null}
          lang={activeLang}
          onToggleEasyRead={() => setEasyRead((v) => !v)}
          onOpenGlossary={() => setGlossaryOpen(true)}
          onGoCatalog={handleGoCatalog}
          onGoHome={() => {
            setActiveView('home');
            setActiveStationId(null);
          }}
          onOpenTeacher={() => setActiveView('teacher')}
        />

        <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-6">
          {!hydrated ? (
            <div className="py-20 text-center text-sm font-semibold text-slate-500">
              {activeLang === 'en'
                ? 'Loading Learning Situations Library...'
                : 'Cargando Biblioteca de Situaciones de Aprendizaje...'}
            </div>
          ) : activeView === 'catalog' || !activeSda || !activeProgress ? (
            <SdaCatalogView
              entries={catalogEntries}
              progressBySda={progressBySda}
              selectedCourse={selectedCourse}
              selectedSubject={selectedSubject}
              onSelectCourse={handleSelectCourse}
              onSelectSubject={handleSelectSubject}
              onSelectSda={handleSelectSda}
            />
          ) : activeView === 'home' ? (
            <MissionHome
              sda={activeSda}
              progress={activeProgress}
              lang={activeLang}
              onUpdateAlias={handleUpdateAlias}
              onSelectStation={(stId) => {
                setActiveStationId(stId);
                setActiveView('station');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenSimulator={() => {
                setActiveView('simulator');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenResourcePack={() => setResourcePackOpen(true)}
            />
          ) : activeView === 'station' && activeStation ? (
            <StationWorkspace
              key={`${activeSda.id}-${activeStation.id}`}
              sda={activeSda}
              station={activeStation}
              lang={activeLang}
              nextStationTitle={
                nextStation
                  ? `${activeLang === 'en' ? 'Station' : 'Estación'} ${nextStation.order}: ${nextStation.title}`
                  : activeSda.finalSimulator.title
              }
              onRecordAttempt={handleRecordAttempt}
              onCompleteStation={handleCompleteStation}
              onPrintJob={handlePrintJob}
              onBackToMap={() => {
                setActiveView('home');
                setActiveStationId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onGoNext={() => {
                if (nextStation) {
                  setActiveStationId(nextStation.id);
                } else {
                  setActiveView('simulator');
                  setActiveStationId(null);
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : activeView === 'simulator' ? (
            <FinalSimulator
              key={activeSda.id}
              sda={activeSda}
              lang={activeLang}
              studentAlias={activeProgress.studentAlias}
              initialResult={activeProgress.simulatorResult}
              onSaveResult={handleSaveSimulator}
              onBackToMap={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <TeacherPanel
              key={activeSda.id}
              sda={activeSda}
              progress={activeProgress}
              lang={activeLang}
              onLoadDemo={handleLoadDemo}
              onResetProgress={handleResetProgress}
              onBackToMap={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </main>

        <footer className="border-t border-amber-200/70 bg-parchment-100/70 py-5 mt-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <p>
              {activeSda ? (
                <>
                  <strong>
                    {activeSda.code} · {activeSda.title}
                  </strong>{' '}
                  — {activeSda.subject} ({activeSda.grade}) ·{' '}
                  {activeLang === 'en' ? 'IB PYP / LOMLOE' : 'Marco LOMLOE'}
                </>
              ) : activeLang === 'en' ? (
                <>
                  <strong>Learning Situations Platform · IB PYP / LOMLOE</strong> — Primary Education
                </>
              ) : (
                <>
                  <strong>Plataforma de Situaciones de Aprendizaje · LOMLOE</strong> — Educación
                  Primaria
                </>
              )}
            </p>
            <p>
              {activeLang === 'en'
                ? 'Deterministic Socratic Engine · 100% free of live generative AI · Local data'
                : 'Motor Socrático Determinista · 100% libre de IA generativa en tiempo real · Datos locales'}
            </p>
          </div>
        </footer>

        {activeSda && (
          <GlossaryModal
            open={glossaryOpen}
            items={activeSda.glossary}
            lang={activeLang}
            onClose={() => setGlossaryOpen(false)}
          />
        )}

        {activeSda && (
          <ClassroomResourcePackModal
            sda={activeSda}
            open={resourcePackOpen}
            onClose={() => setResourcePackOpen(false)}
            onPrintJob={handlePrintJob}
          />
        )}
      </div>

      {/* Contenedor exclusivo para impresión limpia A4 (oculto en pantalla) */}
      <ClassroomPrintSheet job={printJob} />
    </>
  );
}
