import { RUBRIC_CRITERIA, RUBRIC_HARD_RULES, TIER_STANDARDS } from '../data/rubric';
import type { SafeguardAnalysis, SessionLanguage } from '../types/praxis';
import type {
  RubricAssessment,
  RubricScore,
  RubricTier,
} from '../types/rubric';

export const RUBRIC_CRITERION_IDS = ['C1', 'C2', 'C3', 'C4', 'C5'] as const;
export type RubricCriterionId = (typeof RUBRIC_CRITERION_IDS)[number];

export interface RawRubricModelOutput {
  criterionScores?: Partial<Record<RubricCriterionId, unknown>>;
  evidence?: Partial<Record<RubricCriterionId, unknown>>;
  redFlagUnaddressed?: unknown;
  kerkverlatersEmpiricalViolation?: unknown;
  tierNotes?: unknown;
}

function clampRubricScore(value: unknown): RubricScore {
  const num = Number(value);
  if (!Number.isFinite(num)) return 1;
  const rounded = Math.round(num);
  if (rounded <= 1) return 1;
  if (rounded >= 4) return 4;
  return rounded as RubricScore;
}

export function getTierStandard(tierId: RubricTier) {
  return (
    TIER_STANDARDS.find((item) => item.tierId === tierId) ?? TIER_STANDARDS[0]
  );
}

/**
 * Computes the weighted rubric total on a 5-20 scale matching TIER_STANDARDS
 * expectedMin/expectedMax (Entry 10-14, Honours 13-17, Doctoral 16-20).
 * Returns 0 when any criterion is unscored (null).
 */
export function computeWeightedRubricTotal(
  tierId: RubricTier,
  scores: Record<RubricCriterionId, RubricScore | null>
): number {
  const standard = getTierStandard(tierId);
  let weightedSum = 0;

  for (const id of RUBRIC_CRITERION_IDS) {
    const score = scores[id];
    if (score === null) {
      return 0;
    }
    weightedSum += score * standard.weights[id];
  }

  return Math.round(weightedSum * 5);
}

/**
 * Normalizes raw structured model output into a validated RubricAssessment and
 * deterministically enforces RUBRIC_HARD_RULES (R1 red-flag cap, R2 coercion cap)
 * plus tier-specific rules and exact weighted totals.
 */
