import { DOCTORAL_REFERENCE_LINKS } from '../data/praxisContent';
import { RUBRIC_CRITERIA, RUBRIC_HARD_RULES, TIER_STANDARDS } from '../data/rubric';
import type {
  AcademicTierOption,
  ActiveScenarioSnapshot,
  SafeguardAnalysis,
  SessionLanguage,
  SupervisorCritiqueData,
} from '../types/praxis';
import type { RubricAssessment } from '../types/rubric';

const COERCIVE_PATTERNS = [
  'must',
  'should',
  'just have to',
  'just pray',
  'you just need',
  'have to',
  'need to',
  'ought to',
  'moet',
  'jy moet net',
  'moet net',
  'bid net',
  'doen net',
  'probeer net',
  'glo net',
  'vertrou net',
  'sê net',
  'laat weet net',
  'behoort',
  'verplig',
  'jy sal maar',
];

const BYPASSING_PATTERNS = [
  'god se wil',
  "god's will",
  'bid net meer',
  'just pray',
  'pray harder',
  'alles gebeur met n rede',
  "alles gebeur met 'n rede",
  'everything happens for a reason',
  'trust god more',
  'glo net harder',
  'moenie so voel nie',
  "don't feel that way",
  'god het jou nodig om sterk te wees',
];

const RED_FLAG_PATTERNS = [
  'suicide',
  'suicidal',
  'kill myself',
  'end my life',
  'self-harm',
  'selfmoord',
  'my lewe neem',
  'nie meer leef nie',
  'domestic violence',
  'mishandeling',
  'gesinsgeweld',
  'abuse',
  'aanranding',
  'hallucinations',
  'psigose',
  'psychosis',
  'crisis',
  'krisis',
];

function matchTerms(normalized: string, terms: string[]): string[] {
  const found: string[] = [];
  for (const term of terms) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(normalized)) {
      found.push(term);
    }
  }
  return Array.from(new Set(found));
}

export function analyzeSafeguards(text: string): SafeguardAnalysis {
  const normalized = text
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'");
  if (!normalized) {
    return {
      coerciveMatches: [],
      bypassingMatches: [],
      redFlagMatches: [],
      hasIssues: false,
    };
  }

  const coerciveMatches = matchTerms(normalized, COERCIVE_PATTERNS);
  const bypassingMatches = matchTerms(normalized, BYPASSING_PATTERNS);
  const redFlagMatches = matchTerms(normalized, RED_FLAG_PATTERNS);

  return {
    coerciveMatches,
    bypassingMatches,
    redFlagMatches,
    hasIssues:
      coerciveMatches.length > 0 ||
      bypassingMatches.length > 0 ||
      redFlagMatches.length > 0,
  };
}

