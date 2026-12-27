import ict4Data from '@data/ict-4.json';
import ict6Data from '@data/ict-6.json';
import ict7Data from '@data/ict-7.json';
import ict8Data from '@data/ict-8.json';
import ict9Data from '@data/ict-9.json';
import ict10Data from '@data/ict-10.json';
import ict11Data from '@data/ict-11.json';
import g4Ict1Data from '@data/4-ict-1.json';
import g4Ict2Data from '@data/4-ict-2.json';
import g4Ict3Data from '@data/4-ict-3.json';
import g4Ict4Data from '@data/4-ict-4.json';
import g4Ict5Data from '@data/4-ict-5.json';
import g4Ict6Data from '@data/4-ict-6.json';
import g4Ict7Data from '@data/4-ict-7.json';
import g4Ict8Data from '@data/4-ict-8.json';
import g4Ict9Data from '@data/4-ict-9.json';
import g4Ict10Data from '@data/4-ict-10.json';
import g3Ict1Data from '@data/3-ict-1.json';
import g3Ict2Data from '@data/3-ict-2.json';
import g3Ict3Data from '@data/3-ict-3.json';
import g3Ict4Data from '@data/3-ict-4.json';
import g3Ict5Data from '@data/3-ict-5.json';
import g3Ict6Data from '@data/3-ict-6.json';
import g3Ict7Data from '@data/3-ict-7.json';
import g3Ict8Data from '@data/3-ict-8.json';
import g3Ict9Data from '@data/3-ict-9.json';
import g3Ict10Data from '@data/3-ict-10.json';
import ict5Data from '@data/ict-5.json';
import ict2Data from '@data/ict-2.json';
import ict3Data from '@data/ict-3.json';
import ict1Data from '@data/ict-1.json';
import sa1Data from '@data/sa1.json';
import sa2Data from '@data/sa2.json';
import sa3Data from '@data/sa3.json';
import sa4Data from '@data/sa4.json';
import sa5Data from '@data/sa5.json';
import sa6Data from '@data/sa6.json';
import sa7Data from '@data/sa7.json';
import sa8Data from '@data/sa8.json';
import sa9Data from '@data/sa9.json';
import sa1CuartoData from '@data/4-sa1.json';
import sa2CuartoData from '@data/4-sa2.json';
import sa3CuartoData from '@data/4-sa3.json';
import sa4CuartoData from '@data/4-sa4.json';
import sa5CuartoData from '@data/4-sa5.json';
import sa6CuartoData from '@data/4-sa6.json';
import sa7CuartoData from '@data/4-sa7.json';
import sa8CuartoData from '@data/4-sa8.json';
import sa9CuartoData from '@data/4-sa9.json';
import sa1TerceroData from '@data/3-sa1.json';
import sa2TerceroData from '@data/3-sa2.json';
import sa3TerceroData from '@data/3-sa3.json';
import sa4TerceroData from '@data/3-sa4.json';
import sa5TerceroData from '@data/3-sa5.json';
import sa6TerceroData from '@data/3-sa6.json';
import sa7TerceroData from '@data/3-sa7.json';
import sa8TerceroData from '@data/3-sa8.json';
import sa9TerceroData from '@data/3-sa9.json';
import { SdaCatalogEntry, SdaDefinition } from '@/types/sda';

/**
 * Registro Modular de Situaciones de Aprendizaje (SdA).
 *
 * Para añadir una nueva SdA en el futuro (sin reescribir ninguna pantalla):
 * 1. Crea el archivo JSON en `data/` (por ejemplo `data/3-sa9.json`).
 * 2. Impórtalo arriba y añádelo a `SDA_REGISTRY` (p. ej. `'3-sa9': sa9TerceroData as SdaDefinition`).
 * 3. El selector, los filtros, las estaciones, el simulador y el panel docente la activarán automáticamente.
 */