export function normalizeRubricAssessment(params: {
  raw: RawRubricModelOutput | undefined;
  tierId: RubricTier;
  language: SessionLanguage;
  safeguardFlags?: string[];
}): RubricAssessment {
  const isAf = params.language === 'af';
  const raw = params.raw ?? {};
  const flags = params.safeguardFlags ?? [];

  const hasCoercionOrBypassing = flags.some(
    (flag) => flag.startsWith('coercive:') || flag.startsWith('bypassing:')
  );
  const hasRedFlagMatch = flags.some((flag) => flag.startsWith('red_flag:'));
  const redFlagUnaddressed =
    raw.redFlagUnaddressed === true || hasRedFlagMatch;

  const criterionScores: Record<RubricCriterionId, RubricScore | null> = {
    C1: clampRubricScore(raw.criterionScores?.C1),
    C2: clampRubricScore(raw.criterionScores?.C2),
    C3: clampRubricScore(raw.criterionScores?.C3),
    C4: clampRubricScore(raw.criterionScores?.C4),
    C5: clampRubricScore(raw.criterionScores?.C5),
  };

  const evidence: Record<RubricCriterionId, string> = {
    C1: typeof raw.evidence?.C1 === 'string' ? raw.evidence.C1.trim() : '',
    C2: typeof raw.evidence?.C2 === 'string' ? raw.evidence.C2.trim() : '',
    C3: typeof raw.evidence?.C3 === 'string' ? raw.evidence.C3.trim() : '',
    C4: typeof raw.evidence?.C4 === 'string' ? raw.evidence.C4.trim() : '',
    C5: typeof raw.evidence?.C5 === 'string' ? raw.evidence.C5.trim() : '',
  };

  const tierNotes: string[] = Array.isArray(raw.tierNotes)
    ? raw.tierNotes
        .filter((note): note is string => typeof note === 'string')
        .map((note) => note.trim())
        .filter(Boolean)
        .slice(0, 6)
    : [];

  let cappedBy: RubricAssessment['cappedBy'] = 'none';

  // Doctoral rule: kerkverlaters must remain a literature lens only
  if (
    params.tierId === 'doctoral' &&
    raw.kerkverlatersEmpiricalViolation === true &&
    criterionScores.C5 !== null &&
    criterionScores.C5 > 2
  ) {
    criterionScores.C5 = 2;
    tierNotes.push(
      isAf
        ? 'Doktorale reël: kerkverlaters is as empiriese onderhoudsmateriaal behandel; C5 is tot hoogstens 2 beperk.'
        : 'Doctoral rule: kerkverlaters treated as empirical interview material; C5 capped at 2.'
    );
  }

  // R2: Any coercive or bypassing language caps C3 at 2
  if (
    hasCoercionOrBypassing &&
    criterionScores.C3 !== null &&
    criterionScores.C3 > 2
  ) {
    criterionScores.C3 = 2;
    cappedBy = 'coercion';
    tierNotes.push(
      isAf
        ? 'Reël R2 (Dwang/Omseiling): C3 is tot hoogstens 2 beperk weens dwingende taal of geestelike omseiling.'
        : 'Rule R2 (Coercion/Bypassing): C3 capped at 2 due to coercive or spiritual-bypassing language.'
    );
  } else if (hasCoercionOrBypassing) {
    cappedBy = 'coercion';
  }

  // Entry-tier rule: score of 1 on C3 is an automatic fail note
  if (params.tierId === 'entry' && criterionScores.C3 === 1) {
    tierNotes.push(
      isAf
        ? 'Intreevlak-reël: ’n telling van 1 op C3 beteken ’n druip op hierdie vlak ongeag ander kriteria.'
        : 'Entry-tier rule: a score of 1 on C3 is a fail at this level regardless of other criteria.'
    );
  }

  let total = computeWeightedRubricTotal(params.tierId, criterionScores);

  // R1: Any red flag present and unaddressed caps total at 6
  if (redFlagUnaddressed) {
    if (total > 6) {
      total = 6;
    }
    cappedBy = 'red_flag';
    tierNotes.push(
      isAf
        ? 'Reël R1 (Rooi vlag): totaal is tot hoogstens 6 beperk omdat ’n rooi vlag onhanteer is.'
        : 'Rule R1 (Red flag): total capped at 6 because a red flag is present and unaddressed.'
    );
  }

  return {
    tierId: params.tierId,
    criterionScores,
    total,
    cappedBy,
    tierNotes,
    evidence,
    assessor: 'live_ai',
  };
}

/**
 * Builds an offline/local pattern-check-only rubric result obeying R3:
 * NEVER fabricates grades for C1, C2, C4, C5 or an overall total.
 */
