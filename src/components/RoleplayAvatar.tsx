import {
  BookOpen,
  Compass,
  HeartHandshake,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import type { AvatarStyle, PersonaId, VoiceGender } from '../types/praxis';

export type SpeakerAvatarRole =
  | PersonaId
  | 'context'
  | 'participant'
  | 'supervisor';

interface RoleplayAvatarProps {
  role: SpeakerAvatarRole;
  gender?: VoiceGender;
  style?: AvatarStyle;
  size?: 'sm' | 'md' | 'lg';
  label: string;
}

const ROLE_COLORS: Record<
  SpeakerAvatarRole,
  { bg: string; ring: string; fg: string; accent: string }
> = {
  predikant: {
    bg: '#E0F2FE',
    ring: '#0369A1',
    fg: '#0C4A6E',
    accent: '#0284C7',
  },
  ouderling: {
    bg: '#FEF3C7',
    ring: '#B45309',
    fg: '#78350F',
    accent: '#D97706',
  },
  lidmaat: {
    bg: '#CCFBF1',
    ring: '#0F766E',
    fg: '#134E4A',
    accent: '#0D9488',
  },
  rouende: {
    bg: '#ECFEFF',
    ring: '#0E7490',
    fg: '#164E63',
    accent: '#0891B2',
  },
  familielid: {
    bg: '#FFE4E6',
    ring: '#BE123C',
    fg: '#881337',
    accent: '#E11D48',
  },
  kerkverlater: {
    bg: '#EDE9FE',
    ring: '#5B21B6',
    fg: '#2E1065',
    accent: '#7C3AED',
  },
  custom: {
    bg: '#F1F5F9',
    ring: '#475569',
    fg: '#0F172A',
    accent: '#64748B',
  },
  context: {
    bg: '#E2E8F0',
    ring: '#334155',
    fg: '#0F172A',
    accent: '#475569',
  },
  participant: {
    bg: '#DBEAFE',
    ring: '#1D4ED8',
    fg: '#1E3A8A',
    accent: '#2563EB',
  },
  supervisor: {
    bg: '#E0E7FF',
    ring: '#3730A3',
    fg: '#1E1B4B',
    accent: '#4338CA',
  },
};

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
};

const DEFAULT_GENDER_BY_ROLE: Record<SpeakerAvatarRole, VoiceGender> = {
  predikant: 'male',
  ouderling: 'female',
  lidmaat: 'female',
  rouende: 'female',
  familielid: 'female',
  kerkverlater: 'female',
  custom: 'female',
  context: 'male',
  participant: 'female',
  supervisor: 'male',
};

