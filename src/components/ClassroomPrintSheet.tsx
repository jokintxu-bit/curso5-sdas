'use client';

import React from 'react';
import {
  ClassroomResource,
  SdaDefinition,
  SdaExtraPrintable,
} from '@/types/sda';

export interface ClassroomPrintJob {
  sda: SdaDefinition;
  resources: ClassroomResource[];
  extraPrintables: SdaExtraPrintable[];
  includeRubric: boolean;
  includeGlossary: boolean;
  includeTeacherKeys: boolean;
}

export function triggerClassroomPrint() {
  if (typeof window === 'undefined') return;
  document.body.classList.add('printing-classroom-pack');

  const cleanup = () => {
    document.body.classList.remove('printing-classroom-pack');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  window.setTimeout(() => {
    window.print();
    // Fallback por si el navegador no dispara afterprint
    window.setTimeout(cleanup, 1500);
  }, 80);
}

function SheetHeader({
  sda,
  badge,
  title,
  studentLine = true,
}: {
  sda: SdaDefinition;
  badge: string;
  title: string;
  studentLine?: boolean;
}) {
  return (
    <div className="border-b-2 border-slate-800 pb-3 mb-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/asb-logo-azul.png"
            alt="American School of Bilbao"
            className="h-8 w-auto object-contain"
          />
          <div className="border-l border-slate-300 pl-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
              {sda.subject} · {sda.grade} · {sda.code} ({sda.title})
            </p>
            <h1 className="text-lg font-extrabold text-slate-950 leading-tight">
              {title}
            </h1>
          </div>
        </div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded border border-slate-800 text-slate-900 shrink-0">
          {badge}
        </span>
      </div>

      {studentLine && (
        <div className="mt-3 pt-2 border-t border-slate-200 grid grid-cols-12 gap-3 text-[11px] text-slate-700">
          <div className="col-span-6">
            <span className="font-bold">Nombre / Equipo:</span> _______________________________
          </div>
          <div className="col-span-3">
            <span className="font-bold">Curso:</span> ___________
          </div>
          <div className="col-span-3">
            <span className="font-bold">Fecha:</span> ___/___/_____
          </div>
        </div>
      )}
    </div>
  );
}

function WritingLines({ count = 2 }: { count?: number }) {
  return (
    <div className="mt-2 space-y-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="border-b border-slate-400 h-5" />
      ))}
    </div>
  );
}

