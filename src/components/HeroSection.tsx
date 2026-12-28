import React, { useState, useRef } from 'react';
import {
  MapPin,
  ArrowDownRight,
  Navigation,
  Sparkles,
  Plus,
  RotateCcw,
  Flame,
  Zap,
} from 'lucide-react';
import { VIBE_MODES, VibeModeId } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon, TerpDropIcon } from './CannabisIcons';

interface HeroSectionProps {
  onOpenPdfPreview: () => void;
}

interface TerpOrb {
  id: string;
  name: string;
  flavor: string;
  vibe: VibeModeId;
  colorClass: string;
  posClass: string;
  delay: string;
}

const SATELLITE_ORBS: TerpOrb[] = [
  {
    id: 'limonene',
    name: 'Limonene',
    flavor: 'Tangie Spark',
    vibe: 'focus',
    colorClass: 'from-[#FF6B1A] via-[#FF8C42] to-[#9A3412] border-[#FF8C42]',
    posClass: 'left-3 top-4 sm:left-5 sm:top-6',
    delay: '0s',
  },
  {
    id: 'myrcene',
    name: 'Myrcene',
    flavor: 'Heavy Kush',
    vibe: 'melt',
    colorClass: 'from-[#A3E635] via-[#22C55E] to-[#14532D] border-[#A3E635]',
    posClass: 'right-3 top-4 sm:right-5 sm:top-6',
    delay: '1.1s',
  },
  {
    id: 'linalool',
    name: 'Linalool',
    flavor: 'Gelato Buzz',
    vibe: 'social',
    colorClass: 'from-[#4ADE80] via-[#16A34A] to-[#064E3B] border-[#86EFAC]',
    posClass: 'left-3 bottom-5 sm:left-6 sm:bottom-6',
    delay: '2s',
  },
  {
    id: 'pinene',
    name: 'Pinene',
    flavor: 'Heady Gear',
    vibe: 'ritual',
    colorClass: 'from-[#FF8C42] via-[#EA580C] to-[#7C2D12] border-[#FDBA74]',
    posClass: 'right-3 bottom-5 sm:right-6 sm:bottom-6',
    delay: '0.6s',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const {
    settings,
    products,
    activeVibe,
    setActiveVibe,
    addToStash,
    setStashOpen,
    setInspectedProduct,
  } = useStore();

  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [poppedNote, setPoppedNote] = useState<string | null>(null);
  const [sparkBurst, setSparkBurst] = useState(false);
  const [puffCount, setPuffCount] = useState<number>(28);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const currentVibeObj =
    VIBE_MODES.find((v) => v.id === activeVibe) ?? VIBE_MODES[0];

  const spotlightStrain =
    products.find((p) => p.vibeTags?.includes(activeVibe)) ?? products[0];

  const handlePopOrb = (orb: TerpOrb) => {
    setPoppedIds((prev) => (prev.includes(orb.id) ? prev : [...prev, orb.id]));
    setActiveVibe(orb.vibe);
    setPoppedNote(`POPPED ${orb.name.toUpperCase()} // MENU TUNED TO ${orb.flavor.toUpperCase()}`);
  };

  const handleSparkMascot = () => {
    setPuffCount((c) => c + 1);
    setSparkBurst(true);
    // Cycle to a fun random strain mood when sparking the mascot!
    const modes: VibeModeId[] = ['focus', 'social', 'melt', 'ritual'];
    const randomVibe = modes[Math.floor(Math.random() * modes.length)];
    setActiveVibe(randomVibe);
    const matched = VIBE_MODES.find((m) => m.id === randomVibe);
    setPoppedNote(
      `PUFF #${puffCount + 1} SPARKED! DEALING ${matched?.label.toUpperCase() ?? 'LOUD'} PICKS`
    );
    window.setTimeout(() => setSparkBurst(false), 950);
  };

  const resetBubbles = () => {
    setPoppedIds([]);
    setActiveVibe('all');
    setPoppedNote(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="top"
      className="bg-2027-grid relative isolate overflow-hidden border-b border-[#22C55E]/25 py-10 sm:py-16 lg:py-20"
    >
      {/* 2027 Volumetric Orange Ember & Kush Lime Plasma Lighting */}
      <div className="pointer-events-none absolute -left-28 top-6 -z-10 h-[26rem] w-[26rem] animate-blobFloat rounded-full bg-[#22C55E]/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 top-16 -z-10 h-[30rem] w-[30rem] animate-blobFloatSlow rounded-full bg-[#FF6B1A]/22 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-[#A3E635]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: 2027 Spatial Typography, Brand Story & High-Bubble Selector */}
          <div className="lg:col-span-6">
            {/* Live Telemetry Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#22C55E]/45 bg-[#0A0F0B]/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#A3E635] shadow-lg">
              <span className="h-2 w-2 animate-ping rounded-full bg-[#22C55E]" />
              <span>
                {settings.address.street}, {settings.address.suburb}
              </span>
              <span className="rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-2.5 py-0.5 font-mono text-[10px] font-black text-[#050705]">
                2027 TERP CLUB
              </span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.94] tracking-tight text-[#F7FAF7] sm:text-6xl xl:text-7xl">
              {settings.heroHeadlineLine1}
              <span className="text-logo-gradient mt-2 block">
                {settings.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#9FB3A4] sm:text-lg">
              {settings.heroSubheadline}
            </p>

            {/* 2027 Quick Telemetry Bento Strip */}
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-[#22C55E]/30 bg-[#0A0F0B]/90 px-3.5 py-3">
                <p className="font-mono text-[10px] font-bold uppercase text-[#9FB3A4]">
                  CURE HUMIDITY
                </p>
                <p className="mt-0.5 font-display text-xl font-extrabold text-[#A3E635]">
                  58% RH
                </p>
              </div>
              <div className="rounded-2xl border border-[#FF6B1A]/35 bg-[#0A0F0B]/90 px-3.5 py-3">
                <p className="font-mono text-[10px] font-bold uppercase text-[#9FB3A4]">
                  SMALL BATCH
                </p>
                <p className="mt-0.5 font-display text-xl font-extrabold text-[#FF6B1A]">
                  100% LOUD
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-[#0A0F0B]/90 px-3.5 py-3">
                <p className="font-mono text-[10px] font-bold uppercase text-[#9FB3A4]">
                  PICKUP HQ
                </p>
                <p className="mt-0.5 font-display text-xl font-extrabold text-[#F7FAF7]">
                  ROSE AVE
                </p>
              </div>
            </div>

            {/* Strain Vibe Selector Pills */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FF6B1A]">
                  TAP YOUR FREQUENCY TO FILTER THE STASH:
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {VIBE_MODES.map((mode, index) => {
                  const isSelected = activeVibe === mode.id;
                  const isOrange = index % 2 === 1;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveVibe(mode.id)}
                      className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 hover:scale-105 active:scale-95 ${
                        isSelected
                          ? isOrange
                            ? 'ember-glow terp-bubble border-[#FF8C42] bg-[#FF6B1A] text-[#050705]'
                            : 'kush-glow terp-bubble border-[#A3E635] bg-[#22C55E] text-[#050705]'
                          : 'border-white/15 bg-[#0A0F0B] text-[#F7FAF7] hover:border-[#22C55E]'
                      }`}
                    >
                      <CannabisLeafIcon
                        className={`h-3.5 w-3.5 ${
                          isSelected
                            ? 'text-[#050705]'
                            : isOrange
                              ? 'text-[#FF6B1A]'
                              : 'text-[#22C55E]'
                        }`}
                      />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 font-mono text-xs font-bold text-[#A3E635]">
                {currentVibeObj.code} — {currentVibeObj.tagline}
              </p>
            </div>

            {/* Primary 2027 Action Dock */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#menu"
                className="ember-glow terp-bubble inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] via-[#FF8C42] to-[#FFA25B] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-[#050705] transition duration-200 hover:scale-105 active:scale-95"
              >
                Explore Stash Menu
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kush-glow terp-bubble inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#A3E635] bg-gradient-to-r from-[#22C55E] to-[#A3E635] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-[#050705] transition duration-200 hover:scale-105 active:scale-95"
              >
                <Navigation className="h-4 w-4" />
                255 Rose Ave Map
              </a>

              <a
                href="#wheel"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FF6B1A]/55 bg-[#0A0F0B] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-[#FF8C42] transition hover:scale-105 hover:bg-[#FF6B1A]/15"
              >
                <Sparkles className="h-4 w-4" />
                Spin Bud Wheel
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: 2027 Interactive Spot 28 Mascot Hologram & Terp Bubble Chamber */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="glass-pod-2027 relative overflow-hidden rounded-[3rem] border-2 border-[#22C55E]/45 p-5 sm:p-7"
            >
              {/* Chamber Top HUD Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#050705]/90 px-3.5 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#A3E635]">
                  <TerpDropIcon className="h-3.5 w-3.5 text-[#FF6B1A]" />
                  TAP MASCOT TO SPARK · POP BUBBLES
                </span>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#FF6B1A]/45 bg-[#FF6B1A]/15 px-3 py-1 font-mono text-[10px] font-extrabold text-[#FF8C42]">
                    <Flame className="h-3 w-3 text-[#FF6B1A]" />
                    {puffCount} SPARKS
                  </span>
                  {poppedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={resetBubbles}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#050705] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#A3E635] hover:border-[#A3E635]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Refill
                    </button>
                  )}
                </div>
              </div>

              {/* 3D Interactive Mascot + Orbiting Terpene Bubble Chamber */}
              <div className="relative mt-4 flex h-[370px] w-full items-center justify-center overflow-hidden rounded-[2.4rem] border border-white/10 bg-[#050705] sm:h-[410px]">
                {/* Concentric 2027 Radar Rings */}
                <div className="pointer-events-none absolute h-72 w-72 rounded-full border border-[#22C55E]/20 sm:h-80 sm:w-80" />
                <div className="pointer-events-none absolute h-52 w-52 rounded-full border border-dashed border-[#FF6B1A]/25 sm:h-60 sm:w-60" />

                {/* Dual Kush & Ember Backlight Behind Mascot */}
                <div
                  className={`pointer-events-none absolute h-56 w-56 rounded-full transition-all duration-500 ${
                    sparkBurst
                      ? 'scale-150 bg-gradient-to-tr from-[#FF6B1A]/65 via-[#A3E635]/55 to-[#22C55E]/65 blur-3xl'
                      : 'bg-gradient-to-tr from-[#22C55E]/30 via-[#A3E635]/20 to-[#FF6B1A]/35 blur-2xl'
                  }`}
                />

                {/* Glowing Joint Ember Pulse Positioned Near Joint Tip */}
                <div
                  className={`pointer-events-none absolute right-[18%] top-[36%] z-20 h-8 w-8 rounded-full bg-[#FF6B1A] blur-md transition duration-300 ${
                    sparkBurst ? 'scale-150 opacity-100' : 'animate-emberPulse opacity-75'
                  }`}
                />

                {/* Interactive Official SPOT 28 Mascot Centerpiece */}
                <button
                  type="button"
                  onClick={handleSparkMascot}
                  style={{
                    transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
                      sparkBurst ? 1.07 : 1
                    })`,
                  }}
                  title="Tap the Spot 28 Nug Mascot to Spark Up!"
                  className="group relative z-10 flex cursor-pointer flex-col items-center justify-center transition-transform duration-200 focus:outline-none"
                >
                  <img
                    src="/images/spot28-logo.png"
                    alt="Spot 28 Official Smoking Bud Mascot Logo"
                    className="h-64 w-auto select-none object-contain drop-shadow-[0_22px_34px_rgba(0,0,0,0.95)] transition duration-300 group-hover:scale-105 sm:h-72"
                  />
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#FF6B1A]/60 bg-[#050705]/90 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF8C42] shadow-lg transition group-hover:bg-[#FF6B1A] group-hover:text-[#050705]">
                    <Zap className="h-3 w-3" />
                    Tap Mascot To Spark Joint
                  </span>
                </button>

                {/* 4 Orbiting Poppable Glossy Terpene Resin Bubbles */}
                {SATELLITE_ORBS.map((orb) => {
                  const isPopped = poppedIds.includes(orb.id);
                  if (isPopped) return null;

                  return (
                    <button
                      key={orb.id}
                      type="button"
                      onClick={() => handlePopOrb(orb)}
                      style={{ animationDelay: orb.delay }}
                      className={`terp-bubble absolute z-20 ${orb.posClass} flex h-20 w-20 animate-blobFloat cursor-pointer flex-col items-center justify-center rounded-full border-2 bg-gradient-to-br ${orb.colorClass} p-2 text-center text-[#050705] transition duration-200 hover:scale-115 active:scale-75 sm:h-24 sm:w-24`}
                    >
                      <CannabisLeafIcon className="h-4 w-4 text-[#050705]/85" />
                      <span className="mt-0.5 font-display text-xs font-extrabold leading-none text-[#050705] sm:text-sm">
                        {orb.name}
                      </span>
                      <span className="mt-1 rounded-full bg-black/30 px-2 py-0.5 font-mono text-[8px] font-bold text-white sm:text-[9px]">
                        {orb.flavor}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Live Popped / Sparked Status Banner */}
              {poppedNote && (
                <div className="mt-3 rounded-full border border-[#FF6B1A]/50 bg-[#FF6B1A]/15 px-4 py-1.5 text-center font-mono text-[11px] font-extrabold tracking-wide text-[#FF8C42]">
                  {poppedNote}
                </div>
              )}

              {/* Live Matched Jar Dock */}
              {spotlightStrain && (
                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-full border border-[#22C55E]/40 bg-[#050705] p-2.5 pr-4">
                  <div
                    onClick={() => setInspectedProduct(spotlightStrain)}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <img
                      src={spotlightStrain.image}
                      alt={spotlightStrain.name}
                      className="h-12 w-12 rounded-full border-2 border-[#A3E635] object-cover"
                    />
                    <div>
                      <p className="font-mono text-[10px] font-extrabold uppercase text-[#FF6B1A]">
                        LIVE STASH PICK · {spotlightStrain.potencyTag}
                      </p>
                      <p className="font-display text-base font-extrabold text-[#F7FAF7]">
                        {spotlightStrain.name}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToStash(spotlightStrain.id);
                      setStashOpen(true);
                    }}
                    className="kush-glow terp-bubble inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#22C55E] to-[#A3E635] px-4 py-2.5 text-xs font-extrabold uppercase text-[#050705] transition hover:scale-105"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Stash
                  </button>
                </div>
              )}

              <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#9FB3A4]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-[#22C55E]" />
                  255 Rose Avenue, Lenasia
                </span>
                <span className="text-[#FF6B1A]">WHATSAPP PICKUP READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
