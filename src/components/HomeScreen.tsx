import React from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Flame,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { getAvatarById } from '../data/avatars';
import { getStageForLevel, STAGES } from '../data/questions';
import { PlayerProfile, SavedProgress } from '../types/quiz';
import { getAccentClasses } from '../utils/profileUtils';
import { getShinobiRank } from '../utils/storage';
import { useAnimatedNumber } from '../utils/useAnimatedNumber';
import {
  ChakraGemIcon,
  ImageWithFallback,
  KonohaLeafSymbol,
  RankBadge,
  SharinganEmblem,
  ShinobiAvatarDisplay,
  ShinobiCoinIcon,
} from './ShinobiGraphics';

interface HomeScreenProps {
  profile: PlayerProfile;
  progress: SavedProgress;
  onStartNewOrContinue: () => void;
  onSelectLevel: (level: number) => void;
  onOpenProfile: () => void;
  onRequestReset: () => void;
  onOpenVictory: () => void;
}

/* ─── Ambient particle dots for hero ──────────────────────────────────────── */
const PARTICLES = [
  { cx: '12%',  cy: '28%', size: 2, delay: '0s',    dur: '7s',  color: '#ff7a1a' },
  { cx: '88%',  cy: '18%', size: 1.5, delay: '1.3s', dur: '9s',  color: '#fbbf24' },
  { cx: '72%',  cy: '74%', size: 2.5, delay: '0.6s', dur: '8s',  color: '#ef4444' },
  { cx: '23%',  cy: '65%', size: 1,   delay: '2.1s', dur: '11s', color: '#ff7a1a' },
  { cx: '55%',  cy: '12%', size: 1.5, delay: '3.4s', dur: '10s', color: '#fbbf24' },
  { cx: '40%',  cy: '85%', size: 1,   delay: '1.8s', dur: '6s',  color: '#f97316' },
  { cx: '94%',  cy: '55%', size: 2,   delay: '0.4s', dur: '12s', color: '#fbbf24' },
  { cx: '7%',   cy: '50%', size: 1.5, delay: '2.7s', dur: '8s',  color: '#ef4444' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  progress,
  onStartNewOrContinue,
  onSelectLevel,
  onOpenProfile,
  onRequestReset,
  onOpenVictory,
}) => {
  const hasProgress     = progress.completedLevels.length > 0 || progress.highestUnlockedLevel > 1;
  const activeLevel     = progress.highestUnlockedLevel;
  const activeStage     = getStageForLevel(activeLevel);
  const completedCount  = progress.completedLevels.length;
  const percentComplete = Math.round((completedCount / 50) * 100);
  const rank            = getShinobiRank(completedCount);
  const accent          = getAccentClasses(profile.accentId);
  const activeAvatar    = getAvatarById(profile.avatarId);

  const animatedScore = useAnimatedNumber(progress.totalScore);
  const animatedCoins = useAnimatedNumber(progress.totalCoins);
  const animatedGems  = useAnimatedNumber(progress.totalGems);

  const scrollToMap = () => {
    document.getElementById('trial-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">

      {/* ═══════════════════════════════════════════════════════════════════
          HERO — CINEMATIC EDITORIAL COMPOSITION
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: 'clamp(640px, 92vh, 820px)' }}
        aria-label="Naruto Ultimate Quiz – Hero"
      >

        {/* ── BG Layer 1: Atmospheric Village Backdrop ─────────────────── */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <ImageWithFallback
            src="/src/assets/images/konoha_hero_backdrop_1795346401696.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.22]"
          />
          {/* Deep cinematic grade — no flat overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: [
                'radial-gradient(ellipse 85% 70% at 68% 38%, rgba(255,90,0,0.11) 0%, transparent 60%)',
                'linear-gradient(108deg, #0a0812 0%, rgba(10,8,18,0.82) 42%, rgba(16,10,22,0.6) 70%, #0d0917 100%)',
                'linear-gradient(180deg, rgba(10,8,18,0.5) 0%, transparent 55%, rgba(10,8,18,0.98) 100%)',
              ].join(', '),
            }}
          />
        </div>

        {/* ── BG Layer 2: Ambient SVG Particles ───────────────────────── */}
        <svg
          className="pointer-events-none absolute inset-0 z-0 w-full h-full"
          aria-hidden="true"
          style={{ opacity: 0.55 }}
        >
          {PARTICLES.map((p, i) => (
            <circle
              key={i}
              cx={p.cx}
              cy={p.cy}
              r={p.size}
              fill={p.color}
              style={{
                animation: `ember-drift ${p.dur} ${p.delay} linear infinite`,
                transformOrigin: `${p.cx} ${p.cy}`,
              }}
            />
          ))}
        </svg>

        {/* ── BG Layer 3: Japanese Calligraphy Watermark ───────────────── */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-display font-black text-white leading-none tracking-tighter"
          style={{
            fontSize: 'clamp(120px, 20vw, 260px)',
            opacity: 0.028,
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            letterSpacing: '-0.04em',
            right: '-0.05em',
          }}
        >
          火影
        </div>

        {/* ── MAIN CONTENT ─────────────────────────────────────────────── */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col h-full"
          style={{ minHeight: 'clamp(640px, 92vh, 820px)' }}>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-6 lg:gap-10 items-center pt-10 sm:pt-12 lg:pt-16 pb-0">

            {/* ── LEFT: EDITORIAL TEXT COLUMN ──────────────────────────── */}
            <div className="flex flex-col gap-5 lg:gap-6">

              {/* Pre-title eyebrow */}
              <div
                className="animate-slide-in-left delay-100 flex items-center gap-3 w-fit"
              >
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
                  style={{
                    background: 'rgba(255,122,26,0.12)',
                    border: '1px solid rgba(255,122,26,0.28)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <KonohaLeafSymbol size={13} className="text-orange-400 shrink-0" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-orange-300">
                    S-Rank Shinobi Exam
                  </span>
                </span>
                <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-white/35">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Trials Active
                </span>
              </div>

              {/* Main title — word-by-word cinematic reveal */}
              <div className="overflow-hidden">
                <h1 className="font-display font-black uppercase leading-[0.86] tracking-tight">
                  {/* Line 1 */}
                  <span
                    className="animate-hero-word delay-150 block"
                    style={{ fontSize: 'clamp(48px, 9vw, 108px)' }}
                  >
                    <span className="text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
                      Naruto
                    </span>
                  </span>
                  {/* Line 2 — shimmer accent */}
                  <span
                    className="animate-hero-word delay-250 block"
                    style={{ fontSize: 'clamp(48px, 9vw, 108px)' }}
                  >
                    <span
                      className="text-shimmer"
                      style={{ filter: 'drop-shadow(0 0 32px rgba(255,122,26,0.45))' }}
                    >
                      Ultimate
                    </span>
                  </span>
                  {/* Line 3 */}
                  <span
                    className="animate-hero-word delay-350 block"
                    style={{ fontSize: 'clamp(48px, 9vw, 108px)' }}
                  >
                    <span className="text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
                      Quiz
                    </span>
                  </span>
                </h1>
              </div>

              {/* Thin decorative rule */}
              <div className="animate-fade-up delay-400 flex items-center gap-4 w-full max-w-sm">
                <div className="hero-rule flex-1" />
                <SharinganEmblem size={18} spinning className="shrink-0 opacity-70" />
                <div className="hero-rule flex-1" />
              </div>

              {/* Supporting copy */}
              <p
                className="animate-fade-up delay-450 text-white/65 leading-relaxed max-w-[500px]"
                style={{ fontSize: 'clamp(14px, 1.4vw, 16px)' }}
              >
                Ascend from Academy Student to&nbsp;
                <strong className="text-amber-300 font-semibold">Hokage</strong>&nbsp;
                across 50 lore trials. Answer on your first strike and activate the&nbsp;
                <strong className="text-orange-400 font-semibold">2× Chakra Multiplier&nbsp;(200 pts)</strong>.
                Progress saves automatically — your rank is permanent.
              </p>

              {/* Player status mini-bar */}
              <div
                className="animate-fade-up delay-500 flex flex-wrap items-center gap-2.5"
              >
                {/* Avatar + name */}
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="flex items-center gap-2.5 rounded-2xl px-3 py-2 cursor-pointer transition-all duration-200 hover:bg-white/8 group"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                  aria-label="Open player profile"
                >
                  <ShinobiAvatarDisplay
                    avatarId={profile.avatarId}
                    avatarBgId={profile.avatarBgId}
                    frameId={profile.frameId}
                    size="sm"
                  />
                  <div className="text-left">
                    <div className="text-[11px] text-white/40 font-mono leading-none mb-0.5">{profile.playerId}</div>
                    <div className="text-xs font-bold text-white/85 group-hover:text-white transition-colors leading-none">
                      {profile.playerName}
                    </div>
                  </div>
                  <RankBadge rank={rank} className="ml-1 hidden sm:flex" />
                </button>

                {/* Score chip */}
                <div className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                  style={{ background: 'rgba(255,122,26,0.12)', border: '1px solid rgba(255,122,26,0.22)' }}>
                  <Trophy className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                  <span className="font-mono text-xs font-bold text-orange-100 tabular-nums">
                    {animatedScore.toLocaleString()}
                  </span>
                </div>

                {/* Coin chip */}
                <div className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                  style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.22)' }}>
                  <ShinobiCoinIcon size={14} />
                  <span className="font-mono text-xs font-bold text-amber-200 tabular-nums">
                    {animatedCoins.toLocaleString()}
                  </span>
                </div>

                {/* Gem chip */}
                <div className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                  style={{ background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.22)' }}>
                  <ChakraGemIcon size={14} />
                  <span className="font-mono text-xs font-bold text-sky-200 tabular-nums">
                    {animatedGems.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* CTA row */}
              <div className="animate-fade-up delay-600 flex flex-wrap items-center gap-3">
                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={onStartNewOrContinue}
                  className="btn-hero-cta inline-flex items-center gap-3 rounded-2xl px-7 py-4 text-sm sm:text-base font-black group"
                >
                  <Play className="h-5 w-5 fill-current shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>
                    {hasProgress
                      ? `Resume — Level ${activeLevel}`
                      : 'Begin Shinobi Trial'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                {/* Secondary — scroll to map */}
                <button
                  type="button"
                  onClick={scrollToMap}
                  className="btn-secondary inline-flex items-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold"
                >
                  <span>50 Trials Map</span>
                  <ChevronDown className="h-4 w-4 text-orange-400 shrink-0" />
                </button>

                {/* Victory CTA */}
                {progress.hasCompletedAll && (
                  <button
                    type="button"
                    onClick={onOpenVictory}
                    className="btn-gold inline-flex items-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold"
                  >
                    <Award className="h-4 w-4 shrink-0" />
                    <span>Hokage Record</span>
                  </button>
                )}

                {/* Reset — ghost icon button */}
                {hasProgress && (
                  <button
                    type="button"
                    onClick={onRequestReset}
                    title="Reset game progress"
                    className="h-[52px] w-[52px] rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer group"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <RotateCcw className="h-4 w-4 text-white/35 group-hover:text-red-400 transition-colors" />
                  </button>
                )}
              </div>

              {/* Quick stats strip — 4 pillars */}
              <div
                className="animate-fade-up delay-700 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1"
              >
                {[
                  { n: '50',   label: 'Progressive Trials',    color: '#ff7a1a' },
                  { n: '2×',   label: 'First-Strike Bonus',    color: '#fbbf24' },
                  { n: '200',  label: 'Max Points Per Level',   color: '#10b981' },
                  { n: '∞',    label: 'Auto-Saved Progress',    color: '#38bdf8' },
                ].map(({ n, label, color }) => (
                  <div
                    key={label}
                    className="rounded-xl px-3 py-2.5 flex items-center gap-2.5 transition-all duration-200 hover:bg-white/5"
                    style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <span
                      className="font-display font-black text-xl tabular-nums leading-none shrink-0"
                      style={{ color }}
                    >
                      {n}
                    </span>
                    <span className="text-[11px] text-white/50 leading-tight font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: CHARACTER ARTWORK PANEL ───────────────────────── */}
            <div className="relative hidden lg:flex items-center justify-center">

              {/* Pulsing ambient halo */}
              <div
                className="animate-halo-breathe pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 50% 55%, rgba(255,120,0,0.28) 0%, rgba(220,38,38,0.12) 45%, transparent 70%)',
                }}
              />

              {/* Outer orbit ring */}
              <div
                className="animate-ring-orbit pointer-events-none absolute"
                style={{
                  width: '110%',
                  height: '110%',
                  borderRadius: '50%',
                  border: '1px dashed rgba(255,122,26,0.18)',
                }}
              />
              {/* Inner counter-orbit */}
              <div
                className="animate-ring-orbit-rev pointer-events-none absolute"
                style={{
                  width: '80%',
                  height: '80%',
                  borderRadius: '50%',
                  border: '1px solid rgba(251,191,36,0.1)',
                }}
              />

              {/* Main artwork card */}
              <div
                className="animate-card-reveal delay-300 relative z-10 overflow-hidden group cursor-pointer"
                style={{
                  borderRadius: '2.25rem',
                  border: '1.5px solid rgba(255,122,26,0.35)',
                  boxShadow: [
                    '0 0 0 1px rgba(255,122,26,0.12)',
                    '0 24px 70px rgba(0,0,0,0.75)',
                    '0 0 60px rgba(255,90,0,0.18)',
                  ].join(', '),
                  width: '100%',
                  maxWidth: '400px',
                }}
                onClick={onOpenProfile}
              >
                {/* Scan-line shimmer — purely CSS */}
                <div
                  className="pointer-events-none absolute z-20 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,200,100,0.6) 50%, transparent 100%)',
                    animation: 'none',
                    top: '30%',
                    transition: 'opacity 0.3s',
                  }}
                />

                {/* Character photo */}
                <div className="relative overflow-hidden" style={{ height: 'clamp(320px, 42vh, 420px)' }}>
                  <img
                    src="/src/assets/images/avatar_uzumaki_hero_1795373260680.jpg"
                    alt="Naruto Uzumaki — Seventh Hokage"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="eager"
                  />

                  {/* Cinematic bottom vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(180deg, transparent 45%, rgba(12,9,20,0.6) 72%, #0c0914 100%)',
                    }}
                  />

                  {/* Top-left ID badge */}
                  <div
                    className="absolute top-4 left-4 flex items-center gap-2 rounded-xl px-3 py-1.5"
                    style={{
                      background: 'rgba(0,0,0,0.72)',
                      border: '1px solid rgba(255,122,26,0.4)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <KonohaLeafSymbol size={14} className="text-orange-400 shrink-0" />
                    <span className="font-mono text-[11px] font-bold text-white tracking-widest">
                      UZUMAKI · VII
                    </span>
                  </div>

                  {/* Top-right Sharingan */}
                  <div className="absolute top-4 right-4 opacity-80">
                    <SharinganEmblem size={28} spinning />
                  </div>

                  {/* Bottom quote */}
                  <div className="absolute bottom-3 inset-x-4 text-center">
                    <p className="text-[11px] italic text-amber-100/70 leading-snug font-medium">
                      "I never go back on my word — that is my ninja way!"
                    </p>
                  </div>
                </div>

                {/* Card footer — player identity strip */}
                <div
                  className="flex items-center justify-between gap-3 px-5 py-3.5"
                  style={{ background: '#0d0a16', borderTop: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ShinobiAvatarDisplay
                      avatarId={profile.avatarId}
                      avatarBgId={profile.avatarBgId}
                      frameId={profile.frameId}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] text-white/35 font-mono uppercase tracking-wider">Your Operative</div>
                      <div className="text-xs font-bold text-white/90 truncate">{profile.playerName}</div>
                    </div>
                  </div>
                  <RankBadge rank={rank} />
                </div>
              </div>

              {/* Floating score badge — bottom-left */}
              <div
                className="animate-badge-float absolute -bottom-2 -left-4 z-20 rounded-2xl p-px cursor-default select-none"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                  boxShadow: '0 8px 24px rgba(245,158,11,0.4)',
                }}
              >
                <div
                  className="rounded-[14px] flex items-center gap-2 px-3.5 py-2"
                  style={{ background: '#16111f' }}
                >
                  <Trophy className="h-4 w-4 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-[9px] font-mono text-white/40 uppercase">Score</div>
                    <div className="text-xs font-mono font-black text-amber-200 tabular-nums leading-tight">
                      {animatedScore.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating gem badge — top-right */}
              <div
                className="animate-badge-float-alt absolute -top-2 -right-4 z-20 rounded-2xl p-px cursor-default select-none"
                style={{
                  background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
                  boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
                }}
              >
                <div
                  className="rounded-[14px] flex items-center gap-2 px-3 py-1.5"
                  style={{ background: '#16111f' }}
                >
                  <ChakraGemIcon size={14} />
                  <span className="text-xs font-mono font-black text-sky-200 tabular-nums">
                    {animatedGems.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── PROGRESS BAR + STAGE INFO ─────────────────────────────── */}
          <div
            className="animate-fade-up delay-800 relative z-10 mx-0 mt-6 mb-0 rounded-2xl sm:rounded-3xl overflow-hidden"
            style={{
              background: 'rgba(14,10,22,0.78)',
              border: '1px solid rgba(255,255,255,0.09)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="px-5 sm:px-7 pt-4 pb-5">
              {/* Top row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="h-7 w-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(255,122,26,0.18)', border: '1px solid rgba(255,122,26,0.3)' }}
                  >
                    <Zap className="h-3.5 w-3.5 text-orange-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white/85">
                      Level {activeLevel}
                    </span>
                    <span className="text-white/30 mx-1.5">·</span>
                    <span className="text-xs text-orange-400 font-semibold">{activeStage.title}</span>
                    <span className="text-white/30 mx-1.5">·</span>
                    <span className="text-[11px] text-white/40 font-mono">{activeStage.difficulty}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-emerald-400 font-bold">
                    {completedCount} / 50 cleared
                  </span>
                  <span className="text-[11px] font-mono text-white/35 font-semibold">
                    {percentComplete}%
                  </span>
                </div>
              </div>

              {/* Progress track */}
              <div
                className="relative h-2 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.max(percentComplete, completedCount > 0 ? 2 : 0)}%`,
                    background: 'linear-gradient(90deg, #ff7a1a 0%, #fbbf24 50%, #10b981 100%)',
                    boxShadow: '0 0 10px rgba(255,122,26,0.55)',
                  }}
                />
                {/* Milestone ticks at 30%, 60%, 90% */}
                {[30, 60, 90].map((pct) => (
                  <div
                    key={pct}
                    className="absolute top-0 bottom-0 w-px opacity-30"
                    style={{ left: `${pct}%`, background: 'rgba(255,255,255,0.4)' }}
                  />
                ))}
              </div>
            </div>

            {/* Scroll-down hint */}
            <button
              type="button"
              onClick={scrollToMap}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-[11px] font-mono text-white/30 hover:text-orange-400 transition-colors cursor-pointer"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              <span>View all 50 trials</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* ── Lore Marquee Strip ───────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, #ff7a1a 0%, #ea580c 35%, #dc2626 65%, #ea580c 85%, #ff7a1a 100%)',
          height: '36px',
        }}
        aria-hidden="true"
      >
        <div
          className="animate-marquee-left absolute flex items-center gap-10 h-full px-6 whitespace-nowrap"
          style={{ width: 'max-content' }}
        >
          {Array.from({ length: 4 }).flatMap(() => [
            '🍥 Naruto Ultimate Quiz',
            '⚡ 2× First-Strike Bonus',
            '🏆 50 Progressive Trials',
            '💎 Gem Milestones at Lv 15 · 30 · 45 · 50',
            '🔥 Academy Student → Hokage',
            '👁 Test Your Shinobi Knowledge',
            '🌿 Will of Fire Initiative',
          ]).map((item, i) => (
            <span key={i} className="text-white/90 font-bold text-xs font-mono tracking-widest uppercase">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          50-LEVEL PROGRESSION MAP
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="trial-map"
        className="py-14 sm:py-20"
        style={{ background: '#0c0a10' }}
        aria-labelledby="trial-map-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12">

          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-bold uppercase tracking-widest text-orange-400"
              style={{ background: 'rgba(255,122,26,0.1)', border: '1px solid rgba(255,122,26,0.2)' }}
            >
              <KonohaLeafSymbol size={13} className="text-orange-400" />
              <span>Interactive Progression Grid</span>
            </div>
            <h2
              id="trial-map-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white tracking-wide mb-3"
            >
              The 50 Shinobi Trials
            </h2>
            <p className="text-sm sm:text-base text-white/55">
              Conquer every stage from Academy Graduation to the Fourth Great Ninja War.
              Click any unlocked level to play or replay.
            </p>
          </div>

          {/* Stage columns */}
          <div className="space-y-6">
            {STAGES.map((stage, stageIdx) => {
              const levels = Array.from(
                { length: stage.endLevel - stage.startLevel + 1 },
                (_, i) => stage.startLevel + i,
              );
              const stageCleared = levels.filter((l) => progress.completedLevels.includes(l)).length;
              const stagePct     = Math.round((stageCleared / levels.length) * 100);
              const isFullClear  = stageCleared === levels.length;

              return (
                <div
                  key={stage.difficulty}
                  className="surface-dark-card rounded-3xl overflow-hidden"
                  style={{
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Stage header */}
                  <div
                    className="relative overflow-hidden"
                    style={{ background: '#151120' }}
                  >
                    {/* Faint stage artwork tint */}
                    <ImageWithFallback
                      src={stage.imageSrc}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-[0.12] pointer-events-none"
                    />
                    <div className="relative flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div
                          className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl shrink-0 font-display font-black text-lg"
                          style={{
                            background: `linear-gradient(135deg, ${stage.accentHex}30, ${stage.accentHex}10)`,
                            border: `1.5px solid ${stage.accentHex}50`,
                            color: stage.accentHex,
                          }}
                        >
                          {stageIdx + 1}
                        </div>
                        <div>
                          <div
                            className="text-[10px] font-mono font-bold uppercase tracking-widest mb-0.5"
                            style={{ color: stage.accentHex + 'cc' }}
                          >
                            {stage.rangeLabel} · {stage.difficulty}
                          </div>
                          <h3 className="font-display text-lg sm:text-2xl font-bold uppercase text-white leading-tight">
                            {stage.title}
                            <span className="ml-2 text-xs text-white/30 font-normal font-sans normal-case">
                              {stage.japaneseSubtitle}
                            </span>
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {/* Stage progress */}
                        <div className="flex items-center gap-2">
                          <div
                            className="h-1.5 rounded-full overflow-hidden shrink-0"
                            style={{ width: '72px', background: 'rgba(255,255,255,0.1)' }}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${stagePct}%`,
                                background: stage.accentHex,
                                boxShadow: `0 0 6px ${stage.accentHex}80`,
                              }}
                            />
                          </div>
                          <span className="font-mono text-xs font-bold text-white/70 tabular-nums whitespace-nowrap">
                            {stageCleared}/{levels.length}
                          </span>
                        </div>

                        {isFullClear && (
                          <div
                            className="flex h-7 w-7 items-center justify-center rounded-full"
                            style={{ background: '#10b981', boxShadow: '0 0 12px rgba(16,185,129,0.5)' }}
                          >
                            <Check className="h-4 w-4 text-white stroke-[3]" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Level tiles */}
                  <div
                    className="p-4 sm:p-6"
                    style={{ background: '#100e1a' }}
                  >
                    <div
                      className="grid gap-2"
                      style={{
                        gridTemplateColumns: 'repeat(auto-fill, minmax(52px, 1fr))',
                      }}
                    >
                      {levels.map((lvl) => {
                        const isCompleted = progress.completedLevels.includes(lvl);
                        const isCurrent   = lvl === activeLevel && !progress.hasCompletedAll;
                        const isUnlocked  = lvl <= progress.highestUnlockedLevel;
                        const outcome     = progress.levelOutcomes[lvl];
                        const is2x        = outcome?.attemptSolved === 1;
                        const isMilestone = lvl % 15 === 0 || lvl === 50;

                        let tileClass = 'level-tile-locked';
                        if (isCompleted) tileClass = 'level-tile-cleared';
                        else if (isCurrent) tileClass = 'level-tile-current';
                        else if (isUnlocked) tileClass = 'level-tile-unlocked';

                        return (
                          <button
                            key={lvl}
                            type="button"
                            disabled={!isUnlocked}
                            onClick={() => isUnlocked && onSelectLevel(lvl)}
                            className={`relative flex flex-col items-center justify-center rounded-xl h-14 font-mono transition-all cursor-pointer ${tileClass}`}
                            title={
                              isCompleted
                                ? `Level ${lvl} cleared${is2x ? ' — 2× first try' : ''}`
                                : isUnlocked
                                ? `Play Level ${lvl}`
                                : `Locked — clear Level ${lvl - 1} first`
                            }
                          >
                            <span className="text-sm font-bold tabular-nums leading-none">{lvl}</span>

                            {isCompleted && (
                              <div className="flex items-center gap-0.5 mt-0.5">
                                <Check className="h-2.5 w-2.5 stroke-[3] shrink-0" />
                                {is2x && <span className="text-[9px] text-amber-300 font-bold">2×</span>}
                              </div>
                            )}

                            {!isUnlocked && !isCompleted && (
                              <Lock className="h-2.5 w-2.5 mt-0.5 opacity-40" />
                            )}

                            {isMilestone && isUnlocked && (
                              <span
                                className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full flex items-center justify-center"
                                style={{ background: '#0ea5e9', boxShadow: '0 0 8px rgba(14,165,233,0.6)' }}
                              >
                                <Sparkles className="h-2.5 w-2.5 text-white" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-white/50 rounded-2xl px-6 py-4"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {[
              { color: '#10b981', label: 'Cleared' },
              { color: '#ff7a1a', label: 'Current Mission' },
              { color: 'rgba(255,255,255,0.3)', label: 'Unlocked' },
              { color: 'rgba(255,255,255,0.08)', label: 'Locked', border: '1px solid rgba(255,255,255,0.08)' },
              { color: '#0ea5e9', label: 'Gem Milestone', gem: true },
            ].map(({ color, label, border, gem }) => (
              <span key={label} className="flex items-center gap-2">
                <span
                  className="h-4 w-4 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: color + (gem ? '' : '40'), border: border ?? `1.5px solid ${color}` }}
                >
                  {gem && <Sparkles className="h-2.5 w-2.5 text-white" />}
                </span>
                <span>{label}</span>
              </span>
            ))}
            <span className="flex items-center gap-2">
              <span
                className="h-4 w-4 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(251,191,36,0.3)', border: '1.5px solid #fbbf24' }}
              >
                <span className="text-[8px] font-bold text-amber-300">2×</span>
              </span>
              <span>First-Strike Clear</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