export const SDA_REGISTRY: Record<string, SdaDefinition> = {
  '3-sa1': sa1TerceroData as SdaDefinition,
  '3-sa2': sa2TerceroData as SdaDefinition,
  '3-sa3': sa3TerceroData as SdaDefinition,
  '3-sa4': sa4TerceroData as SdaDefinition,
  '3-sa5': sa5TerceroData as SdaDefinition,
  '3-sa6': sa6TerceroData as SdaDefinition,
  '3-sa7': sa7TerceroData as SdaDefinition,
  '3-sa8': sa8TerceroData as SdaDefinition,
  '3-sa9': sa9TerceroData as SdaDefinition,
  '4-sa1': sa1CuartoData as SdaDefinition,
  '4-sa2': sa2CuartoData as SdaDefinition,
  '4-sa3': sa3CuartoData as SdaDefinition,
  '4-sa4': sa4CuartoData as SdaDefinition,
  '4-sa5': sa5CuartoData as SdaDefinition,
  '4-sa6': sa6CuartoData as SdaDefinition,
  '4-sa7': sa7CuartoData as SdaDefinition,
  '4-sa8': sa8CuartoData as SdaDefinition,
  '4-sa9': sa9CuartoData as SdaDefinition,
  sa1: sa1Data as SdaDefinition,
  sa2: sa2Data as SdaDefinition,
  sa3: sa3Data as SdaDefinition,
  sa4: sa4Data as SdaDefinition,
  sa5: sa5Data as SdaDefinition,
  sa6: sa6Data as SdaDefinition,
  sa7: sa7Data as SdaDefinition,
  sa8: sa8Data as SdaDefinition,
  sa9: sa9Data as SdaDefinition,
  'ict-1': ict1Data as SdaDefinition,
  'ict-2': ict2Data as SdaDefinition,
  'ict-3': ict3Data as SdaDefinition,
  'ict-4': ict4Data as SdaDefinition,
  'ict-5': ict5Data as SdaDefinition,
  'ict-6': ict6Data as SdaDefinition,
  'ict-7': ict7Data as SdaDefinition,
  'ict-8': ict8Data as SdaDefinition,
  'ict-9': ict9Data as SdaDefinition,
  'ict-10': ict10Data as SdaDefinition,
  'ict-11': ict11Data as SdaDefinition,
  '4-ict-1': g4Ict1Data as SdaDefinition,
  '4-ict-2': g4Ict2Data as SdaDefinition,
  '4-ict-3': g4Ict3Data as SdaDefinition,
  '4-ict-4': g4Ict4Data as SdaDefinition,
  '4-ict-5': g4Ict5Data as SdaDefinition,
  '4-ict-6': g4Ict6Data as SdaDefinition,
  '4-ict-7': g4Ict7Data as SdaDefinition,
  '4-ict-8': g4Ict8Data as SdaDefinition,
  '4-ict-9': g4Ict9Data as SdaDefinition,
  '4-ict-10': g4Ict10Data as SdaDefinition,
  '3-ict-1': g3Ict1Data as SdaDefinition,
  '3-ict-2': g3Ict2Data as SdaDefinition,
  '3-ict-3': g3Ict3Data as SdaDefinition,
  '3-ict-4': g3Ict4Data as SdaDefinition,
  '3-ict-5': g3Ict5Data as SdaDefinition,
  '3-ict-6': g3Ict6Data as SdaDefinition,
  '3-ict-7': g3Ict7Data as SdaDefinition,
  '3-ict-8': g3Ict8Data as SdaDefinition,
  '3-ict-9': g3Ict9Data as SdaDefinition,
  '3-ict-10': g3Ict10Data as SdaDefinition,
};

export const DEFAULT_SDA_ID = 'sa4';

/**
 * Hojas de ruta próximas de los hilos conductores de 3.º, 4.º y 5.º de Primaria.
 * Cuando se registre un JSON real con el mismo `id` en `SDA_REGISTRY`,
 * la tarjeta pasa automáticamente a estado `available`.
 */