export function RoleplayAvatar({
  role,
  gender,
  style = 'illustrated',
  size = 'md',
  label,
}: RoleplayAvatarProps) {
  const palette = ROLE_COLORS[role];
  const sizeClass = SIZE_CLASSES[size];
  const resolvedGender = gender ?? DEFAULT_GENDER_BY_ROLE[role];

  if (style === 'emblem') {
    const EmblemIcon =
      role === 'predikant'
        ? BookOpen
        : role === 'ouderling'
        ? Users
        : role === 'lidmaat' || role === 'rouende' || role === 'familielid'
        ? HeartHandshake
        : role === 'context' || role === 'kerkverlater'
        ? Compass
        : role === 'supervisor'
        ? ShieldCheck
        : User;

    return (
      <div
        role="img"
        aria-label={label}
        className={`${sizeClass} shrink-0 rounded-xl border flex items-center justify-center`}
        style={{
          backgroundColor: palette.bg,
          borderColor: palette.ring,
          color: palette.fg,
        }}
      >
        <EmblemIcon className="h-5 w-5" aria-hidden="true" />
      </div>
    );
  }

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 64 64"
      className={`${sizeClass} shrink-0 rounded-xl border`}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.ring,
      }}
    >
      <circle cx="32" cy="32" r="28" fill={palette.bg} />
      {/* Shoulders / attire */}
      <path
        d="M14 56 C14 44, 22 39, 32 39 C42 39, 50 44, 50 56 Z"
        fill={palette.fg}
        opacity="0.9"
      />
      {/* Head */}
      <circle
        cx="32"
        cy="25"
        r="10.5"
        fill="#F8FAFC"
        stroke={palette.fg}
        strokeWidth="2"
      />

      {role === 'predikant' && (
        <>
          {/* Clerical collar tab */}
          <rect x="28" y="39" width="8" height="4" rx="1" fill="#FFFFFF" />
          {/* Glasses */}
          <circle cx="28" cy="25" r="2.6" fill="none" stroke={palette.fg} strokeWidth="1.4" />
          <circle cx="36" cy="25" r="2.6" fill="none" stroke={palette.fg} strokeWidth="1.4" />
          <line x1="30.6" y1="25" x2="33.4" y2="25" stroke={palette.fg} strokeWidth="1.4" />
          {resolvedGender === 'male' ? (
            <path d="M22 22 C23 14, 41 14, 42 22" fill={palette.fg} />
          ) : (
            <path
              d="M21 27 C20 14, 44 14, 43 27 C41 18, 23 18, 21 27 Z"
              fill={palette.fg}
            />
          )}
        </>
      )}

      {role === 'ouderling' && (
        <>
          {resolvedGender === 'male' ? (
            <>
              {/* Collared shirt & lapel */}
              <path d="M27 39 L32 46 L37 39 Z" fill="#FFFFFF" />
              <path d="M30.5 40 L32 49 L33.5 40 Z" fill={palette.accent} />
              {/* Short cropped hair */}
              <path d="M22 21.5 C23 14, 41 14, 42 21.5 C38 18.5, 26 18.5, 22 21.5 Z" fill={palette.fg} />
            </>
          ) : (
            <>
              {/* Warm kerchief / lapel */}
              <path d="M26 39 L32 47 L38 39 Z" fill={palette.accent} />
              {/* Soft bob hair */}
              <path d="M21 26 C20 13, 44 13, 43 26 C40 19, 24 19, 21 26 Z" fill={palette.fg} />
            </>
          )}
          <circle cx="28.5" cy="25" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25" r="1.3" fill={palette.fg} />
          <path d="M28.5 30 Q32 32 35.5 30" fill="none" stroke={palette.fg} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      {role === 'lidmaat' && (
        <>
          {resolvedGender === 'male' ? (
            <>
              {/* Open collar cardigan */}
              <path d="M27 39 L32 47 L37 39 Z" fill="#FFFFFF" />
              {/* Silver/slate side-parted hair */}
              <path d="M22 22 C23 14.5, 41 14.5, 42 22 C37 18, 26 19, 22 22 Z" fill={palette.fg} />
            </>
          ) : (
            <>
              {/* Soft scarf */}
              <path d="M24 39 Q32 44 40 39 L37 46 L27 46 Z" fill={palette.accent} />
              <path d="M21.5 27 C21 14, 43 14, 42.5 27 C41 18, 23 18, 21.5 27 Z" fill={palette.fg} />
            </>
          )}
          <circle cx="28.5" cy="25.5" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25.5" r="1.3" fill={palette.fg} />
          <path d="M29 30.5 Q32 31.5 35 30.5" fill="none" stroke={palette.fg} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {role === 'rouende' && (
        <>
          {resolvedGender === 'male' ? (
            <>
              {/* Quiet dark collar shirt */}
              <path d="M27 39 L32 45 L37 39 Z" fill="#E2E8F0" />
              {/* Short hair */}
              <path d="M22 22 C23 14.5, 41 14.5, 42 22 C37 18.5, 26 18.5, 22 22 Z" fill={palette.fg} />
            </>
          ) : (
            <>
              {/* Soft muted shawl/scarf */}
              <path d="M23.5 39 Q32 45 40.5 39 L37.5 47 L26.5 47 Z" fill={palette.accent} opacity="0.85" />
              {/* Soft swept hair */}
              <path d="M21 26.5 C20.5 13.5, 43.5 13.5, 43 26.5 C40 18.5, 24 18.5, 21 26.5 Z" fill={palette.fg} />
            </>
          )}
          <circle cx="28.5" cy="25.5" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25.5" r="1.3" fill={palette.fg} />
          {/* Gentle, sorrowful line */}
          <path d="M29 31.2 Q32 29.8 35 31.2" fill="none" stroke={palette.fg} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {role === 'familielid' && (
        <>
          {resolvedGender === 'male' ? (
            <>
              <path d="M27 39 L32 46 L37 39 Z" fill="#FFFFFF" />
              <path d="M22 22 C23 14, 41 14, 42 22" fill={palette.fg} />
            </>
          ) : (
            <>
              <path d="M25 39 L32 45 L39 39 Z" fill="#FFFFFF" />
              <path d="M21 25 C20 13, 44 13, 43 25 C40 18, 24 18, 21 25 Z" fill={palette.fg} />
            </>
          )}
          <circle cx="28.5" cy="25" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25" r="1.3" fill={palette.fg} />
          <path d="M28.5 30.5 L35.5 30" fill="none" stroke={palette.fg} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {role === 'kerkverlater' && (
        <>
          {resolvedGender === 'male' ? (
            <>
              <path d="M27 39 L32 46 L37 39 Z" fill="#FFFFFF" />
              <path d="M22 21.5 C23 14, 41 14, 42 21.5 C37 18, 26 18, 22 21.5 Z" fill={palette.fg} />
            </>
          ) : (
            <>
              <path d="M24 39 Q32 44 40 39 L37 46 L27 46 Z" fill={palette.accent} />
              <path d="M21 27 C20 13.5, 44 13.5, 43 27 C40 18.5, 24 18.5, 21 27 Z" fill={palette.fg} />
            </>
          )}
          <circle cx="28.5" cy="25.5" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25.5" r="1.3" fill={palette.fg} />
          <path d="M29 31 Q32 29.8 35 31" fill="none" stroke={palette.fg} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {role === 'custom' && (
        <>
          {resolvedGender === 'male' ? (
            <>
              <path d="M27 39 L32 45 L37 39 Z" fill="#FFFFFF" />
              <path d="M22 21.5 C23.5 14.5, 40.5 14.5, 42 21.5" fill={palette.fg} />
            </>
          ) : (
            <>
              <path d="M25 39 Q32 44 39 39 L36 45 L28 45 Z" fill={palette.accent} />
              <path d="M21 26 C21 13.5, 43 13.5, 43 26 C40 18.5, 24 18.5, 21 26 Z" fill={palette.fg} />
            </>
          )}
          <circle cx="28.5" cy="25" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25" r="1.3" fill={palette.fg} />
          <path d="M28 30 Q32 32.5 36 30" fill="none" stroke={palette.fg} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {role === 'participant' && (
        <>
          <path d="M27 39 L32 45 L37 39 Z" fill="#FFFFFF" />
          <path d="M22 23 C23 14, 41 14, 42 23" fill={palette.fg} />
          <circle cx="28.5" cy="25" r="1.3" fill={palette.fg} />
          <circle cx="35.5" cy="25" r="1.3" fill={palette.fg} />
          <path d="M28.5 30 Q32 32.5 35.5 30" fill="none" stroke={palette.fg} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      {role === 'supervisor' && (
        <>
          <path d="M24 39 L28 55 L31 55 L28 39 Z" fill={palette.accent} />
          <path d="M40 39 L36 55 L33 55 L36 39 Z" fill={palette.accent} />
          <circle cx="28" cy="25" r="2.3" fill="none" stroke={palette.fg} strokeWidth="1.3" />
          <circle cx="36" cy="25" r="2.3" fill="none" stroke={palette.fg} strokeWidth="1.3" />
          <line x1="30.3" y1="25" x2="33.7" y2="25" stroke={palette.fg} strokeWidth="1.3" />
          <path d="M22 22 C24 14, 40 14, 42 22" fill={palette.fg} />
        </>
      )}

      {role === 'context' && (
        <>
          <circle cx="32" cy="32" r="18" fill={palette.bg} stroke={palette.fg} strokeWidth="1.8" />
          <polygon points="32,18 37,32 32,46 27,32" fill={palette.accent} />
          <circle cx="32" cy="32" r="2.5" fill="#FFFFFF" />
        </>
      )}
    </svg>
  );
}
