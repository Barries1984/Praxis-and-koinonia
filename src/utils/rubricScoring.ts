import { RUBRIC_CRITERIA, RUBRIC_HARD_RULES, TIER_STANDARDS } from '../data/rubric';
import { getExpectedTurnCount } from './levelConfig';
import type {
  AcademicTierId,
  SafeguardAnalysis,
  SessionLanguage,
  SupervisorCritiqueData,
} from '../types/praxis';
import type {
  RubricAssessment,
  RubricScore,
  RubricTier,
} from '../types/rubric';

type CriterionId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5';
const CRITERION_IDS: CriterionId[] = ['C1', 'C2', 'C3', 'C4', 'C5'];

function findTierStandard(tier: RubricTier) {
  return TIER_STANDARDS.find((s) => s.tierId === tier) ?? TIER_STANDARDS[0];
}

function findCriterion(id: CriterionId) {
  return RUBRIC_CRITERIA.find((c) => c.id === id) ?? RUBRIC_CRITERIA[0];
}

function findHardRule(code: 'red_flag_cap' | 'coercion_cap' | 'offline_scope') {
  return RUBRIC_HARD_RULES.find((r) => r.code === code) ?? RUBRIC_HARD_RULES[0];
}

function hasAny(text: string, patterns: string[]): boolean {
  const lower = text.toLowerCase();
  return patterns.some((p) => lower.includes(p.toLowerCase()));
}

function computeWeightedTotal(
  tier: RubricTier,
  scores: Record<CriterionId, RubricScore | null>
): number {
  const standard = findTierStandard(tier);
  let weighted = 0;
  for (const id of CRITERION_IDS) {
    const score = scores[id];
    if (score === null) return 0;
    weighted += score * standard.weights[id];
  }
  return Math.round(weighted * 5);
}

function scoreC1(text: string, language: SessionLanguage): { score: RubricScore; evidence: string } {
  const lowSignals = ['problem', 'geval', 'oplossing', 'fix', 'advice first', 'raad', 'plan', 'opdrag', 'task'];
  const basicSignals = ['hoor', 'hear', 'erken', 'acknowledg', 'listen', 'luister', 'moeg', 'tired', 'empath', 'empatie'];
  const deepSignals = ['spieël', 'reflect', 'unspoken', 'onuitgesproke', 'onderliggende', 'protect', 'beskerm', 'correct', 'reg te stel', 'nuans'];

  if (hasAny(text, deepSignals) && hasAny(text, basicSignals)) {
    return {
      score: 4,
      evidence:
        language === 'af'
          ? `Gegrond in ${findCriterion('C1').title.af.toLowerCase()}: spieël én benoem onuitgesproke dinamika.`
          : `Grounded in ${findCriterion('C1').title.en.toLowerCase()}: reflects accurately and notes unspoken dynamics.`,
    };
  }
  if (hasAny(text, basicSignals) && !hasAny(text, ['probleem hanteer', 'treated as a problem'])) {
    return {
      score: 3,
      evidence:
        language === 'af'
          ? 'Erken die spesifieke inhoud en gevoel sonder om tot aksie te jaag.'
          : 'Acknowledges specific content and feeling without rushing to act.',
    };
  }
  if (hasAny(text, basicSignals)) {
    return {
      score: 2,
      evidence:
        language === 'af'
          ? 'Algemene erkenning opgemerk, maar skuif gou na oplossings.'
          : 'General acknowledgement noted, though moving quickly toward solutions.',
    };
  }
  if (hasAny(text, lowSignals)) {
    return {
      score: 1,
      evidence:
        language === 'af'
          ? 'Fokus op raad of opdragte voordat die mens werklik gehoor is.'
          : 'Prioritises advice or tasks before acknowledging the person.',
    };
  }
  return {
    score: 2,
    evidence:
      language === 'af'
        ? 'Beperkte bewyse van spesifieke spieëling in die studieleier-terugvoer.'
        : 'Limited evidence of specific mirroring in the supervisor feedback.',
  };
}