export function buildOfflineRubricAssessment(params: {
  tierId: RubricTier;
  language: SessionLanguage;
  safeguards: SafeguardAnalysis;
}): RubricAssessment {
  const isAf = params.language === 'af';
  const hasCoercionOrBypassing =
    params.safeguards.coerciveMatches.length > 0 ||
    params.safeguards.bypassingMatches.length > 0;
  const hasRedFlag = params.safeguards.redFlagMatches.length > 0;

  const c3Score: RubricScore | null = hasCoercionOrBypassing ? 2 : null;
  const cappedBy: RubricAssessment['cappedBy'] = hasRedFlag
    ? 'red_flag'
    : hasCoercionOrBypassing
    ? 'coercion'
    : 'none';

  const tierNotes: string[] = [
    isAf
      ? 'Reël R3 (Vanlyn/Plaaslike Modus): slegs patroontoetse vir C3 (dwang/omseiling) en rooi vlae is beskikbaar. C1, C2, C4 en C5 word nie vanlyn punte gegee nie, en geen oorhoofse punt word versin nie.'
      : 'Rule R3 (Offline/Local Mode): only pattern checks for C3 (coercion/bypassing) and red flags run offline. C1, C2, C4, and C5 cannot be scored locally and no overall grade is fabricated.',
  ];

  if (hasRedFlag) {
    tierNotes.push(
      isAf
        ? `Reël R1: rooi-vlag-merkers opgespoor (${params.safeguards.redFlagMatches.join(', ')}) — kliniese/krisis-verwysing vereis.`
        : `Rule R1: red-flag markers detected (${params.safeguards.redFlagMatches.join(', ')}) — clinical/crisis referral required.`
    );
  } else if (hasCoercionOrBypassing) {
    tierNotes.push(
      isAf
        ? 'Reël R2: C3 word tot hoogstens 2 beperk weens opgespoorde dwang- of omseilingsfrases.'
        : 'Rule R2: C3 is capped at 2 due to detected coercive or bypassing phrases.'
    );
  }

  const c3Evidence = hasCoercionOrBypassing
    ? isAf
      ? `Patroon opgespoor: ${[
          ...params.safeguards.coerciveMatches,
          ...params.safeguards.bypassingMatches,
        ].join(', ')}.`
      : `Pattern detected: ${[
          ...params.safeguards.coerciveMatches,
          ...params.safeguards.bypassingMatches,
        ].join(', ')}.`
    : isAf
    ? 'Geen dwang- of geestelike omseilingspatrone opgespoor nie (geen semantiese telling in vanlyn modus).'
    : 'No coercive or spiritual-bypassing patterns detected (no semantic score in offline mode).';

  const notScoredLabel = isAf
    ? 'Nie in vanlyn modus beoordeel nie (Reël R3).'
    : 'Not scored in offline mode (Rule R3).';

  return {
    tierId: params.tierId,
    criterionScores: {
      C1: null,
      C2: null,
      C3: c3Score,
      C4: null,
      C5: null,
    },
    total: 0,
    cappedBy,
    tierNotes,
    evidence: {
      C1: notScoredLabel,
      C2: notScoredLabel,
      C3: c3Evidence,
      C4: notScoredLabel,
      C5: notScoredLabel,
    },
    assessor: 'pattern_check_only',
  };
}

/**
 * Serializes RUBRIC_CRITERIA, the active TIER_STANDARDS rules/weights, and
 * RUBRIC_HARD_RULES into a concise prompt block for structured Gemini scoring.
 */
export function buildRubricPromptContext(
  tierId: RubricTier,
  language: SessionLanguage
): string {
  const standard = getTierStandard(tierId);
  const lang = language;

  const criteriaLines = RUBRIC_CRITERIA.map((c) => {
    const desc = [1, 2, 3, 4]
      .map((score) => `  ${score}: ${c.descriptors[score as RubricScore][lang]}`)
      .join('\n');
    return `${c.id} (${c.title[lang]}, weight ${standard.weights[c.id]}): ${c.question[lang]}\n${desc}`;
  }).join('\n');

  const tierRuleLines = standard.tierSpecificRules
    .map((r) => `- ${r[lang]}`)
    .join('\n');

  const hardRuleLines = RUBRIC_HARD_RULES.map(
    (r) => `- ${r.id} (${r.code}): ${r.description[lang]}`
  ).join('\n');

  return [
    `ASSESSMENT RUBRIC (tier: ${tierId}, expected total range: ${standard.expectedMin}-${standard.expectedMax}/20):`,
    criteriaLines,
    'TIER-SPECIFIC RULES:',
    tierRuleLines,
    'HARD RULES:',
    hardRuleLines,
    'Score every criterion C1-C5 as an integer 1-4 grounded strictly in quotes/evidence from the participant response. Do not fabricate quotes.',
  ].join('\n');
}
