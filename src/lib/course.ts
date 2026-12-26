/**
 * Utilidades para trabajar con cursos de Educación Primaria (multi-curso)
 * y parámetros de enlace de Google Classroom (?curso=3, ?curso=4, ?curso=5, etc.).
 */

export const DEFAULT_CLASSROOM_COURSES = ['3', '4', '5'] as const;

/**
 * Extrae el número de curso desde el texto `grade` de una SdA.
 * Ej.: "5.º de Primaria · Tercer Ciclo" -> "5"
 *      "4.º de Primaria · Segundo Ciclo" -> "4"
 *      "3.º de Primaria · Segundo Ciclo" -> "3"
 */
export function extractCourseCode(grade: string): string | null {
  const match = grade.match(/\d+/);
  return match ? match[0] : null;
}

/**
 * Normaliza el parámetro URL `?curso=...` (acepta "4", "4º", "4.º", "5", etc.).
 */
export function normalizeCourseParam(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || trimmed === 'all' || trimmed === 'todos') return null;
  const match = trimmed.match(/\d+/);
  return match ? match[0] : trimmed;
}

/**
 * Devuelve una etiqueta corta del curso a partir del campo `grade` de la SdA.
 * Ej.: "5.º de Primaria · Tercer Ciclo" -> "5.º de Primaria"
 */
export function formatShortGrade(grade: string): string {
  const short = grade.split('·')[0]?.trim();
  return short || grade;
}

/**
 * Formatea una etiqueta legible a partir de un código de curso ("4" -> "4.º de Primaria").
 */
export function formatCourseLabel(courseCode: string, lang: 'es' | 'en' = 'es'): string {
  if (/^\d+$/.test(courseCode)) {
    if (lang === 'en') {
      return `Grade ${courseCode}`;
    }
    return `${courseCode}.º de Primaria`;
  }
  return courseCode;
}

export type SubjectFilter = 'all' | 'lengua' | 'ict';
export type UiLang = 'es' | 'en';

export function isIctSubject(subject?: string | null): boolean {
  if (!subject) return false;
  return subject.toLowerCase().includes('ict');
}

export function getSdaLang(sda?: { subject?: string | null } | null): UiLang {
  return isIctSubject(sda?.subject) ? 'en' : 'es';
}

export function normalizeSubjectParam(raw: string | null): SubjectFilter {
  if (!raw) return 'all';
  const t = raw.trim().toLowerCase();
  if (t === 'ict' || t === 'digital' || t === 'tech') return 'ict';
  if (t === 'lengua' || t === 'es') return 'lengua';
  return 'all';
}

export function matchesSubjectFilter(entrySubject: string, filter: string): boolean {
  if (!filter || filter === 'all') return true;
  if (filter === 'ict') return isIctSubject(entrySubject);
  if (filter === 'lengua') return !isIctSubject(entrySubject);
  return entrySubject === filter;
}
