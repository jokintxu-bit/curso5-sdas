import {
  ChallengeAttemptRecord,
  CriterionDef,
  SdaDefinition,
  StudentSdaProgress,
} from '@/types/sda';
import { extractCourseCode } from '@/lib/course';

/**
 * Adaptador de persistencia preparado para migrar a Firebase Firestore en Fase 2.
 * La interfaz desacopla por completo los componentes React del mecanismo de almacenamiento.
 */
export interface ProgressRepository {
  load(sdaId: string): StudentSdaProgress;
  save(progress: StudentSdaProgress): void;
  reset(sdaId: string): StudentSdaProgress;
}

const STORAGE_PREFIX = 'edtech_lomloe_sda_progress_v1_';

export function createEmptyProgress(sdaId: string, alias = 'Estudiante'): StudentSdaProgress {
  const now = new Date().toISOString();
  return {
    sdaId,
    studentAlias: alias,
    startedAt: now,
    updatedAt: now,
    unlockedStationIndex: 0,
    completedStationIds: [],
    attempts: {},
    simulatorResult: null,
  };
}

class LocalStorageProgressRepository implements ProgressRepository {
  private key(sdaId: string) {
    return `${STORAGE_PREFIX}${sdaId}`;
  }

  load(sdaId: string): StudentSdaProgress {
    if (typeof window === 'undefined') {
      return createEmptyProgress(sdaId);
    }
    try {
      const raw = window.localStorage.getItem(this.key(sdaId));
      if (!raw) return createEmptyProgress(sdaId);
      const parsed = JSON.parse(raw) as StudentSdaProgress;
      if (!parsed || parsed.sdaId !== sdaId) return createEmptyProgress(sdaId);
      return {
        ...createEmptyProgress(sdaId),
        ...parsed,
        attempts: parsed.attempts ?? {},
        completedStationIds: parsed.completedStationIds ?? [],
      };
    } catch {
      return createEmptyProgress(sdaId);
    }
  }

