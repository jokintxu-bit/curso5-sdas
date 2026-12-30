'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  Printer,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { ClassroomResource, SdaDefinition, SdaExtraPrintable } from '@/types/sda';
import { speakDialogue, speakSpanish, stopSpeaking } from '@/lib/speech';
import { ClassroomPrintJob } from './ClassroomPrintSheet';
import { ResourceContentBody } from './ClassroomResourcePanel';

interface ClassroomResourcePackModalProps {
  sda: SdaDefinition;
  open: boolean;
  onClose: () => void;
  onPrintJob: (job: ClassroomPrintJob) => void;
}

type SelectedItem =
  | { type: 'resource'; resource: ClassroomResource }
  | { type: 'extra'; extra: SdaExtraPrintable }
  | { type: 'rubric' }
  | { type: 'glossary' };

export function ClassroomResourcePackModal({
  sda,
  open,
  onClose,
  onPrintJob,
}: ClassroomResourcePackModalProps) {
  const allResources = useMemo(
    () => sda.stations.flatMap((st) => st.classroomResources ?? []),
    [sda]
  );
  const allExtras = useMemo(() => sda.extraPrintables ?? [], [sda]);

  const [selectedKey, setSelectedKey] = useState<string>(() =>
    allResources[0] ? `res:${allResources[0].id}` : 'rubric'
  );
  const [showTeacherKeys, setShowTeacherKeys] = useState(false);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number | null>(null);
  const [isReadingText, setIsReadingText] = useState(false);

  useEffect(() => {
    if (open) {
      setSelectedKey(allResources[0] ? `res:${allResources[0].id}` : 'rubric');
    } else {
      stopSpeaking();
      setActiveTurnIdx(null);
      setIsReadingText(false);
    }
  }, [open, allResources]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  if (!open) return null;

  const selectedItem: SelectedItem = (() => {
    if (selectedKey === 'rubric') return { type: 'rubric' };
    if (selectedKey === 'glossary') return { type: 'glossary' };
    if (selectedKey.startsWith('res:')) {
      const id = selectedKey.slice(4);
      const found = allResources.find((r) => r.id === id);
      if (found) return { type: 'resource', resource: found };
    }
    if (selectedKey.startsWith('extra:')) {
      const id = selectedKey.slice(6);
      const found = allExtras.find((e) => e.id === id);
      if (found) return { type: 'extra', extra: found };
    }
    return allResources[0]
      ? { type: 'resource', resource: allResources[0] }
      : { type: 'rubric' };
  })();

  function handleStopAudio() {
    stopSpeaking();
    setActiveTurnIdx(null);
    setIsReadingText(false);
  }

  function handlePlayResourceAudio(res: ClassroomResource, startIdx = 0) {
    if (res.dialogue) {
      setIsReadingText(false);
      speakDialogue(
        res.dialogue.turns.map((t) => ({
          speaker: t.speaker,
          text: t.text,
          tone: t.tone,
        })),
        (idx) => setActiveTurnIdx(idx),
        startIdx
      );
    } else if (res.readingText) {
      setActiveTurnIdx(null);
      setIsReadingText(true);
      const ok = speakSpanish(
        `${res.readingText.headline}. ${res.readingText.body.join(' ')}`
      );
      if (!ok) setIsReadingText(false);
    }
  }

  function handlePrintSelected() {
    if (selectedItem.type === 'resource') {
      onPrintJob({
        sda,
        resources: [selectedItem.resource],
        extraPrintables: [],
        includeRubric: false,
        includeGlossary: false,
        includeTeacherKeys: showTeacherKeys,
      });
    } else if (selectedItem.type === 'extra') {
      onPrintJob({
        sda,
        resources: [],
        extraPrintables: [selectedItem.extra],
        includeRubric: false,
        includeGlossary: false,
        includeTeacherKeys: showTeacherKeys,
      });
    } else if (selectedItem.type === 'rubric') {
      onPrintJob({
        sda,
        resources: [],
        extraPrintables: [],
        includeRubric: true,
        includeGlossary: false,
        includeTeacherKeys: false,
      });
    } else {
      onPrintJob({
        sda,
        resources: [],
        extraPrintables: [],
        includeRubric: false,
        includeGlossary: true,
        includeTeacherKeys: false,
      });
    }
  }

  function handlePrintFullPack() {
    onPrintJob({
      sda,
      resources: allResources,
      extraPrintables: allExtras,
      includeRubric: true,
      includeGlossary: true,
      includeTeacherKeys: showTeacherKeys,
    });
  }

  const isPlayingAudio = activeTurnIdx !== null || isReadingText;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Caja de Recursos de Aula · ${sda.code}`}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
    >
      <div className="bg-white rounded-3xl max-w-6xl w-full h-[92vh] flex flex-col overflow-hidden shadow-2xl border-2 border-indigo-200">
        {/* Cabecera */}
        <div className="bg-slate-900 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                Caja de Recursos de Aula · {sda.code} · {sda.grade}
              </p>
              <h2 className="font-display font-extrabold text-base sm:text-xl leading-tight">
                {sda.title} — Material completo listo para proyectar e imprimir
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowTeacherKeys((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                showTeacherKeys
                  ? 'bg-amber-400 text-slate-950 border-amber-500'
                  : 'bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-700'
              }`}
              title="Incluir o quitar las claves docentes al visualizar e imprimir"
            >
              {showTeacherKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showTeacherKeys ? 'Claves docentes: SÍ' : 'Claves docentes: NO'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintFullPack}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-extrabold shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Pack Completo ({allResources.length + allExtras.length + 2} hojas)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                handleStopAudio();
                onClose();
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
            >
              <X className="w-4 h-4" />
              <span>Cerrar</span>
            </button>
          </div>
        </div>

        {/* Cuerpo en dos columnas: índice izquierdo + visor derecho */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Índice de documentos */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 overflow-y-auto p-3.5 space-y-4">
            {allResources.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-2">
                  Sesiones y Modelos del Género ({allResources.length})
                </p>
                {allResources.map((res) => {
                  const active = selectedKey === `res:${res.id}`;
                  return (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => {
                        handleStopAudio();
                        setSelectedKey(`res:${res.id}`);
                      }}
                      className={`w-full text-left rounded-xl px-3 py-2.5 border transition-colors ${
                        active
                          ? 'bg-indigo-700 text-white border-indigo-800 shadow-sm'
                          : 'bg-white text-slate-800 border-slate-200 hover:bg-indigo-50'
                      }`}
                    >
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                          active ? 'text-amber-200' : 'text-indigo-700'
                        }`}
                      >
                        {res.sessionBadge}
                      </span>
                      <span className="text-xs font-bold leading-snug block mt-0.5">
                        {res.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {allExtras.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-2">
                  Cierre, DUA y Evaluación ({allExtras.length})
                </p>
                {allExtras.map((extra) => {
                  const active = selectedKey === `extra:${extra.id}`;
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => {
                        handleStopAudio();
                        setSelectedKey(`extra:${extra.id}`);
                      }}
                      className={`w-full text-left rounded-xl px-3 py-2.5 border transition-colors ${
                        active
                          ? 'bg-teal-700 text-white border-teal-800 shadow-sm'
                          : 'bg-white text-slate-800 border-slate-200 hover:bg-teal-50'
                      }`}
                    >
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                          active ? 'text-amber-200' : 'text-teal-700'
                        }`}
                      >
                        {extra.badge}
                      </span>
                      <span className="text-xs font-bold leading-snug block mt-0.5">
                        {extra.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-2">
                Imprescindibles del Día 1
              </p>
              <button
                type="button"
                onClick={() => {
                  handleStopAudio();
                  setSelectedKey('rubric');
                }}
                className={`w-full text-left rounded-xl px-3 py-2.5 border transition-colors flex items-center gap-2.5 ${
                  selectedKey === 'rubric'
                    ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-amber-50'
                }`}
              >
                <Award className="w-4 h-4 shrink-0" />
                <div>
                  <span className="text-xs font-bold block">Rúbrica Oficial (4 niveles)</span>
                  <span
                    className={`text-[10px] block ${
                      selectedKey === 'rubric' ? 'text-amber-100' : 'text-slate-500'
                    }`}
                  >
                    Repartir en Sesión 1 antes de empezar
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleStopAudio();
                  setSelectedKey('glossary');
                }}
                className={`w-full text-left rounded-xl px-3 py-2.5 border transition-colors flex items-center gap-2.5 ${
                  selectedKey === 'glossary'
                    ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-amber-50'
                }`}
              >
                <BookMarked className="w-4 h-4 shrink-0" />
                <div>
                  <span className="text-xs font-bold block">Glosario Multilingüe DUA</span>
                  <span
                    className={`text-[10px] block ${
                      selectedKey === 'glossary' ? 'text-amber-100' : 'text-slate-500'
                    }`}
                  >
                    Apoyo ES / EN / VA / AR para pared o mesa
                  </span>
                </div>
              </button>
            </div>
          </aside>

          {/* Visor de la pieza seleccionada */}
          <div className="lg:col-span-8 overflow-y-auto p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                {selectedItem.type === 'resource' && (
                  <>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                      {selectedItem.resource.sessionBadge}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      {selectedItem.resource.title}
                    </h3>
                  </>
                )}
                {selectedItem.type === 'extra' && (
                  <>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                      {selectedItem.extra.badge}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      {selectedItem.extra.title}
                    </h3>
                  </>
                )}
                {selectedItem.type === 'rubric' && (
                  <>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                      Evaluación · Repartir desde Sesión 1
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      Rúbrica Oficial · {sda.mission.finalProductTitle}
                    </h3>
                  </>
                )}
                {selectedItem.type === 'glossary' && (
                  <>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                      Apoyo Visual DUA · 4 idiomas
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      Glosario Multilingüe · {sda.title}
                    </h3>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {selectedItem.type === 'resource' &&
                  (selectedItem.resource.dialogue || selectedItem.resource.readingText) && (
                    <button
                      type="button"
                      onClick={() =>
                        isPlayingAudio
                          ? handleStopAudio()
                          : handlePlayResourceAudio(selectedItem.resource, 0)
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${
                        isPlayingAudio
                          ? 'bg-rose-600 hover:bg-rose-700 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white'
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
                          <span>Escuchar</span>
                        </>
                      )}
                    </button>
                  )}

                <button
                  type="button"
                  onClick={handlePrintSelected}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir solo esta ficha</span>
                </button>
              </div>
            </div>

            {selectedItem.type === 'resource' && (
              <ResourceContentBody
                resource={selectedItem.resource}
                showTeacherKeys={showTeacherKeys}
                activeTurnIdx={activeTurnIdx}
                onPlayTurnFrom={(idx) => handlePlayResourceAudio(selectedItem.resource, idx)}
              />
            )}

            {selectedItem.type === 'extra' && (
              <div className="space-y-4">
                <p className="text-sm text-slate-700">{selectedItem.extra.subtitle}</p>
                <div className="rounded-2xl bg-parchment-50 border border-slate-200 p-4 space-y-3">
                  <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-teal-700" />
                    {selectedItem.extra.instructions}
                  </p>
                  {selectedItem.extra.sections.map((section, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1.5"
                    >
                      <p className="text-sm font-bold text-slate-900">{section.label}</p>
                      {section.hint && (
                        <p className="text-xs italic text-slate-600">{section.hint}</p>
                      )}
                      {section.checklist && (
                        <ul className="space-y-1.5 pt-1 text-xs text-slate-800">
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

            {selectedItem.type === 'rubric' && (
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800">
                      <th className="p-2.5 border border-slate-200 text-left font-extrabold">
                        Dimensión
                      </th>
                      <th className="p-2.5 border border-slate-200 text-left font-extrabold">
                        1 · En inicio
                      </th>
                      <th className="p-2.5 border border-slate-200 text-left font-extrabold">
                        2 · En desarrollo
                      </th>
                      <th className="p-2.5 border border-slate-200 text-left font-extrabold">
                        3 · Consolidado
                      </th>
                      <th className="p-2.5 border border-slate-200 text-left font-extrabold">
                        4 · Avanzado
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sda.rubric.map((dim) => (
                      <tr key={dim.id} className="hover:bg-slate-50">
                        <td className="p-2.5 border border-slate-200 font-bold text-slate-900 align-top">
                          {dim.dimension}
                        </td>
                        {dim.levels.map((lv) => (
                          <td
                            key={lv.level}
                            className="p-2.5 border border-slate-200 text-slate-700 align-top"
                          >
                            {lv.descriptor}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selectedItem.type === 'glossary' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sda.glossary.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                  >
                    <p className="font-display font-extrabold text-slate-900 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                      {item.term}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">{item.definition}</p>
                    <p className="text-xs italic text-slate-600">Ej.: {item.example}</p>
                    {item.supportNote && (
                      <p className="text-[11px] font-semibold text-teal-800 pt-1 border-t border-slate-200">
                        {item.supportNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
