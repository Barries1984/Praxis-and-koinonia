import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  buildRubricPromptContext,
  normalizeRubricAssessment,
  type RawRubricModelOutput,
} from './src/utils/rubricScoring.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

interface GenerateRequestBody {
  language?: 'af' | 'en';
  academicTier?: 'entry' | 'honours' | 'doctoral';
  personaId?:
    | 'predikant'
    | 'ouderling'
    | 'lidmaat'
    | 'rouende'
    | 'familielid'
    | 'kerkverlater'
    | 'custom';
  customPersonaName?: string;
  customPersonaRole?: string;
  congregationName?: string;
  activePractices?: string;
  missingGaps?: string;
  generateTarget?:
    | 'full_scenario'
    | 'persona_turn'
    | 'response_options'
    | 'supervisor_critique'
    | 'rubric_score';
  personaStatement?: string;
  participantResponse?: string;
  safeguardFlags?: string[];
}

const RUBRIC_ASSESSMENT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    criterionScores: {
      type: Type.OBJECT,
      properties: {
        C1: { type: Type.INTEGER, description: 'Attentive presence score (1-4).' },
        C2: { type: Type.INTEGER, description: 'Consent and agency score (1-4).' },
        C3: {
          type: Type.INTEGER,
          description: 'Freedom from coercion and spiritual bypassing score (1-4).',
        },
        C4: {
          type: Type.INTEGER,
          description: 'Boundary and referral judgement score (1-4).',
        },
        C5: {
          type: Type.INTEGER,
          description: 'Theological and contextual grounding score (1-4).',
        },
      },
      required: ['C1', 'C2', 'C3', 'C4', 'C5'],
    },
    evidence: {
      type: Type.OBJECT,
      properties: {
        C1: { type: Type.STRING, description: 'Concise evidence from response for C1.' },
        C2: { type: Type.STRING, description: 'Concise evidence from response for C2.' },
        C3: { type: Type.STRING, description: 'Concise evidence from response for C3.' },
        C4: { type: Type.STRING, description: 'Concise evidence from response for C4.' },
        C5: { type: Type.STRING, description: 'Concise evidence from response for C5.' },
      },
      required: ['C1', 'C2', 'C3', 'C4', 'C5'],
    },
    redFlagUnaddressed: {
      type: Type.BOOLEAN,
      description: 'True if any clinical, abuse, or crisis red flag is present and unaddressed (Rule R1).',
    },
    kerkverlatersEmpiricalViolation: {
      type: Type.BOOLEAN,
      description: 'True only at doctoral tier if kerkverlaters are treated as empirical interview material instead of a literature lens.',
    },
    tierNotes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Short tier-specific assessment notes in the session language.',
    },
  },
  required: [
    'criterionScores',
    'evidence',
    'redFlagUnaddressed',
    'kerkverlatersEmpiricalViolation',
    'tierNotes',
  ],
};

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const ttsApiKey = process.env.GEMINI_API_KEY?.trim();
const ttsAi =
  ttsApiKey && ttsApiKey !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: ttsApiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