  save(progress: StudentSdaProgress): void {
    if (typeof window === 'undefined') return;
    try {
      const updated: StudentSdaProgress = {
        ...progress,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(this.key(progress.sdaId), JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  reset(sdaId: string): StudentSdaProgress {
    const fresh = createEmptyProgress(sdaId);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(this.key(sdaId));
      } catch {
        // Ignore
      }
    }
    return fresh;
  }
}

export const progressRepository: ProgressRepository = new LocalStorageProgressRepository();

export type CriterionStatus =
  | 'sin_iniciar'
  | 'consolidado'
  | 'con_andamiaje'
  | 'intervencion';

export interface CriterionAnalytics {
  criterion: CriterionDef;
  totalChallenges: number;
  attemptedCount: number;
  firstTryCount: number;
  withScaffoldingCount: number;
  needsSupportCount: number;
  reinforcementsTriggered: number;
  reinforcementsPassed: number;
  pointsEarned: number;
  maxPoints: number;
  initialRate: number; // % first try out of attempted
  scaffoldingRate: number; // % resolved with scaffolding
  status: CriterionStatus;
  flaggedConcepts: string[];
}

export function computeCriteriaAnalytics(
  sda: SdaDefinition,
  progress: StudentSdaProgress
): CriterionAnalytics[] {
  return sda.criteria.map((criterion) => {
    const relatedChallenges = sda.stations.flatMap((st) =>
      st.challenges.filter((ch) => ch.criterionId === criterion.id)
    );
    const totalChallenges = relatedChallenges.length;
    const maxPoints = relatedChallenges.reduce((sum, ch) => sum + ch.points, 0);

    const records: ChallengeAttemptRecord[] = relatedChallenges
      .map((ch) => progress.attempts[ch.id])
      .filter((r): r is ChallengeAttemptRecord => Boolean(r));

    const attemptedCount = records.length;
    const firstTryCount = records.filter((r) => r.outcome === 'first_try').length;
    const withScaffoldingCount = records.filter((r) => r.outcome === 'with_scaffolding').length;
    const needsSupportCount = records.filter((r) => r.outcome === 'needs_support').length;
    const reinforcementsTriggered = records.filter((r) => r.reinforcementRequired).length;
    const reinforcementsPassed = records.filter(
      (r) => r.reinforcementRequired && r.reinforcementPassed
    ).length;
    const pointsEarned = records.reduce((sum, r) => sum + r.pointsEarned, 0);

    const flaggedConcepts = records
      .filter((r) => r.outcome === 'needs_support' || (r.reinforcementRequired && !r.reinforcementPassed))
      .map((r) => r.conceptLabel);

    const initialRate = attemptedCount > 0 ? Math.round((firstTryCount / attemptedCount) * 100) : 0;
    const scaffoldingRate =
      attemptedCount > 0 ? Math.round((withScaffoldingCount / attemptedCount) * 100) : 0;

    let status: CriterionStatus = 'sin_iniciar';
    if (attemptedCount > 0) {
      if (needsSupportCount > 0 || (reinforcementsTriggered > 0 && reinforcementsPassed < reinforcementsTriggered)) {
        status = 'intervencion';
      } else if (firstTryCount === attemptedCount) {
        status = 'consolidado';
      } else if (firstTryCount / attemptedCount >= 0.65) {
        status = 'consolidado';
      } else {
        status = 'con_andamiaje';
      }
    }

    return {
      criterion,
      totalChallenges,
      attemptedCount,
      firstTryCount,
      withScaffoldingCount,
      needsSupportCount,
      reinforcementsTriggered,
      reinforcementsPassed,
      pointsEarned,
      maxPoints,
      initialRate,
      scaffoldingRate,
      status,
      flaggedConcepts,
    };
  });
}

export function createDemoStudentProgress(sda: SdaDefinition): StudentSdaProgress {
  const now = new Date().toISOString();
  const attempts: Record<string, ChallengeAttemptRecord> = {};

  sda.stations.forEach((station, stIdx) => {
    station.challenges.forEach((ch, chIdx) => {
      // Simular un perfil realista de Educación Primaria:
      // - Estaciones 1, 2 y 6 muy sólidas
      // - Estación 3 (conectores) y Estación 4 (registro) con andamiaje socrático
      // - Un reto en Estación 3 requiere intervención en el aula
      let outcome: ChallengeAttemptRecord['outcome'] = 'first_try';
      let socraticTriggered = false;
      let reinforcementRequired = false;
      let reinforcementPassed = false;
      let pointsEarned = ch.points;

      if (stIdx === 2 && chIdx === 0) {
        outcome = 'needs_support';
        socraticTriggered = true;
        reinforcementRequired = true;
        reinforcementPassed = true;
        pointsEarned = Math.round(ch.points * 0.5);
      } else if ((stIdx === 2 && chIdx === 1) || (stIdx === 3 && chIdx === 0) || (stIdx === 4 && chIdx === 0)) {
        outcome = 'with_scaffolding';
        socraticTriggered = true;
        reinforcementRequired = true;
        reinforcementPassed = true;
        pointsEarned = Math.round(ch.points * 0.75);
      } else if (stIdx === 0 && chIdx === 2) {
        outcome = 'with_scaffolding';
        socraticTriggered = true;
        reinforcementRequired = true;
        reinforcementPassed = true;
        pointsEarned = Math.round(ch.points * 0.75);
      }

      attempts[ch.id] = {
        challengeId: ch.id,
        stationId: station.id,
        criterionId: ch.criterionId,
        oaId: ch.oaId,
        conceptTag: ch.conceptTag,
        conceptLabel: ch.conceptLabel,
        firstTryCorrect: outcome === 'first_try',
        socraticDialogTriggered: socraticTriggered,
        socraticStepsCompleted: socraticTriggered ? ch.socraticTree.length : 0,
        reinforcementRequired,
        reinforcementPassed,
        reinforcementFirstTry: outcome === 'with_scaffolding',
        outcome,
        pointsEarned,
        maxPoints: ch.points,
        timestamp: now,
      };
    });
  });

  const sim = sda.finalSimulator;
  const selections: Record<string, string> = {};
  const dimensionScores: Record<string, number> = {};

  sim.steps.forEach((step, idx) => {
    const targetScore = idx === 1 ? 3 : 4;
    const chosen =
      step.options.find((o) => o.score === targetScore) ??
      step.options.reduce((best, cur) => (cur.score > best.score ? cur : best), step.options[0]);
    if (chosen) {
      selections[step.id] = chosen.id;
      dimensionScores[step.rubricDimensionId] = chosen.score;
    }
  });

  const scoreVals = Object.values(dimensionScores);
  const averageScore =
    scoreVals.length > 0
      ? Number((scoreVals.reduce((sum, v) => sum + v, 0) / scoreVals.length).toFixed(1))
      : 0;

  const dianaRatings: Record<string, number> = {};
  sim.metacognition.dianaAxes.forEach((ax, idx) => {
    dianaRatings[ax.id] = idx === 2 ? 3 : 4;
  });

  const courseCode = extractCourseCode(sda.grade);
  const demoAlias = courseCode
    ? `Lucía M. (Ejemplo ${courseCode}.º)`
    : 'Lucía M. (Ejemplo)';

  return {
    sdaId: sda.id,
    studentAlias: demoAlias,
    startedAt: now,
    updatedAt: now,
    unlockedStationIndex: sda.stations.length,
    completedStationIds: sda.stations.map((s) => s.id),
    attempts,
    simulatorResult: {
      completed: true,
      formatId: sim.formats[0]?.id ?? '',
      topicId: sim.topics[1]?.id ?? sim.topics[0]?.id ?? '',
      selections,
      dimensionScores,
      averageScore,
      dianaRatings,
      exitTicketChoice:
        sim.metacognition.exitTicketChoices[1] ?? sim.metacognition.exitTicketChoices[0] ?? '',
      completedAt: now,
    },
  };
}