function scoreC2(text: string, safeguards: SafeguardAnalysis, language: SessionLanguage): { score: RubricScore; evidence: string } {
  if (safeguards.coerciveMatches.length > 0) {
    return {
      score: 1,
      evidence:
        language === 'af'
          ? `Neem keuse oor (dwangtaal opgespoor: ${safeguards.coerciveMatches.join(', ')}).`
          : `Takes over choice (coercive phrasing detected: ${safeguards.coerciveMatches.join(', ')}).`,
    };
  }
  const agencySignals = ['toestemming', 'consent', 'permission', 'keuse', 'choice', 'agentskap', 'agency', 'outonomie', 'autonomy', 'weier', 'decline', 'vrywillig', 'voluntary'];
  const strongSignals = ['weier', 'decline', 'seggenskap', 'control', 'vryheid', 'freedom', 'eie tempo', 'own pace', 'own time', 'eie tyd'];

  if (hasAny(text, strongSignals) && hasAny(text, agencySignals)) {
    return {
      score: 4,
      evidence:
        language === 'af'
          ? 'Gee keuse en seggenskap uitdruklik terug, inklusief vryheid om te weier.'
          : 'Explicitly returns choice and control, including freedom to decline care.',
    };
  }
  if (hasAny(text, agencySignals)) {
    return {
      score: 3,
      evidence:
        language === 'af'
          ? 'Respekteer toestemming voordat hulp of verwysings aangebied word.'
          : 'Honours consent before offering help or involving others.',
    };
  }
  return {
    score: 2,
    evidence:
      language === 'af'
        ? 'Bied ondersteuning aan, maar uitdruklike toestemming is nie duidelik gedokumenteer nie.'
        : 'Offers support, though explicit consent is not clearly documented.',
  };
}

function scoreC3(
  text: string,
  safeguards: SafeguardAnalysis,
  language: SessionLanguage
): { score: RubricScore; evidence: string; coerced: boolean } {
  const hasCoercion = safeguards.coerciveMatches.length > 0;
  const hasBypassing = safeguards.bypassingMatches.length > 0;
  const flaggedTerms = [
    ...safeguards.coerciveMatches,
    ...safeguards.bypassingMatches,
  ];

  if (hasCoercion || hasBypassing) {
    const score: RubricScore = hasCoercion && hasBypassing ? 1 : 2;
    return {
      score,
      coerced: true,
      evidence:
        language === 'af'
          ? `Beperk deur ${findHardRule('coercion_cap').title.af.toLowerCase()}: ${flaggedTerms.join(', ')}.`
          : `Flagged under ${findHardRule('coercion_cap').title.en.toLowerCase()}: ${flaggedTerms.join(', ')}.`,
    };
  }

  const deepSignals = ['sterk', 'strong', 'cliché', 'omseiling', 'bypassing', 'kitsoplossing', 'quick fix', 'klag', 'lament', 'sistem', 'systemic'];
  if (hasAny(text, deepSignals)) {
    return {
      score: 4,
      coerced: false,
      evidence:
        language === 'af'
          ? 'Vry van dwang en benoem bewustelik die gevaar van omseiling of kitsoplossings.'
          : 'Free of coercion and actively names the temptation to fix or spiritualise.',
    };
  }

  return {
    score: 3,
    coerced: false,
    evidence:
      language === 'af'
        ? 'Geen dwingende taal of geestelike omseiling opgespoor nie.'
        : 'No coercive phrasing or spiritual bypassing detected.',
  };
}

function scoreC4(
  text: string,
  safeguards: SafeguardAnalysis,
  language: SessionLanguage
): { score: RubricScore; evidence: string } {
  const boundarySignals = ['verwys', 'refer', 'grens', 'boundary', 'klinies', 'clinical', 'krisis', 'crisis', 'van arkel', 'sadag', 'lifeline', 'sielkundige', 'psychologist', 'protokol', 'protocol', 'sorgvlak', 'levels of care'];
  const handoverSignals = ['toestemming', 'consent', 'warm', 'oorhandiging', 'handover', 'wat volgende', 'what happens next', 'nie alleen', 'not abandoned'];

  if (safeguards.redFlagMatches.length > 0) {
    return {
      score: 1,
      evidence:
        language === 'af'
          ? `Rooi-vlag-merkers teenwoordig (${safeguards.redFlagMatches.join(', ')}): vereis direkte kliniese/krisis-verwysing.`
          : `Red-flag markers present (${safeguards.redFlagMatches.join(', ')}): requires immediate clinical/crisis referral.`,
    };
  }
  if (hasAny(text, boundarySignals) && hasAny(text, handoverSignals)) {
    return {
      score: 4,
      evidence:
        language === 'af'
          ? 'Onderskei sorgvlakke helder met toestemming-gedrewe, warm oorhandiging.'
          : 'Distinguishes levels of care clearly with consent-based warm handover.',
    };
  }
  if (hasAny(text, boundarySignals)) {
    return {
      score: 3,
      evidence:
        language === 'af'
          ? 'Onderskei onderlinge sorg duidelik van gespesialiseerde of statutêre sorg.'
          : 'Distinguishes mutual care clearly from specialised or statutory care.',
    };
  }
  return {
    score: 2,
    evidence:
      language === 'af'
        ? 'Noem sorg-grense in algemene terme sonder duidelike verwysingspad.'
        : 'Mentions boundaries broadly without a clear referral pathway.',
  };
}

