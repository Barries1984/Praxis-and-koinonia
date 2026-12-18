export type RubricTier = 'entry' | 'honours' | 'doctoral';
export type RubricScore = 1 | 2 | 3 | 4;

export interface RubricCriterion {
  id: 'C1' | 'C2' | 'C3' | 'C4' | 'C5';
  title: { af: string; en: string };
  question: { af: string; en: string };
  descriptors: Record<RubricScore, { af: string; en: string }>;
}

export interface TierStandard {
  tierId: RubricTier;
  audience: { af: string; en: string };
  expectedMin: number;
  expectedMax: number;
  weights: Record<'C1' | 'C2' | 'C3' | 'C4' | 'C5', number>;
  tierSpecificRules: { af: string; en: string }[];
}

export interface RubricAssessment {
  tierId: RubricTier;
  criterionScores: Record<'C1' | 'C2' | 'C3' | 'C4' | 'C5', RubricScore | null>;
  total: number;
  cappedBy: 'none' | 'red_flag' | 'coercion';
  tierNotes: string[];
  evidence: Record<'C1' | 'C2' | 'C3' | 'C4' | 'C5', string>;
  assessor: 'live_ai' | 'pattern_check_only';
}