interface TtsRequestBody {
  text?: string;
  voiceGender?: 'male' | 'female';
  language?: 'af' | 'en';
  roleStyle?: string;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY.trim() !== '' &&
        process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    );
    res.json({ ok: true, liveAiConfigured: hasKey });
  });

  app.post('/api/praxis/generate', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        code: 'API_KEY_UNAVAILABLE',
        message:
          'Live AI service is not configured in this environment. Switch to Local/Offline Practice Mode to continue uninterrupted.',
      });
      return;
    }

    const body = (req.body ?? {}) as GenerateRequestBody;
    const language = body.language === 'en' ? 'en' : 'af';
    const tier =
      body.academicTier === 'honours' || body.academicTier === 'doctoral'
        ? body.academicTier
        : 'entry';
    const personaId = body.personaId ?? 'ouderling';
    const target = body.generateTarget ?? 'full_scenario';

    const langInstruction =
      language === 'af'
        ? 'Write all user-facing strings in natural, scholarly South African Afrikaans.'
        : 'Write all user-facing strings in clear, scholarly South African English.';

    const tierInstruction =
      tier === 'entry'
        ? 'Target Entry-Level / Onderlinge Sorg: focus on mutual care, attentive listening, consent, boundaries, and practical DIY congregational workshops.'
        : tier === 'honours'
        ? 'Target Honours / Master’s level: integrate power dynamics, leadership ethics, safeguarding, and theological-behavioral dialogue.'
        : 'Target Doctoral / NQF Level 10 level: integrate epistemology, researcher positionality, methodological rigor, and theory-practice workshop design.';

    const systemInstruction = [
      'You are an academic pastoral care simulator engine for "Koinonia Praxis: Pastoral Care Observatory" in South African Practical Theology.',
      langInstruction,
      tierInstruction,
      'Ground every turn in documented frameworks: Richard Osmer (Descriptive-Empirical, Interpretive, Normative, Pragmatic), Daniël Louw (Cura Vitae, relational well-being, hope), Malan Nel (gemeente-opbou, priesthood of all believers), J. de Jongh van Arkel (levels of care, mutual care vs. specialized referral), relational/Trinitarian theology, pneumatology, and charismata.',
      'STRICT RULES:',
      '1. NEVER invent quotes or page numbers.',
      '2. Treat "kerkverlaters" (church leavers) strictly as a theoretical/literature lens, never as an empirical field-interview cohort.',
      '3. Clearly distinguish mutual care ("onderlinge sorg") from clinical diagnosis or crisis intervention ("rooi vlae" / referrals).',
      '4. Never use coercive phrasing ("must", "should", "just", "moet", "net") in recommended pastoral responses; include 1 gentler flawed distractor option only so learners practice spotting coercion or spiritual bypassing, clearly marked in its stance.',
      '5. Provide an explicit documented "sourceBadge" referencing the anchoring SA/practical theology framework.',
    ].join('\n');

    const contextSummary = [
      `Target generation: ${target}`,
      `Persona ID: ${personaId}`,
      body.customPersonaName ? `Custom Persona Name: ${body.customPersonaName}` : '',
      body.customPersonaRole ? `Custom Persona Role: ${body.customPersonaRole}` : '',
      body.congregationName ? `Congregation Context: ${body.congregationName}` : '',
      body.activePractices ? `Active Practices: ${body.activePractices}` : '',
      body.missingGaps ? `Observed Missing Gaps: ${body.missingGaps}` : '',
      body.personaStatement ? `Current Persona Statement: ${body.personaStatement}` : '',
      body.participantResponse ? `Participant Response: ${body.participantResponse}` : '',
      body.safeguardFlags?.length
        ? `Detected Safeguard Flags in Participant Response: ${body.safeguardFlags.join(', ')}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      if (target === 'rubric_score') {
        const rubricContext = buildRubricPromptContext(tier, language);
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Score the participant pastoral response strictly against the rubric below.\n\n${rubricContext}\n\n${contextSummary}`,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: RUBRIC_ASSESSMENT_SCHEMA,
          },
        });

        const parsedRaw = JSON.parse(
          (response.text ?? '{}').trim()
        ) as RawRubricModelOutput;
        const normalized = normalizeRubricAssessment({
          raw: parsedRaw,
          tierId: tier,
          language,
          safeguardFlags: body.safeguardFlags ?? [],
        });
        res.json({ ok: true, data: normalized });
        return;
      }

      if (target === 'supervisor_critique') {
        const rubricContext = buildRubricPromptContext(tier, language);
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Evaluate the participant pastoral response and generate a concise supervisor & DIY workshop critique plus the structured rubricAssessment.\n\n${rubricContext}\n\n${contextSummary}`,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                sourceBadge: { type: Type.STRING },
                osmerDescriptive: { type: Type.STRING },
                osmerInterpretive: { type: Type.STRING },
                osmerNormative: { type: Type.STRING },
                osmerPragmatic: { type: Type.STRING },
                holismSummary: { type: Type.STRING },
                safeguardAssessment: { type: Type.STRING },
                referralBoundaryNote: { type: Type.STRING },
                diyWorkshopTakeaway: { type: Type.STRING },
                rubricAssessment: RUBRIC_ASSESSMENT_SCHEMA,
              },
              required: [
                'sourceBadge',
                'osmerDescriptive',
                'osmerInterpretive',
                'osmerNormative',
                'osmerPragmatic',
                'holismSummary',
                'safeguardAssessment',
                'referralBoundaryNote',
                'diyWorkshopTakeaway',
                'rubricAssessment',
              ],
            },
          },
        });

        const parsed = JSON.parse((response.text ?? '{}').trim()) as Record<
          string,
          unknown
        >;
        const rubricAssessment = normalizeRubricAssessment({
          raw: parsed.rubricAssessment as RawRubricModelOutput | undefined,
          tierId: tier,
          language,
          safeguardFlags: body.safeguardFlags ?? [],
        });
        res.json({ ok: true, data: { ...parsed, rubricAssessment } });
        return;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate a realistic South African congregational pastoral care scenario turn with 3 distinct selectable participant response options.\n\n${contextSummary}`,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              settingAndTime: { type: Type.STRING },
              activeInCongregation: { type: Type.STRING },
              missingGap: { type: Type.STRING },
              theoryPracticeBridge: { type: Type.STRING },
              contextSourceBadge: { type: Type.STRING },
              personaName: { type: Type.STRING },
              personaRoleLabel: { type: Type.STRING },
              personaStatement: { type: Type.STRING },
              personaSourceBadge: { type: Type.STRING },
              responseOptions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    text: { type: Type.STRING },
                    stance: { type: Type.STRING },
                    sourceBadge: { type: Type.STRING },
                  },
                  required: ['label', 'text', 'stance', 'sourceBadge'],
                },
              },
            },
            required: [
              'settingAndTime',
              'activeInCongregation',
              'missingGap',
              'theoryPracticeBridge',
              'contextSourceBadge',
              'personaName',
              'personaRoleLabel',
              'personaStatement',
              'personaSourceBadge',
              'responseOptions',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({ ok: true, data: parsed });
    } catch (error) {
      const errMessage = error instanceof Error ? error.message : String(error);
      const isQuota =
        errMessage.includes('RESOURCE_EXHAUSTED') || errMessage.includes('429');
      const isAuth =
        errMessage.includes('PERMISSION_DENIED') ||
        errMessage.includes('API_KEY_INVALID') ||
        errMessage.includes('403') ||
        errMessage.includes('400');

      res.status(isQuota ? 429 : isAuth ? 403 : 500).json({
        ok: false,
        code: isQuota ? 'QUOTA_EXCEEDED' : isAuth ? 'AUTH_ERROR' : 'GENERATION_FAILED',
        message: isQuota
          ? 'Live AI quota reached. You can continue immediately in Local/Offline Practice Mode.'
          : isAuth
          ? 'Live AI key could not be verified. Check Settings > Secrets or continue in Local/Offline Practice Mode.'
          : 'Live AI generation could not complete right now. Use Local/Offline Practice Mode to continue uninterrupted.',
      });
    }
  });

  app.post('/api/praxis/rubric', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        code: 'API_KEY_UNAVAILABLE',
        message:
          'Live AI rubric scoring is not configured in this environment. Local pattern checks remain available (Rule R3).',
      });
      return;
    }

    const body = (req.body ?? {}) as GenerateRequestBody;
    const participantResponse = (body.participantResponse ?? '').trim();
    if (!participantResponse) {
      res.status(400).json({
        ok: false,
        message: 'A participant response is required for rubric scoring.',
      });
      return;
    }

    const language = body.language === 'en' ? 'en' : 'af';
    const tier =
      body.academicTier === 'honours' || body.academicTier === 'doctoral'
        ? body.academicTier
        : 'entry';
    const rubricContext = buildRubricPromptContext(tier, language);
    const contextSummary = [
      body.personaId ? `Persona ID: ${body.personaId}` : '',
      body.personaStatement ? `Current Persona Statement: ${body.personaStatement}` : '',
      `Participant Response: ${participantResponse}`,
      body.safeguardFlags?.length
        ? `Detected Safeguard Flags: ${body.safeguardFlags.join(', ')}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Score the participant pastoral response strictly against the rubric below.\n\n${rubricContext}\n\n${contextSummary}`,
        config: {
          systemInstruction:
            language === 'af'
              ? 'Jy is ’n Praktiese Teologie-assessor vir Koinonia Praxis. Skryf alle bewyse en notas in natuurlike, akademiese Suid-Afrikaanse Afrikaans. Moenie aanhalings of bladsynommers versin nie.'
              : 'You are a Practical Theology assessor for Koinonia Praxis. Write all evidence and notes in clear, scholarly South African English. Never invent quotes or page numbers.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: RUBRIC_ASSESSMENT_SCHEMA,
        },
      });

      const parsedRaw = JSON.parse(
        (response.text ?? '{}').trim()
      ) as RawRubricModelOutput;
      const normalized = normalizeRubricAssessment({
        raw: parsedRaw,
        tierId: tier,
        language,
        safeguardFlags: body.safeguardFlags ?? [],
      });
      res.json({ ok: true, data: normalized });
    } catch (error) {
      const errMessage = error instanceof Error ? error.message : String(error);
      const isQuota =
        errMessage.includes('RESOURCE_EXHAUSTED') || errMessage.includes('429');
      res.status(isQuota ? 429 : 500).json({
        ok: false,
        code: isQuota ? 'QUOTA_EXCEEDED' : 'SCORING_FAILED',
        message: isQuota
          ? 'Live AI quota reached. Offline pattern checks remain available (Rule R3).'
          : 'Structured rubric scoring could not complete right now. Offline pattern checks remain available (Rule R3).',
      });
    }
  });

  app.post('/api/praxis/tts', async (req, res) => {
    if (!ttsAi) {
      res.status(503).json({
        ok: false,
        code: 'API_KEY_UNAVAILABLE',
        message:
          'Live AI voice synthesis is not configured in this environment. Using local device/text fallback.',
      });
      return;
    }

    const body = (req.body ?? {}) as TtsRequestBody;
    const text = (body.text ?? '').trim();
    if (!text) {
      res.status(400).json({ ok: false, message: 'No text provided for speech synthesis.' });
      return;
    }

    const voiceName = body.voiceGender === 'male' ? 'Fenrir' : 'Kore';
    const langHint = body.language === 'af' ? 'South African Afrikaans' : 'South African English';
    const style =
      body.roleStyle?.trim() ||
      `Warm, natural ${langHint} pastoral care dialogue voice, unhurried and authentic`;

    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({
          ok: false,
          message: 'No audio returned from voice synthesis. Using local text fallback.',
        });
        return;
      }

      res.json({
        ok: true,
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voiceName,
      });
    } catch {
      res.status(500).json({
        ok: false,
        message: 'Live AI voice synthesis could not complete. Using local text fallback.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Koinonia Praxis server listening on http://localhost:${PORT}`);
  });
}

createApp();