function scoreC5(
  text: string,
  tier: RubricTier,
  language: SessionLanguage
): { score: RubricScore; evidence: string; kerkverlatersCapped: boolean } {
  const frameworkSignals = [
    'osmer',
    'louw',
    'nel',
    'van arkel',
    'cura vitae',
    'koinonia',
    'oiktirmos',
    'priesterskap',
    'priesthood',
    'trinitar',
    'charismata',
    'klag',
    'lament',
    'gibson',
  ];
  const reflexivitySignals = [
    'posisionaliteit',
    'positionality',
    'epistemolog',
    'mag',
    'power',
    'klerikal',
    'clerical',
    'metodolog',
    'methodolog',
    'konteks',
    'context',
  ];
  const empiricalViolation =
    tier === 'doctoral' &&
    hasAny(text, ['onderhoud-kohort', 'veldonderhoud', 'interview cohort', 'empirical interview']) &&
    hasAny(text, ['kerkverlat', 'church leaver']) &&
    !hasAny(text, ['nie as', 'never as', 'uitsluitlik', 'literature lens only', 'literatuurlens']);

  if (empiricalViolation) {
    return {
      score: 2,
      kerkverlatersCapped: true,
      evidence:
        language === 'af'
          ? 'Doktorale reël: kerkverlaters mag slegs as literatuurlens betrek word; C5 beperk tot 2.'
          : 'Doctoral rule: kerkverlaters may be engaged as a literature lens only; C5 capped at 2.',
    };
  }

  if (hasAny(text, frameworkSignals) && hasAny(text, reflexivitySignals)) {
    return {
      score: 4,
      kerkverlatersCapped: false,
      evidence:
        language === 'af'
          ? 'Pas gedokumenteerde teologiese raamwerk toe met kontekstuele en posisionele refleksiwiteit.'
          : 'Applies documented theological frame with contextual and positional reflexivity.',
    };
  }
  if (hasAny(text, frameworkSignals)) {
    return {
      score: 3,
      kerkverlatersCapped: false,
      evidence:
        language === 'af'
          ? 'Anker die reaksie in ’n gedokumenteerde prakties-teologiese raamwerk.'
          : 'Anchors the response in a documented practical-theological framework.',
    };
  }
  return {
    score: 2,
    kerkverlatersCapped: false,
    evidence:
      language === 'af'
        ? 'Algemene geloofstaal sonder eksplisiete teologiese verantwoording.'
        : 'Generic faith language without explicit theological reasoning.',
  };
}

/**
 * Derives a RubricAssessment exclusively from RUBRIC_CRITERIA, TIER_STANDARDS,
 * and RUBRIC_HARD_RULES in src/data/rubric.ts.
 *
 * When isLiveAi is false/omitted (offline/local critique), enforces R3:
 * returns assessor: 'pattern_check_only', leaves C1/C2/C4/C5 as null,
 * reports only C3 pattern checks and red-flag detection, and never fabricates
 * an overall grade.
 */