function ResourcePrintPage({
  sda,
  resource,
  includeTeacherKeys,
}: {
  sda: SdaDefinition;
  resource: ClassroomResource;
  includeTeacherKeys: boolean;
}) {
  return (
    <section className="print-sheet text-slate-900 text-xs leading-relaxed">
      <SheetHeader
        sda={sda}
        badge={resource.sessionBadge}
        title={resource.title}
        studentLine={Boolean(resource.worksheet)}
      />

      {/* Guion / Diálogo modelo */}
      {resource.dialogue && (
        <div className="mb-4 space-y-2.5">
          <div className="rounded border border-slate-300 bg-slate-50 px-3 py-2">
            <p className="font-bold text-slate-900">{resource.dialogue.topic}</p>
            <p className="text-[11px] text-slate-600">{resource.dialogue.setting}</p>
          </div>
          <div className="space-y-2">
            {resource.dialogue.turns.map((turn, idx) => (
              <div
                key={idx}
                className="print-avoid-break rounded border border-slate-300 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="font-extrabold text-slate-950">{turn.speaker}</span>
                  {turn.roleBadge && includeTeacherKeys && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {turn.roleBadge}
                    </span>
                  )}
                </div>
                <p className="text-slate-800">{turn.text}</p>
                {turn.teacherNote && includeTeacherKeys && (
                  <p className="mt-1 text-[10px] italic text-slate-600 border-t border-slate-200 pt-1">
                    Clave docente: {turn.teacherNote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Texto / Reglamento modelo */}
      {resource.readingText && (
        <div className="mb-4 rounded border border-slate-300 p-3 space-y-1.5">
          <p className="font-extrabold text-sm text-slate-950">
            {resource.readingText.headline}
          </p>
          {resource.readingText.body.map((paragraph, idx) => (
            <p key={idx} className="text-slate-800">
              {paragraph}
            </p>
          ))}
          {resource.readingText.sourceNote && (
            <p className="text-[10px] italic text-slate-600 pt-1">
              {resource.readingText.sourceNote}
            </p>
          )}
        </div>
      )}

      {/* Tarjetas recortables */}
      {resource.cards && (
        <div className="mb-4 space-y-2">
          <p className="font-semibold text-slate-700">{resource.cards.instructions}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {resource.cards.items.map((card) => (
              <div
                key={card.id}
                className="print-avoid-break rounded-lg border-2 border-dashed border-slate-500 p-2.5 space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                  <span>{card.tag ?? 'Tarjeta'}</span>
                  {card.category && <span>{card.category}</span>}
                </div>
                <p className="text-xs font-medium text-slate-900">{card.front}</p>
                {card.backHint && includeTeacherKeys && (
                  <p className="text-[10px] italic text-slate-600 border-t border-slate-200 pt-1">
                    Clave: {card.backHint}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Plantilla / Ficha de trabajo */}
      {resource.worksheet && (
        <div className="space-y-3">
          <p className="font-semibold text-slate-800">{resource.worksheet.instructions}</p>

          {resource.worksheet.topicsBank && resource.worksheet.topicsBank.length > 0 && (
            <div className="rounded border border-slate-300 bg-slate-50 p-2.5 space-y-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                Banco de mociones para el sorteo de equipos:
              </p>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                {resource.worksheet.topicsBank.map((topic, idx) => (
                  <li key={idx}>{topic}</li>
                ))}
              </ul>
            </div>
          )}

          {resource.worksheet.sections.map((section, idx) => (
            <div
              key={idx}
              className="print-avoid-break rounded border border-slate-300 p-3 space-y-1.5"
            >
              <p className="font-bold text-slate-950">{section.label}</p>
              {section.hint && (
                <p className="text-[11px] italic text-slate-600">{section.hint}</p>
              )}
              {section.checklist && (
                <ul className="space-y-1.5 pt-1">
                  {section.checklist.map((item, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <span className="inline-block w-3.5 h-3.5 border border-slate-700 rounded-sm shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.lines && section.lines > 0 && <WritingLines count={section.lines} />}
            </div>
          ))}
        </div>
      )}

      {/* Preguntas de apertura en clave docente */}
      {resource.openingQuestions && resource.openingQuestions.length > 0 && includeTeacherKeys && (
        <div className="mt-4 rounded border border-slate-300 bg-slate-50 p-2.5 space-y-1 print-avoid-break">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
            Preguntas de puesta en común (guía docente):
          </p>
          <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
            {resource.openingQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
          {resource.teacherTip && (
            <p className="text-[10px] italic text-slate-600 pt-1">{resource.teacherTip}</p>
          )}
        </div>
      )}

      <p className="mt-4 pt-2 border-t border-slate-200 text-[9px] text-slate-500 flex justify-between">
        <span>American School of Bilbao · Autoría pedagógica: Jokin Bitorika</span>
        <span>{sda.code} · {resource.sessionBadge}</span>
      </p>
    </section>
  );
}

export function ClassroomPrintSheet({ job }: { job: ClassroomPrintJob | null }) {
  if (!job) return null;
  const { sda, resources, extraPrintables, includeRubric, includeGlossary, includeTeacherKeys } =
    job;

  return (
    <div id="classroom-print-root" className="classroom-print-root bg-white text-slate-900">
      {resources.map((res) => (
        <ResourcePrintPage
          key={res.id}
          sda={sda}
          resource={res}
          includeTeacherKeys={includeTeacherKeys}
        />
      ))}

      {extraPrintables.map((extra) => (
        <section
          key={extra.id}
          className="print-sheet text-slate-900 text-xs leading-relaxed"
        >
          <SheetHeader sda={sda} badge={extra.badge} title={extra.title} studentLine />
          <p className="font-semibold text-slate-700 mb-3">{extra.instructions}</p>
          <div className="space-y-3">
            {extra.sections.map((section, idx) => (
              <div
                key={idx}
                className="print-avoid-break rounded border border-slate-300 p-3 space-y-1.5"
              >
                <p className="font-bold text-slate-950">{section.label}</p>
                {section.hint && (
                  <p className="text-[11px] italic text-slate-600">{section.hint}</p>
                )}
                {section.checklist && (
                  <ul className="space-y-1.5 pt-1">
                    {section.checklist.map((item, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <span className="inline-block w-3.5 h-3.5 border border-slate-700 rounded-sm shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.lines && section.lines > 0 && <WritingLines count={section.lines} />}
              </div>
            ))}
          </div>
          <p className="mt-4 pt-2 border-t border-slate-200 text-[9px] text-slate-500 flex justify-between">
            <span>American School of Bilbao · Autoría pedagógica: Jokin Bitorika</span>
            <span>{sda.code} · {extra.badge}</span>
          </p>
        </section>
      ))}

      {includeRubric && (
        <section className="print-sheet text-slate-900 text-xs leading-relaxed">
          <SheetHeader
            sda={sda}
            badge="Rúbrica Oficial · Día 1"
            title={`Rúbrica del Producto Final: ${sda.mission.finalProductTitle}`}
            studentLine={false}
          />
          <p className="text-[11px] text-slate-700 mb-3">
            Se entrega a los equipos desde la Sesión 1 para que sepan exactamente qué se espera en
            cada nivel de desempeño.
          </p>
          <table className="w-full border-collapse border border-slate-400 text-[10px]">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-400 p-2 text-left font-extrabold w-1/5">
                  Dimensión
                </th>
                <th className="border border-slate-400 p-2 text-left font-extrabold w-1/5">
                  1 · En inicio (1–4,9)
                </th>
                <th className="border border-slate-400 p-2 text-left font-extrabold w-1/5">
                  2 · En desarrollo (5–6,4)
                </th>
                <th className="border border-slate-400 p-2 text-left font-extrabold w-1/5">
                  3 · Consolidado (6,5–8,4)
                </th>
                <th className="border border-slate-400 p-2 text-left font-extrabold w-1/5">
                  4 · Avanzado (8,5–10)
                </th>
              </tr>
            </thead>
            <tbody>
              {sda.rubric.map((dim) => (
                <tr key={dim.id} className="print-avoid-break">
                  <td className="border border-slate-400 p-2 font-bold text-slate-900 align-top">
                    {dim.dimension}
                  </td>
                  {dim.levels.map((lv) => (
                    <td key={lv.level} className="border border-slate-400 p-2 align-top">
                      {lv.descriptor}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 pt-2 border-t border-slate-200 text-[9px] text-slate-500 flex justify-between">
            <span>American School of Bilbao · Autoría pedagógica: Jokin Bitorika</span>
            <span>{sda.code} · Rúbrica analítica LOMLOE</span>
          </p>
        </section>
      )}

      {includeGlossary && (
        <section className="print-sheet text-slate-900 text-xs leading-relaxed">
          <SheetHeader
            sda={sda}
            badge="Apoyo Visual DUA"
            title={`Glosario Multilingüe de Aula · ${sda.title}`}
            studentLine={false}
          />
          <div className="grid grid-cols-2 gap-3">
            {sda.glossary.map((item) => (
              <div
                key={item.term}
                className="print-avoid-break rounded border border-slate-300 p-3 space-y-1"
              >
                <p className="font-extrabold text-sm text-slate-950">{item.term}</p>
                <p className="text-slate-800">{item.definition}</p>
                <p className="text-[11px] italic text-slate-700">Ejemplo: {item.example}</p>
                {item.supportNote && (
                  <p className="text-[10px] text-slate-600 border-t border-slate-200 pt-1">
                    {item.supportNote}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-4 pt-2 border-t border-slate-200 text-[9px] text-slate-500 flex justify-between">
            <span>American School of Bilbao · Autoría pedagógica: Jokin Bitorika</span>
            <span>{sda.code} · Glosario DUA (ES/EN/VA/AR)</span>
          </p>
        </section>
      )}
    </div>
  );
}
