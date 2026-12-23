import type { AcademicTierId, SessionLanguage } from '../types/praxis';

export type RoundTurnNumber = 1 | 2 | 3 | 4 | 5;

export interface LevelRoundStep {
  turn: RoundTurnNumber;
  kind:
    | 'context'
    | 'persona'
    | 'student_initial'
    | 'student_followup'
    | 'student_normative_pragmatic';
  label: { af: string; en: string };
  promptHeading: { af: string; en: string };
  promptSub: { af: string; en: string };
  placeholder: { af: string; en: string };
}

export interface LevelRoundConfig {
  tierId: AcademicTierId;
  /** Fixed number of recorded turns per session: persona + student turns + supervisor. */
  expectedTurnCount: 3 | 4 | 5;
  /** Number of student response turns required before supervisor critique is sealed. */
  studentTurnCount: 1 | 2 | 3;
  /** Final interactive turn number shown in the stepper (equals expectedTurnCount). */
  maxTurn: 3 | 4 | 5;
  declaration: { af: string; en: string };
  steps: LevelRoundStep[];
}

export const LEVEL_ROUND_CONFIGS: Record<AcademicTierId, LevelRoundConfig> = {
  entry: {
    tierId: 'entry',
    expectedTurnCount: 3,
    studentTurnCount: 1,
    maxTurn: 3,
    declaration: {
      af: 'Vaste rondte: 3 beurte (Konteks · Rolspeler · Jou reaksie → Studieleier)',
      en: 'Fixed round: 3 turns (Context · Persona · Your response → Supervisor)',
    },
    steps: [
      {
        turn: 1,
        kind: 'context',
        label: { af: '01. Konteks & Profilering', en: '01. Context & Profiling' },
        promptHeading: {
          af: 'Beurt 01 · Konteks & Profilering (Wie & Waar)',
          en: 'Turn 01 · Context & Profiling (Who & Where)',
        },
        promptSub: {
          af: 'Kyk na wat aktief is teenoor wat ontbreek in die gemeente.',
          en: 'Review what is active versus missing in the congregation.',
        },
        placeholder: { af: '', en: '' },
      },
      {
        turn: 2,
        kind: 'persona',
        label: { af: '02. Rolspeler / Persona', en: '02. Persona Speaking' },
        promptHeading: {
          af: 'Beurt 02 · Rolspeler aan die woord',
          en: 'Turn 02 · Persona Speaking',
        },
        promptSub: {
          af: 'Luister aandagtig voordat jy reageer.',
          en: 'Listen attentively before responding.',
        },
        placeholder: { af: '', en: '' },
      },
      {
        turn: 3,
        kind: 'student_initial',
        label: { af: '03. Jou Spreekbeurt', en: '03. Your Response' },
        promptHeading: {
          af: 'Beurt 03 · Jou Spreekbeurt (Onderlinge Sorg)',
          en: 'Turn 03 · Your Response (Mutual Care)',
        },
        promptSub: {
          af: 'Kies ’n voorstel of skryf jou eie reaksie met aktiewe luister, toestemming, geen kliniese diagnose en geen geestelike omseiling.',
          en: 'Choose a preset or write your own response with active listening, consent, no clinical diagnosis, and no spiritual bypassing.',
        },
        placeholder: {
          af: 'Skryf jou eie nie-dwingende reaksie hier...',
          en: 'Write your own non-coercive response here...',
        },
      },
    ],
  },
  honours: {
    tierId: 'honours',
    expectedTurnCount: 4,
    studentTurnCount: 2,
    maxTurn: 4,
    declaration: {
      af: 'Vaste rondte: 4 beurte (Konteks · Rolspeler · Reaksie · Opvolg → Studieleier)',
      en: 'Fixed round: 4 turns (Context · Persona · Response · Follow-up → Supervisor)',
    },
    steps: [
      {
        turn: 1,
        kind: 'context',
        label: { af: '01. Konteks & Profilering', en: '01. Context & Profiling' },
        promptHeading: {
          af: 'Beurt 01 · Konteks & Profilering (Wie & Waar)',
          en: 'Turn 01 · Context & Profiling (Who & Where)',
        },
        promptSub: {
          af: 'Let op bedieningsstrukture en sorgvlak-gapings.',
          en: 'Attend to ministerial structures and levels-of-care gaps.',
        },
        placeholder: { af: '', en: '' },
      },
      {
        turn: 2,
        kind: 'persona',
        label: { af: '02. Rolspeler / Persona', en: '02. Persona Speaking' },
        promptHeading: {
          af: 'Beurt 02 · Rolspeler aan die woord',
          en: 'Turn 02 · Persona Speaking',
        },
        promptSub: {
          af: 'Identifiseer magsdinamika en onuitgesproke behoefte.',
          en: 'Identify power dynamics and unspoken need.',
        },
        placeholder: { af: '', en: '' },
      },
      {
        turn: 3,
        kind: 'student_initial',
        label: { af: '03. Jou Spreekbeurt', en: '03. Your Response' },
        promptHeading: {
          af: 'Beurt 03 · Aanvanklike Pastorale Reaksie',
          en: 'Turn 03 · Initial Pastoral Response',
        },
        promptSub: {
          af: 'Kies ’n voorstel of formuleer jou aanvanklike pastorale reaksie.',
          en: 'Choose a preset or formulate your initial pastoral response.',
        },
        placeholder: {
          af: 'Skryf jou aanvanklike reaksie hier...',
          en: 'Write your initial response here...',
        },
      },
      {
        turn: 4,
        kind: 'student_followup',
        label: { af: '04. Opvolg & Verwysing', en: '04. Follow-Up & Referral' },
        promptHeading: {
          af: 'Beurt 04 · Opvolg, Magsdinamika & Vlak 1/2/3 Verwysing',
          en: 'Turn 04 · Follow-Up, Power Dynamics & Tier 1/2/3 Referral',
        },
        promptSub: {
          af: 'Verduidelik hoe jy bedieningsmag en toestemming hanteer, en benoem die gestruktureerde Vlak 1/2/3 verwysingsoorgang (Van Arkel).',
          en: 'Explain how you handle ministerial power and consent, and name the structured Tier 1/2/3 referral transition (Van Arkel).',
        },
        placeholder: {
          af: 'Skryf jou opvolg oor magsdinamika, toestemming en Vlak 1/2/3 verwysingsoorgang...',
          en: 'Write your follow-up on power dynamics, consent, and Tier 1/2/3 referral transition...',
        },
      },
    ],
  },
  doctoral: {
    tierId: 'doctoral',
    expectedTurnCount: 5,
    studentTurnCount: 3,
    maxTurn: 5,
    declaration: {
      af: 'Vaste rondte: 5 beurte (Konteks · Rolspeler · Reaksie · Opvolg · Normatief/Pragmaties → Studieleier)',
      en: 'Fixed round: 5 turns (Context · Persona · Response · Follow-up · Normative/Pragmatic → Supervisor)',
    },
    steps: [
      {
        turn: 1,
        kind: 'context',
        label: { af: '01. Konteks & Profilering', en: '01. Context & Profiling' },
        promptHeading: {
          af: 'Beurt 01 · Konteks & Profilering (Wie & Waar)',
          en: 'Turn 01 · Context & Profiling (Who & Where)',
        },
        promptSub: {
          af: 'Kyk na epistemologiese posisie en sistemiese patrone.',
          en: 'Examine epistemological position and systemic patterns.',
        },
        placeholder: { af: '', en: '' },
      },
      {
        turn: 2,
        kind: 'persona',
        label: { af: '02. Rolspeler / Persona', en: '02. Persona Speaking' },
        promptHeading: {
          af: 'Beurt 02 · Rolspeler aan die woord',
          en: 'Turn 02 · Persona Speaking',
        },
        promptSub: {
          af: 'Beskrywend-empiriese waarneming (Osmer).',
          en: 'Descriptive-empirical attending (Osmer).',
        },
        placeholder: { af: '', en: '' },
      },
      {
        turn: 3,
        kind: 'student_initial',
        label: { af: '03. Jou Spreekbeurt', en: '03. Your Response' },
        promptHeading: {
          af: 'Beurt 03 · Beskrywend-Empiriese Reaksie',
          en: 'Turn 03 · Descriptive-Empirical Response',
        },
        promptSub: {
          af: 'Kies ’n voorstel of skryf jou eerste teenwoordige reaksie.',
          en: 'Choose a preset or write your initial attentive response.',
        },
        placeholder: {
          af: 'Skryf jou aanvanklike reaksie hier...',
          en: 'Write your initial response here...',
        },
      },
      {
        turn: 4,
        kind: 'student_followup',
        label: { af: '04. Interpretasie & Opvolg', en: '04. Follow-Up & Interpretation' },
        promptHeading: {
          af: 'Beurt 04 · Interpretatiewe Opvolg & Posisionaliteit',
          en: 'Turn 04 · Interpretive Follow-Up & Positionality',
        },
        promptSub: {
          af: 'Reflekteer op sistemiese mag, klerikale aannames en eie posisionaliteit. Kerkverlaters slegs as literatuurlens — nooit as versinde onderhoude of aanhalings nie.',
          en: 'Reflect on systemic power, clerical assumptions, and your positionality. kerkverlaters strictly as a literature lens — never as fabricated interviews or quotes.',
        },
        placeholder: {
          af: 'Skryf jou interpretatiewe opvolg oor konteks, sistemiese patrone en posisionaliteit...',
          en: 'Write your interpretive follow-up on context, systemic patterns, and positionality...',
        },
      },
      {
        turn: 5,
        kind: 'student_normative_pragmatic',
        label: { af: '05. Normatief & Pragmaties', en: '05. Normative & Pragmatic' },
        promptHeading: {
          af: 'Beurt 05 · Normatiewe & Pragmatiese Beurt (Osmer · Louw)',
          en: 'Turn 05 · Normative & Pragmatic Turn (Osmer · Louw)',
        },
        promptSub: {
          af: 'Verbind Osmer se vier take, Louw se cura vitae en Trinitariese relasionaliteit met ’n gedokumenteerde pragmatiese verwysingsprotokol.',
          en: 'Integrate Osmer’s four tasks, Louw’s cura vitae, and Trinitarian relationality with a documented pragmatic referral protocol.',
        },
        placeholder: {
          af: 'Skryf jou normatief-pragmatiese beurt (Osmer, Louw se cura vitae, Trinitariese relasionaliteit, verwysingsprotokol)...',
          en: 'Write your normative-pragmatic turn (Osmer, Louw’s cura vitae, Trinitarian relationality, referral protocol)...',
        },
      },
    ],
  },
};

export function getLevelRoundConfig(tier: AcademicTierId): LevelRoundConfig {
  return LEVEL_ROUND_CONFIGS[tier];
}

export function getExpectedTurnCount(tier: AcademicTierId): 3 | 4 | 5 {
  return LEVEL_ROUND_CONFIGS[tier].expectedTurnCount;
}

export function formatTurnCounter(
  currentTurn: number,
  maxTurn: number,
  language: SessionLanguage
): string {
  const cur = String(currentTurn).padStart(2, '0');
  const max = String(maxTurn).padStart(2, '0');
  return language === 'af' ? `Beurt ${cur} van ${max}` : `Turn ${cur} of ${max}`;
}