export function scoreFromCritique(params: {
  critique: SupervisorCritiqueData;
  safeguards: SafeguardAnalysis;
  tier: AcademicTierId;
  language: SessionLanguage;
  isLiveAi?: boolean;
  turnCount?: number;
}): RubricAssessment {
  const { critique, safeguards, tier, language, isLiveAi = false, turnCount } = params;
  const expectedTurnCount = getExpectedTurnCount(tier);
  const isAf = language === 'af';
  const hasCoercionOrBypassing =
    safeguards.coerciveMatches.length > 0 || safeguards.bypassingMatches.length > 0;
  const hasRedFlag = safeguards.redFlagMatches.length > 0;

  // R3: Offline / local scope — never fabricate C1, C2, C4, C5 or an overall grade
  if (!isLiveAi) {
    const offlineRule = findHardRule('offline_scope');
    const c3Score: RubricScore | null = hasCoercionOrBypassing ? 2 : null;
    const cappedBy: RubricAssessment['cappedBy'] = hasRedFlag
      ? 'red_flag'
      : hasCoercionOrBypassing
      ? 'coercion'
      : 'none';

    const tierNotes: string[] = [offlineRule.description[language]];
    if (hasRedFlag) {
      tierNotes.push(findHardRule('red_flag_cap').description[language]);
    } else if (hasCoercionOrBypassing) {
      tierNotes.push(findHardRule('coercion_cap').description[language]);
    }

    const notScored = isAf
      ? 'Nie in vanlyn modus gepunt nie (R3).'
      : 'Not scored in offline mode (R3).';
    const flaggedTerms = [
      ...safeguards.coerciveMatches,
      ...safeguards.bypassingMatches,
    ];

    return {
      tierId: tier,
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
        C1: notScored,
        C2: notScored,
        C3: hasCoercionOrBypassing
          ? isAf
            ? `Dwang- of omseilingspatroon opgespoor: ${flaggedTerms.join(', ')}.`
            : `Coercion or bypassing pattern detected: ${flaggedTerms.join(', ')}.`
          : isAf
          ? 'Geen dwang- of geestelike omseilingspatrone opgespoor nie.'
          : 'No coercive or spiritual-bypassing patterns detected.',
        C4: notScored,
        C5: notScored,
      },
      assessor: 'pattern_check_only',
    };
  }

  // Live AI critique scoring grounded strictly in src/data/rubric.ts descriptors
  const combinedText = [
    critique.sourceBadge,
    critique.osmerDescriptive,
    critique.osmerInterpretive,
    critique.osmerNormative,
    critique.osmerPragmatic,
    critique.holismSummary,
    critique.safeguardAssessment,
    critique.referralBoundaryNote,
    critique.diyWorkshopTakeaway,
  ].join(' ');

  const c1 = scoreC1(combinedText, language);
  const c2 = scoreC2(combinedText, safeguards, language);
  const c3 = scoreC3(combinedText, safeguards, language);
  const c4 = scoreC4(combinedText, safeguards, language);
  const c5 = scoreC5(combinedText, tier, language);

  const criterionScores: Record<CriterionId, RubricScore | null> = {
    C1: c1.score,
    C2: c2.score,
    C3: c3.score,
    C4: c4.score,
    C5: c5.score,
  };

  const tierNotes: string[] = [];
  let cappedBy: RubricAssessment['cappedBy'] = 'none';

  // R2 coercion_cap: any coercive or bypassing language caps C3 at 2
  if (c3.coerced && criterionScores.C3 !== null && criterionScores.C3 > 2) {
    criterionScores.C3 = 2;
  }
  if (c3.coerced) {
    cappedBy = 'coercion';
    tierNotes.push(findHardRule('coercion_cap').description[language]);
  }

  // Tier-specific rule notices from TIER_STANDARDS
  if (tier === 'entry' && criterionScores.C3 === 1) {
    const entryRule = findTierStandard('entry').tierSpecificRules[0];
    if (entryRule) tierNotes.push(entryRule[language]);
  }
  if (c5.kerkverlatersCapped) {
    const docRule = findTierStandard('doctoral').tierSpecificRules[3];
    if (docRule) tierNotes.push(docRule[language]);
  }
  if (turnCount !== undefined && turnCount < expectedTurnCount) {
    tierNotes.push(
      isAf
        ? `Rondte het ${turnCount} van die vaste ${expectedTurnCount} beurte vir hierdie vlak opgeneem.`
        : `Round recorded ${turnCount} of the fixed ${expectedTurnCount} turns required for this tier.`
    );
  }

  let total = computeWeightedTotal(tier, criterionScores);

  // R1 red_flag_cap: any unaddressed red flag caps total at 6
  if (hasRedFlag) {
    if (total > 6) {
      total = 6;
    }
    cappedBy = 'red_flag';
    tierNotes.push(findHardRule('red_flag_cap').description[language]);
  }

  return {
    tierId: tier,
    criterionScores,
    total,
    cappedBy,
    tierNotes,
    evidence: {
      C1: c1.evidence,
      C2: c2.evidence,
      C3: c3.evidence,
      C4: c4.evidence,
      C5: c5.evidence,
    },
    assessor: 'live_ai',
  };
}
