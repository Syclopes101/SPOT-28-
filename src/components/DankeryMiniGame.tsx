import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Gamepad2, Trophy, Play, RotateCcw, MessageCircle, Flame } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../data/spot28Config';

interface FallingItem {
  id: number;
  x: number; // percentage 8..92
  y: number; // percentage 0..100
  speed: number;
  kind: 'nug' | 'dab' | 'donut' | 'gummy' | 'seeds';
  points: number;
  label: string;
  color: string;
}

const ITEM_TYPES: Omit<FallingItem, 'id' | 'x' | 'y' | 'speed'>[] = [
  { kind: 'nug', points: 15, label: 'PURPLE NUG', color: '#A855F7' },
  { kind: 'gummy', points: 20, label: '50MG CUBE', color: '#EC4899' },
  { kind: 'donut', points: 25, label: 'HASH DONUT', color: '#22C55E' },
  { kind: 'dab', points: 35, label: '710 DIAMOND', color: '#F59E0B' },
  { kind: 'seeds', points: -20, label: 'STICKS & SEEDS!', color: '#EF4444' },
];

export const DankeryMiniGame: React.FC = () => {
  const { settings } = useStore();

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem('dankery_arcade_high_v1') ?? '0');
    } catch {
      return 0;
    }
  });
  const [timeLeft, setTimeLeft] = useState(25);
  const [jarX, setJarX] = useState(50);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [popText, setPopText] = useState<{ text: string; good: boolean } | null>(null);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const jarXRef = useRef(50);
  const scoreRef = useRef(0);
  const nextIdRef = useRef(1);

  const updateJarFromClientX = useCallback((clientX: number) => {
    if (!arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(10, Math.min(90, pct));
    jarXRef.current = clamped;
    setJarX(clamped);
  }, []);

  const startGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(25);
    setItems([]);
    setPopText(null);
    setGameState('playing');
  };

  // Countdown timer
  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  // Save high score on finish
  useEffect(() => {
    if (gameState === 'finished' && score > highScore) {
      setHighScore(score);
      try {
        window.localStorage.setItem('dankery_arcade_high_v1', String(score));
      } catch {
        // Ignore
      }
    }
  }, [gameState, score, highScore]);

  // Keyboard support (Left/Right / A/D)
  useEffect(() => {
    if (gameState !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        const next = Math.max(10, jarXRef.current - 9);
        jarXRef.current = next;
        setJarX(next);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        const next = Math.min(90, jarXRef.current + 9);
        jarXRef.current = next;
        setJarX(next);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState]);

  // Main 60fps-style Arcade Loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    let lastSpawn = performance.now();
    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      // Spawn new item every ~430ms
      if (now - lastSpawn > 430) {
        lastSpawn = now;
        // Weight spawn so good items appear ~76% of the time, sticks/seeds ~24%
        const roll = Math.random();
        const template =
          roll < 0.24
            ? ITEM_TYPES[4]
            : ITEM_TYPES[Math.floor(Math.random() * 4)];

        const newItem: FallingItem = {
          id: nextIdRef.current++,
          x: 10 + Math.random() * 80,
          y: -6,
          speed: 36 + Math.random() * 26,
          ...template,
        };
        setItems((cur) => [...cur, newItem]);
      }

      setItems((cur) => {
        const surviving: FallingItem[] = [];
        for (const item of cur) {
          const nextY = item.y + item.speed * dt;
          // Check catch zone near bottom (y between 78% and 92%)
          const caught =
            nextY >= 77 &&
            nextY <= 92 &&
            Math.abs(item.x - jarXRef.current) < 13;

          if (caught) {
            const nextScore = Math.max(0, scoreRef.current + item.points);
            scoreRef.current = nextScore;
            setScore(nextScore);
            setPopText({
              text:
                item.points > 0
                  ? `+${item.points} ${item.label}!`
                  : `${item.points} STICKS & SEEDS!`,
              good: item.points > 0,
            });
            continue;
          }

          if (nextY < 104) {
            surviving.push({ ...item, y: nextY });
          }
        }
        return surviving;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [gameState]);

  const unlockedPerk =
    score >= 220
      ? {
          code: 'DANK-LEGEND-10',
          perk: '10% OFF + FREE KING-SIZE PAPERS ON YOUR NEXT VISIT',
          tier: '710 TERP GOD',
        }
      : score >= 120
        ? {
            code: 'DANK-SESH-PERK',
            perk: 'FREE PACK OF DANKERY ROLLING PAPERS WITH ANY PURCHASE',
            tier: 'PROPER STONER',
          }
        : null;

  const renderFallingSprite = (kind: FallingItem['kind']) => {
    switch (kind) {
      case 'nug':
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#060A07] bg-gradient-to-br from-[#A855F7] to-[#22C55E] text-xs font-extrabold text-white shadow-md">
            BUD
          </div>
        );
      case 'dab':
        return (
          <div className="flex h-10 w-10 rotate-45 items-center justify-center rounded-lg border-2 border-[#060A07] bg-gradient-to-br from-[#FDE047] to-[#F59E0B] shadow-md">
            <span className="-rotate-45 font-mono text-[9px] font-extrabold text-[#060A07]">
              710
            </span>
          </div>
        );
      case 'donut':
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#22C55E] bg-[#F59E0B] font-mono text-[9px] font-extrabold text-[#060A07] shadow-md">
            ROLL
          </div>
        );
      case 'gummy':
        return (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#060A07] bg-gradient-to-br from-[#EC4899] to-[#F59E0B] font-mono text-[9px] font-extrabold text-white shadow-md">
            50mg
          </div>
        );
      case 'seeds':
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#EF4444] font-mono text-[9px] font-extrabold text-white shadow-md">
            SEED!
          </div>
        );
    }
  };

  return (
    <section
      id="arcade"
      className="bg-club-dots-dark scroll-mt-20 border-b-2 border-[#060A07] bg-[#060A07] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Arcade Instructions & Live Scoreboard */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#060A07] bg-gradient-to-r from-[#22C55E] via-[#4ADE80] to-[#FDE047] px-4 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#060A07]">
              <Gamepad2 className="h-4 w-4" />
              <span>DANKERY MINI-GAME · WIN IN-STORE PERKS</span>
            </div>

            <h2 className="mt-4 font-brand text-4xl font-bold uppercase leading-none tracking-wide text-white sm:text-5xl">
              Play <span className="text-[#4ADE80]">&ldquo;Catch The Dank&rdquo;</span>
              <br />
              Dodge Sticks &amp; Seeds!
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Slide the <strong className="text-white">Dankery Stash Jar</strong> with
              your mouse, finger, or arrow keys for 25 seconds. Catch falling{' '}
              <strong className="text-[#C084FC]">Purple Nugs (+15)</strong>,{' '}
              <strong className="text-[#F472B6]">50mg Cubes (+20)</strong>,{' '}
              <strong className="text-[#4ADE80]">Hash Donuts (+25)</strong> &amp;{' '}
              <strong className="text-[#FBBF24]">710 Diamonds (+35)</strong>. Score{' '}
              <strong className="text-[#4ADE80]">120+ points</strong> to unlock a real
              WhatsApp perk code for 168 Hydrangea Ave!
            </p>

            {/* Point Legend */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                { badge: 'BUD', name: 'Purple Zaza', pts: '+15 pts', bg: 'bg-[#A855F7]' },
                { badge: '50mg', name: 'Rosin Cube', pts: '+20 pts', bg: 'bg-[#EC4899]' },
                { badge: 'ROLL', name: 'Hash Donut', pts: '+25 pts', bg: 'bg-[#22C55E] text-[#060A07]' },
                { badge: '710', name: 'THCA Diamond', pts: '+35 pts', bg: 'bg-[#F59E0B] text-[#060A07]' },
                { badge: 'SEED', name: 'Sticks & Seeds', pts: '-20 pts', bg: 'bg-[#EF4444]' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#0E1711] p-2"
                >
                  <span
                    className={`flex h-7 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[9px] font-extrabold ${row.bg}`}
                  >
                    {row.badge}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] font-bold text-white">
                      {row.name}
                    </p>
                    <p className="font-mono text-[10px] font-extrabold text-[#4ADE80]">
                      {row.pts}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Best Score Strip */}
            <div className="mt-5 flex items-center justify-between rounded-2xl border-2 border-[#4ADE80]/40 bg-[#0E1711] px-4 py-3 font-mono text-xs">
              <span className="inline-flex items-center gap-2 font-bold text-white">
                <Trophy className="h-4 w-4 text-[#FBBF24]" />
                YOUR PERSONAL BEST
              </span>
              <span className="text-base font-extrabold text-[#4ADE80]">
                {highScore} PTS
              </span>
            </div>
          </div>

          {/* RIGHT: Interactive Playable Arcade Cabinet */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border-4 border-white bg-[#0E1711] p-3 shadow-[8px_8px_0px_#22C55E]">
              {/* Top HUD */}
              <div className="flex items-center justify-between rounded-2xl border-2 border-[#060A07] bg-white px-4 py-2.5 text-[#060A07]">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-[#15803D]" />
                  <span className="font-mono text-xs font-extrabold uppercase">
                    SCORE: <strong className="text-base text-[#15803D]">{score}</strong>
                  </span>
                </div>

                {popText && gameState === 'playing' && (
                  <span
                    className={`hidden rounded-full px-3 py-0.5 font-mono text-[11px] font-extrabold sm:inline-block ${
                      popText.good
                        ? 'bg-[#22C55E] text-[#060A07]'
                        : 'bg-[#EF4444] text-white'
                    }`}
                  >
                    {popText.text}
                  </span>
                )}

                <span className="rounded-xl bg-[#060A07] px-3 py-1 font-mono text-xs font-extrabold text-[#4ADE80]">
                  TIME: {timeLeft}s
                </span>
              </div>

              {/* Game Arena */}
              <div
                ref={arenaRef}
                onMouseMove={(e) => {
                  if (gameState === 'playing') updateJarFromClientX(e.clientX);
                }}
                onTouchMove={(e) => {
                  if (gameState === 'playing' && e.touches[0]) {
                    updateJarFromClientX(e.touches[0].clientX);
                  }
                }}
                className="relative mt-3 h-[370px] w-full select-none overflow-hidden rounded-2xl border-2 border-white/15 bg-gradient-to-b from-[#07120B] via-[#0C1F13] to-[#133820] touch-none"
              >
                {/* Idle Overlay */}
                {gameState === 'idle' && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#060A07]/80 p-6 text-center backdrop-blur-sm">
                    <span className="rounded-full bg-[#22C55E] px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase text-[#060A07]">
                      25-SECOND STASH CHALLENGE
                    </span>
                    <h3 className="mt-3 font-brand text-4xl font-bold uppercase text-white">
                      Ready To Fill Your Stash Jar?
                    </h3>
                    <p className="mt-1.5 max-w-sm text-xs text-white/80">
                      Move your mouse or slide your finger across this screen to catch
                      exotic nugs, rosin cubes &amp; 710 diamonds. Hit 120+ pts for a
                      club reward!
                    </p>
                    <button
                      type="button"
                      onClick={startGame}
                      className="club-btn-green mt-6 inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-brand text-lg font-bold uppercase tracking-wider"
                    >
                      <Play className="h-5 w-5 fill-current" />
                      Start Mini-Game
                    </button>
                  </div>
                )}

                {/* Finished Overlay */}
                {gameState === 'finished' && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#060A07]/90 p-6 text-center backdrop-blur-md">
                    <span className="rounded-full border border-[#4ADE80] bg-[#15803D] px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase text-white">
                      SESSION COMPLETE · {score} POINTS
                    </span>

                    {unlockedPerk ? (
                      <>
                        <h3 className="mt-3 font-brand text-3xl font-bold uppercase text-[#4ADE80] sm:text-4xl">
                          Lekker! Rank: {unlockedPerk.tier}
                        </h3>
                        <p className="mt-1.5 max-w-md text-xs font-semibold text-white">
                          {unlockedPerk.perk}
                        </p>
                        <div className="mt-3 rounded-xl border-2 border-dashed border-[#4ADE80] bg-[#0E1711] px-5 py-2 font-mono text-sm font-extrabold text-[#FDE047]">
                          CODE: {unlockedPerk.code}
                        </div>

                        <div className="mt-5 flex flex-wrap justify-center gap-3">
                          <a
                            href={buildWhatsAppLink(
                              `Aweh The Dankery! I just scored ${score} pts in the Catch The Dank mini-game and unlocked code ${unlockedPerk.code} (${unlockedPerk.perk}) for my next pickup at 168 Hydrangea Ave!`,
                              settings.whatsappNumber
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="club-btn-green inline-flex items-center gap-2 rounded-xl px-5 py-3 font-brand text-sm font-bold uppercase tracking-wider"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Claim Perk on WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={startGame}
                            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-white bg-transparent px-5 py-3 font-brand text-sm font-bold uppercase text-white hover:bg-white hover:text-[#060A07]"
                          >
                            <RotateCcw className="h-4 w-4" />
                            Play Again
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <h3 className="mt-3 font-brand text-3xl font-bold uppercase text-white">
                          You Scored {score} Pts — Almost There!
                        </h3>
                        <p className="mt-1 max-w-sm text-xs text-white/75">
                          Hit 120+ points to unlock your free Dankery rolling papers
                          code, or 220+ for 10% off!
                        </p>
                        <button
                          type="button"
                          onClick={startGame}
                          className="club-btn-green mt-5 inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-brand text-base font-bold uppercase tracking-wider"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Run It Back
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Falling Sprites */}
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="pointer-events-none absolute"
                  >
                    {renderFallingSprite(item.kind)}
                  </div>
                ))}

                {/* Player Controlled Dankery Stash Jar */}
                <div
                  style={{
                    left: `${jarX}%`,
                    transform: 'translateX(-50%)',
                  }}
                  className="pointer-events-none absolute bottom-3 flex flex-col items-center"
                >
                  <div className="h-2.5 w-16 rounded-t-md border-2 border-[#060A07] bg-[#22C55E]" />
                  <div className="flex h-12 w-20 items-center justify-center rounded-b-2xl border-2 border-[#060A07] bg-white px-2 shadow-lg">
                    <span className="font-brand text-xs font-bold uppercase tracking-wider text-[#060A07]">
                      STASH JAR
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