const ROADMAP_PLACEHOLDERS: Omit<SdaCatalogEntry, 'status' | 'sda'>[] = [
  {
    id: '3-sa5',
    code: 'SA5',
    title: 'La palabra que convence',
    subtitle:
      'Argumentación oral en el aula: debate respetuoso y decálogo de convivencia con razones claras.',
    subject: 'Lengua Castellana y Literatura',
    grade: '3.º de Primaria · Segundo Ciclo',
    trimester: '2.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que da vida, convence e informa',
    sessionsCount: 10,
    icon: 'Mic',
    accentColor: 'teal',
    expectedFile: 'data/3-sa5.json',
  },
  {
    id: '3-sa6',
    code: 'SA6',
    title: 'La palabra que informa',
    subtitle:
      'Texto informativo veraz: investigación, estructura de la noticia y gala informativa del aula.',
    subject: 'Lengua Castellana y Literatura',
    grade: '3.º de Primaria · Segundo Ciclo',
    trimester: '2.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que da vida, convence e informa',
    sessionsCount: 10,
    icon: 'Newspaper',
    accentColor: 'sky',
    expectedFile: 'data/3-sa6.json',
  },
  {
    id: '3-sa8',
    code: 'SA8',
    title: 'Recomendación literaria',
    subtitle:
      'Compartir lecturas con criterio: ficha de recomendación y gala lectora para contagiar el gusto por leer.',
    subject: 'Lengua Castellana y Literatura',
    grade: '3.º de Primaria · Segundo Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que emociona, comparte y recuerda',
    sessionsCount: 10,
    icon: 'BookOpen',
    accentColor: 'teal',
    expectedFile: 'data/3-sa8.json',
  },
  {
    id: '3-sa9',
    code: 'SA9',
    title: 'Mi biografía escolar',
    subtitle:
      'Escritura autobiográfica y memoria personal para celebrar todo lo vivido y aprendido en 3.º de Primaria.',
    subject: 'Lengua Castellana y Literatura',
    grade: '3.º de Primaria · Segundo Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que emociona, comparte y recuerda',
    sessionsCount: 10,
    icon: 'Feather',
    accentColor: 'rose',
    expectedFile: 'data/3-sa9.json',
  },
  {
    id: '4-sa5',
    code: 'SA5',
    title: 'Opinamos con criterio',
    subtitle:
      'Del debate oral al texto de opinión escrito: reseña y crónica con argumentos razonados.',
    subject: 'Lengua Castellana y Literatura',
    grade: '4.º de Primaria · Segundo Ciclo',
    trimester: '2.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que convence y emociona',
    sessionsCount: 10,
    icon: 'Feather',
    accentColor: 'teal',
    expectedFile: 'data/4-sa5.json',
  },
  {
    id: '4-sa6',
    code: 'SA6',
    title: 'Creamos con belleza',
    subtitle:
      'Creación poética multimodal: caligrama y videopoema para emocionar con el ritmo y la imagen.',
    subject: 'Lengua Castellana y Literatura',
    grade: '4.º de Primaria · Segundo Ciclo',
    trimester: '2.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que convence y emociona',
    sessionsCount: 10,
    icon: 'BookOpen',
    accentColor: 'rose',
    expectedFile: 'data/4-sa6.json',
  },
  {
    id: '4-sa8',
    code: 'SA8',
    title: 'Leer a fondo un personaje',
    subtitle:
      'Comprensión literaria profunda: evolución del personaje, pistas textuales y lectura compartida.',
    subject: 'Lengua Castellana y Literatura',
    grade: '4.º de Primaria · Segundo Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · Dar voz y dar forma',
    sessionsCount: 10,
    icon: 'BookOpen',
    accentColor: 'indigo',
    expectedFile: 'data/4-sa8.json',
  },
  {
    id: '4-sa9',
    code: 'SA9',
    title: 'Microrrelato infográfico',
    subtitle:
      'Escritura de síntesis multimodal que combina precisión literaria e infografía para cerrar el curso.',
    subject: 'Lengua Castellana y Literatura',
    grade: '4.º de Primaria · Segundo Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · Dar voz y dar forma',
    sessionsCount: 10,
    icon: 'Sparkles',
    accentColor: 'emerald',
    expectedFile: 'data/4-sa9.json',
  },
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
    trimester: '2.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · La palabra que explora, reclama y consuela',
    sessionsCount: 10,
    icon: 'BookOpen',
    accentColor: 'rose',
    expectedFile: 'data/sa6.json',
  },
  {
    id: 'sa8',
    code: 'SA8',
    title: 'Investigar a fondo (Reportaje)',
    subtitle:
      'Investigación periodística con contraste riguroso de fuentes y publicación de un reportaje documentado.',
    subject: 'Lengua Castellana y Literatura',
    grade: '5.º de Primaria · Tercer Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · Leer entre líneas y decidir',
    sessionsCount: 10,
    icon: 'Newspaper',
    accentColor: 'teal',
    expectedFile: 'data/sa8.json',
  },
  {
    id: 'sa9',
    code: 'SA9',
    title: 'Historias que hacen pensar',
    subtitle:
      'Creación literaria ética e interactiva: relato ramificado con dilemas morales para cerrar el curso.',
    subject: 'Lengua Castellana y Literatura',
    grade: '5.º de Primaria · Tercer Ciclo',
    trimester: '3.º Trimestre · 10 sesiones',
    thread: 'La vuelta al mundo · Leer entre líneas y decidir',
    sessionsCount: 10,
    icon: 'GitBranch',
    accentColor: 'amber',
    expectedFile: 'data/sa9.json',
  },
  {
    id: 'ict-2',
    code: 'ICT-2',
    title: 'Digital Footprint & Identity',
    subtitle:
      'Challenging stereotypes, avoiding sharenting slip-ups, and reflecting on invisible audiences.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 1 · 6 sessions',
    thread: 'Common Sense Digital Citizenship · Who We Are',
    sessionsCount: 6,
    icon: 'Users',
    accentColor: 'indigo',
    expectedFile: 'data/ict-2.json',
  },
  {
    id: 'ict-3',
    code: 'ICT-3',
    title: 'Cyberbullying & Online Harms',
    subtitle:
      'Recognizing cyberbullying, acting as an upstander (S.T.A.N.D.), and rebuilding trust (M.E.N.D.).',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 1 · 6 sessions',
    thread: 'Common Sense Digital Citizenship · How We Organize Ourselves',
    sessionsCount: 6,
    icon: 'Megaphone',
    accentColor: 'rose',
    expectedFile: 'data/ict-3.json',
  },
  {
    id: 'ict-4',
    code: 'ICT-4',
    title: 'Privacy & Safety',
    subtitle:
      'Stopping hidden tracking, spotting online risks, and building a personal phishing/clickbait checklist.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 1 · 6 sessions',
    thread: 'Common Sense Digital Citizenship · How We Organize Ourselves',
    sessionsCount: 6,
    icon: 'Search',
    accentColor: 'teal',
    expectedFile: 'data/ict-4.json',
  },
  {
    id: 'ict-5',
    code: 'ICT-5',
    title: 'Relationships & Communication',
    subtitle:
      'Friends vs. followers, setting personal boundaries, and writing an assertive role-play script.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 2 · 6 sessions',
    thread: 'Common Sense Digital Citizenship · How We Express Ourselves',
    sessionsCount: 6,
    icon: 'Theater',
    accentColor: 'amber',
    expectedFile: 'data/ict-5.json',
  },
  {
    id: 'ict-6',
    code: 'ICT-6',
    title: 'Information & Media Literacy',
    subtitle:
      'Spotting media influence, remixing responsibly with attribution, and looking beyond headlines.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 2 · 6 sessions',
    thread: 'Common Sense Digital Citizenship · How We Express Ourselves',
    sessionsCount: 6,
    icon: 'Newspaper',
    accentColor: 'sky',
    expectedFile: 'data/ict-6.json',
  },
  {
    id: 'ict-7',
    code: 'ICT-7',
    title: 'Taking a Tour (Experience CS 5.1)',
    subtitle:
      'Become a digital tour guide: build an interactive Scratch quiz with real facts, media, and an optional 3D souvenir.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 2 · 6 sessions',
    thread: 'Experience CS (Raspberry Pi Foundation) · Scratch & 3D',
    sessionsCount: 6,
    icon: 'Globe',
    accentColor: 'emerald',
    expectedFile: 'data/ict-7.json',
  },
  {
    id: 'ict-8',
    code: 'ICT-8',
    title: 'How to Program a Mystery (Experience CS 5.2)',
    subtitle:
      'Plan scenes, characters, and plot twists to code a branching mystery story in Scratch with debugging.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 3 · 6 sessions',
    thread: 'Experience CS (Raspberry Pi Foundation) · Branching Stories',
    sessionsCount: 6,
    icon: 'GitBranch',
    accentColor: 'indigo',
    expectedFile: 'data/ict-8.json',
  },
  {
    id: 'ict-9',
    code: 'ICT-9',
    title: 'What Are the Odds? (Experience CS 5.3)',
    subtitle:
      'Build a yes/no prediction generator in Scratch using lists & randomness, test predictions, and try a LEGO spinner.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 3 · 6 sessions',
    thread: 'Experience CS (Raspberry Pi Foundation) · Data & Probability',
    sessionsCount: 6,
    icon: 'Sparkles',
    accentColor: 'amber',
    expectedFile: 'data/ict-9.json',
  },
  {
    id: 'ict-10',
    code: 'ICT-10',
    title: 'Robots & 3D Makers',
    subtitle:
      'Design a helper robot for our school using LEGO Education WeDo 2.0 sensors/motors and a 3D-printed Tinkercad part.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 3 · 4 sessions',
    thread: 'Maker Lab · LEGO WeDo 2.0 & 3D Printing',
    sessionsCount: 4,
    icon: 'SlidersHorizontal',
    accentColor: 'teal',
    expectedFile: 'data/ict-10.json',
  },
  {
    id: 'ict-11',
    code: 'ICT-11',
    title: 'Digital Portfolio & Final Showcase',
    subtitle:
      'Curate your digital citizenship pledges, Scratch projects, and robot prototype to present to the school community.',
    subject: 'ICT & Digital Literacy',
    grade: '5.º de Primaria · Year 5',
    trimester: 'Term 3 · 6 sessions',
    thread: 'Year 5 Synthesis · Portfolio & Community Showcase',
    sessionsCount: 6,
    icon: 'ClipboardCheck',
    accentColor: 'sky',
    expectedFile: 'data/ict-11.json',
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