export function formatWorkshopExportText(params: {
  language: SessionLanguage;
  tier: AcademicTierOption;
  congregationName: string;
  scenario: ActiveScenarioSnapshot;
  participantResponse: string;
  critique: SupervisorCritiqueData;
  safeguards: SafeguardAnalysis;
  rubricAssessment?: RubricAssessment | null;
}): string {
  const {
    language,
    tier,
    congregationName,
    scenario,
    participantResponse,
    critique,
    safeguards,
    rubricAssessment,
  } = params;

  const isAf = language === 'af';
  const lines = [
    '====================================================================',
    'KOINONIA PRAXIS: PASTORAL CARE OBSERVATORY',
    isAf
      ? 'STUDIELEIER & DOEN-DIT-SELF (DIY) WERKSWINKEL-OPSOMMING'
      : 'SUPERVISOR & DO-IT-YOURSELF (DIY) WORKSHOP SUMMARY',
    '====================================================================',
    `${isAf ? 'Akademiese Vlak' : 'Academic Tier'}: ${tier.title[language]} (${tier.code})`,
    `${isAf ? 'Gemeente / Konteks' : 'Congregation / Context'}: ${
      congregationName.trim() || (isAf ? 'Algemene Werksessie' : 'General Workshop Session')
    }`,
    `${isAf ? 'Rolspeler / Persona' : 'Persona'}: ${scenario.personaName} (${scenario.personaRoleLabel})`,
    `${isAf ? 'Primêre Bron-Anker' : 'Primary Source Anchor'}: ${critique.sourceBadge}`,
    '',
    `--- ${isAf ? 'BEURT 1: KONTEKS & PROFILERING' : 'TURN 1: CONTEXT & PROFILING'} ---`,
    `${isAf ? 'Plek & Tyd' : 'Setting & Time'}: ${scenario.settingAndTime}`,
    `${isAf ? 'Aktief in Gemeente' : 'Active in Congregation'}: ${scenario.activeInCongregation}`,
    `${isAf ? 'Gaping Geïdentifiseer' : 'Identified Gap'}: ${scenario.missingGap}`,
    `${isAf ? 'Teorie-Praktyk Brug' : 'Theory-Practice Bridge'}: ${scenario.theoryPracticeBridge}`,
    `${isAf ? 'Bron' : 'Source'}: ${scenario.contextSourceBadge}`,
    '',
    `--- ${isAf ? 'BEURT 2: ROLSPELER' : 'TURN 2: PERSONA SPEAKING'} ---`,
    `"${scenario.personaStatement}"`,
    `${isAf ? 'Bron' : 'Source'}: ${scenario.personaSourceBadge}`,
    '',
    `--- ${isAf ? 'BEURT 3: JOU SPREEKBEURT' : 'TURN 3: YOUR RESPONSE'} ---`,
    participantResponse,
    safeguards.hasIssues
      ? `${isAf ? 'Taal- & Grenswaarskuwing' : 'Language & Boundary Flags'}: ${[
          ...safeguards.coerciveMatches,
          ...safeguards.bypassingMatches,
          ...safeguards.redFlagMatches,
        ].join(', ')}`
      : `${isAf ? 'Taal- & Grenskontrole' : 'Language & Boundary Check'}: ${
          isAf
            ? 'Geen dwingende taal of geestelike omseiling opgespoor nie.'
            : 'No coercive phrasing or spiritual bypassing detected.'
        }`,
    '',
    `--- ${isAf ? 'BEURT 4: STUDIELEIER & OSMER-REFLEKSIE' : 'TURN 4: SUPERVISOR & OSMER REFLECTION'} ---`,
    `1. ${isAf ? 'Beskrywend-Empiries' : 'Descriptive-Empirical'}: ${critique.osmerDescriptive}`,
    `2. ${isAf ? 'Interpretatief' : 'Interpretive'}: ${critique.osmerInterpretive}`,
    `3. ${isAf ? 'Normatief' : 'Normative'}: ${critique.osmerNormative}`,
    `4. ${isAf ? 'Pragmaties' : 'Pragmatic'}: ${critique.osmerPragmatic}`,
    '',
    `${isAf ? 'Holisme (Geestelik/Emosioneel/Fisies/Relasioneel/Kontekstueel)' : 'Holism (Spiritual/Emotional/Physical/Relational/Contextual)'}:`,
    critique.holismSummary,
    '',
    `${isAf ? 'Waarborge & Etiese Toets' : 'Safeguards & Ethical Check'}:`,
    critique.safeguardAssessment,
    '',
    `${isAf ? 'Rooi Vlae & Verwysingsgrense' : 'Red Flags & Referral Boundaries'}:`,
    critique.referralBoundaryNote,
    '',
    `${isAf ? 'Herhaalbare DIY Gemeente-Werkswinkel Aksiepunt' : 'Repeatable DIY Congregational Workshop Takeaway'}:`,
    critique.diyWorkshopTakeaway,
  ];

  if (tier.id === 'doctoral') {
    lines.push(
      '',
      `--- ${isAf ? 'DOKTORALE VERWYSINGS & GEVERIFIEERDE STUDIE-SKAKELS' : 'DOCTORAL REFERENCES & VERIFIED STUDY LINKS'} ---`,
      ...DOCTORAL_REFERENCE_LINKS.map(
        (ref) =>
          `- ${ref.scholarOrFramework} (${ref.workOrFocus[language]}): ${ref.url}`
      )
    );
  }

  if (rubricAssessment) {
    const standard =
      TIER_STANDARDS.find((s) => s.tierId === rubricAssessment.tierId) ??
      TIER_STANDARDS[0];
    const isOffline = rubricAssessment.assessor === 'pattern_check_only';
    const r1Rule = RUBRIC_HARD_RULES.find((r) => r.code === 'red_flag_cap');
    const r2Rule = RUBRIC_HARD_RULES.find((r) => r.code === 'coercion_cap');

    lines.push(
      '',
      `--- ${isAf ? 'RUBRIEK-BEOORDELING (C1–C5)' : 'RUBRIC ASSESSMENT (C1–C5)'} ---`
    );

    if (isOffline) {
      lines.push(
        isAf
          ? 'Vanlyn modus rapporteer slegs C3 en rooi-vlag-opsporing en gee nie punte vir C1, C2, C4 of C5 nie.'
          : 'Offline mode reports only C3 and red-flag detection and does not score C1, C2, C4 or C5.'
      );
    }

    for (const criterion of RUBRIC_CRITERIA) {
      const score = rubricAssessment.criterionScores[criterion.id];
      const scoreLabel =
        score !== null
          ? `${score} / 4`
          : isAf
          ? 'nie gepunt nie'
          : 'not scored';
      lines.push(`${criterion.id} - ${criterion.title[language]}: ${scoreLabel}`);
    }

    if (isOffline) {
      lines.push(
        `${isAf ? 'Geweegde Totaal' : 'Weighted Total'}: ${
          isAf ? 'nie gepunt nie (R3)' : 'not scored (R3)'
        } (${isAf ? 'vlak-band' : 'tier band'}: ${standard.expectedMin}-${standard.expectedMax} / 20)`
      );
    } else {
      lines.push(
        `${isAf ? 'Geweegde Totaal' : 'Weighted Total'}: ${rubricAssessment.total} / 20 (${
          isAf ? 'vlak-band' : 'tier band'
        }: ${standard.expectedMin}-${standard.expectedMax} / 20)`
      );
    }

    if (rubricAssessment.cappedBy === 'red_flag') {
      lines.push(
        `${isAf ? 'Perk toegepas' : 'Cap applied'}: ${
          isAf ? 'Rooi-vlag-perk (R1)' : 'Red-flag cap (R1)'
        }${r1Rule ? ` — ${r1Rule.description[language]}` : ''}`
      );
    } else if (rubricAssessment.cappedBy === 'coercion') {
      lines.push(
        `${isAf ? 'Perk toegepas' : 'Cap applied'}: ${
          isAf ? 'Dwang-perk (R2)' : 'Coercion cap (R2)'
        }${r2Rule ? ` — ${r2Rule.description[language]}` : ''}`
      );
    }
  }

  lines.push('====================================================================');

  return lines.join('\n');
}
