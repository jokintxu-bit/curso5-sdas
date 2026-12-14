import sa4Data from '@data/sa4.json';
import sa5Data from '@data/sa5.json';
import { SdaCatalogEntry, SdaDefinition } from '@/types/sda';

/**
 * Registro Modular de Situaciones de Aprendizaje (SdA).
 *
 * Para añadir una nueva SdA en el futuro (sin reescribir ninguna pantalla):
 * 1. Crea el archivo JSON en `data/` (por ejemplo `data/sa6.json`).
 * 2. Impórtalo arriba y añádelo a `SDA_REGISTRY` (p. ej. `'sa6': sa6Data as SdaDefinition`).
 * 3. El selector, los filtros, las estaciones, el simulador y el panel docente la activarán automáticamente.
 */
export const SDA_REGISTRY: Record<string, SdaDefinition> = {
  sa4: sa4Data as SdaDefinition,
  sa5: sa5Data as SdaDefinition,
};

export const DEFAULT_SDA_ID = 'sa4';

/**
 * Hojas de ruta próximas del mismo hilo conductor de la guía SA4
 * («La palabra que explora, reclama y consuela»).
 * Cuando se registre un JSON real con el mismo `id` en `SDA_REGISTRY`,
 * la tarjeta pasa automáticamente a estado `available`.
 */
const ROADMAP_PLACEHOLDERS: Omit<SdaCatalogEntry, 'status' | 'sda'>[] = [
  {
    id: 'sa5',
    code: 'SA5',
    title: 'La palabra que reclama',
    subtitle:
      'Textos formales de ciudadanía: editorial e instancia para proponer mejoras reales en tu entorno.',
    subject: 'Lengua Castellana y Literatura',
    grade: '5.º de Primaria · Tercer Ciclo',
    trimester: '2.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que explora, reclama y consuela',
    sessionsCount: 10,
    icon: 'Feather',
    accentColor: 'teal',
    expectedFile: 'data/sa5.json',
  },
  {
    id: 'sa6',
    code: 'SA6',
    title: 'La palabra que consuela',
    subtitle:
      'Creación poética con función social: ritmo, imágenes y cuidado emocional a través del poema.',
    subject: 'Lengua Castellana y Literatura',
    grade: '5.º de Primaria · Tercer Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que explora, reclama y consuela',
    sessionsCount: 10,
    icon: 'BookOpen',
    accentColor: 'rose',
    expectedFile: 'data/sa6.json',
  },
];

export function getSdaById(id: string): SdaDefinition | null {
  return SDA_REGISTRY[id] ?? null;
}

export function listAvailableSdas(): SdaDefinition[] {
  return Object.values(SDA_REGISTRY);
}

export function listCatalogEntries(): SdaCatalogEntry[] {
  const availableEntries: SdaCatalogEntry[] = Object.entries(SDA_REGISTRY).map(
    ([id, sda]) => ({
      id,
      code: sda.code,
      title: sda.title,
      subtitle: sda.subtitle,
      subject: sda.subject,
      grade: sda.grade,
      trimester: sda.trimester,
      thread: sda.thread,
      sessionsCount: sda.sessionsCount,
      icon: sda.stations[0]?.icon ?? 'Compass',
      accentColor: sda.stations[0]?.accentColor ?? 'amber',
      status: 'available',
      expectedFile: `data/${id}.json`,
      sda,
    })
  );

  const upcomingEntries: SdaCatalogEntry[] = ROADMAP_PLACEHOLDERS.filter(
    (placeholder) => !SDA_REGISTRY[placeholder.id]
  ).map((placeholder) => ({
    ...placeholder,
    status: 'coming_soon',
  }));

  return [...availableEntries, ...upcomingEntries];
}
