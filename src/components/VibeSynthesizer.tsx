import React, { useState, useMemo } from 'react';
import { Plus, Microscope, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

export const VibeSynthesizer: React.FC = () => {
  const { products, addToStash, setStashOpen, setInspectedProduct } = useStore();

  const [energyDial, setEnergyDial] = useState<number>(64);
  const [intensityDial, setIntensityDial] = useState<number>(76);
  const [ritualPref, setRitualPref] = useState<'any' | 'smoke' | 'smokeless'>('any');

  const rankedMatches = useMemo(() => {
    const candidates = products.filter((p) => {
      if (p.category === 'Accessories') return false;
      if (ritualPref === 'smoke') {
        return p.category === 'Flower' || p.category === 'Pre-Rolls';
      }
      if (ritualPref === 'smokeless') {
        return p.category === 'Edibles' || p.category === 'Extracts & Vapes';
      }
      return true;
    });

    const scored = (candidates.length > 0 ? candidates : products).map((item) => {
      const fx = item.effects ?? {
        relaxation: 70,
        euphoria: 75,
        creativity: 70,
        bodyCalm: 70,
      };
      const itemEnergy = fx.creativity * 0.65 + fx.euphoria * 0.35;
      const itemChill = fx.relaxation * 0.55 + fx.bodyCalm * 0.45;
      const targetChill = 100 - energyDial;

      const energyDiff = Math.abs(itemEnergy - energyDial);
      const chillDiff = Math.abs(itemChill - targetChill);

      const itemIntensity =
        item.strainType === 'CBD Wellness'
          ? 30
          : item.category === 'Edibles'
            ? 62
            : 82;
      const intensityDiff = Math.abs(itemIntensity - intensityDial);

      const rawScore = 100 - (energyDiff * 0.4 + chillDiff * 0.3 + intensityDiff * 0.3);
      const matchPct = Math.max(74, Math.min(99, Math.round(rawScore)));

      return { item, matchPct };
    });

    return scored.sort((a, b) => b.matchPct - a.matchPct).slice(0, 2);
  }, [products, energyDial, intensityDial, ritualPref]);

  const topMatch = rankedMatches[0]?.item;
  const topFx = topMatch?.effects ?? {
    relaxation: 80,
    euphoria: 82,
    creativity: 74,
    bodyCalm: 78,
  };

  // Compute SVG diamond radar polygon points (center 110,110, max radius 82)
  const radarPoints = useMemo(() => {
    const cx = 110;
    const cy = 110;
    const maxR = 80;
    const topY = cy - (topFx.creativity / 100) * maxR; // North: Focus
    const rightX = cx + (topFx.euphoria / 100) * maxR; // East: Euphoria
    const bottomY = cy + (topFx.bodyCalm / 100) * maxR; // South: Body Melt
    const leftX = cx - (topFx.relaxation / 100) * maxR; // West: Calm
    return `${cx},${topY} ${rightX},${cy} ${cx},${bottomY} ${leftX},${cy}`;
  }, [topFx]);

  const presets = [
    { code: 'P-01', label: 'Velvet Indica Rest', energy: 14, intensity: 88, ritual: 'smoke' as const },
    { code: 'P-02', label: 'Lounge Conversation', energy: 68, intensity: 60, ritual: 'smokeless' as const },
    { code: 'P-03', label: 'Daylight Studio Focus', energy: 92, intensity: 78, ritual: 'any' as const },
    { code: 'P-04', label: 'Clear Botanical CBD', energy: 35, intensity: 20, ritual: 'smokeless' as const },
  ];

  return (
    <section
      id="vibe-dial"
      className="scroll-mt-20 border-b border-[#0B0B0B] bg-[#0B0B0B] text-[#FDFDFD]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Index Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-5 py-5 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="bg-[#24552A] px-2.5 py-1 font-mono text-xs font-bold text-white">
              01
            </span>
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-white sm:text-3xl">
              Terpene Calibration Desk
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setEnergyDial(64);
              setIntensityDial(76);
              setRitualPref('any');
            }}
            className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white/75 transition hover:border-[#7CC486] hover:text-[#7CC486]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Recalibrate
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* COLUMN 1: Tactile Analog Controls */}
          <div className="border-b border-white/15 p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
            <p className="font-serif text-xl italic text-[#7CC486]">
              Tune cannabinoid intensity &amp; terpene direction
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/65">
              Adjust the console faders or tap a session preset to compute your live
              chemistries from The Dankery&apos;s current shelf.
            </p>

            {/* Quick Presets Grid */}
            <div className="mt-6 grid grid-cols-2 gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.code}
                  type="button"
                  onClick={() => {
                    setEnergyDial(preset.energy);
                    setIntensityDial(preset.intensity);
                    setRitualPref(preset.ritual);
                  }}
                  className="group flex flex-col border border-white/15 bg-[#121713] p-3 text-left transition hover:border-[#7CC486] hover:bg-[#24552A]"
                >
                  <span className="font-mono text-[9px] font-bold text-[#7CC486] group-hover:text-white">
                    {preset.code}
                  </span>
                  <span className="mt-1 font-sans text-xs font-bold text-white">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Linear Faders */}
            <div className="mt-8 space-y-7 border-t border-white/15 pt-6">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="uppercase tracking-wider text-white/80">
                    SPECTRUM AXIS
                  </span>
                  <span className="text-[#7CC486]">
                    {energyDial < 35
                      ? 'INDICA SEDATION'
                      : energyDial > 68
                        ? 'SATIVA ELEVATION'
                        : 'BALANCED HYBRID'}{' '}
                    [{energyDial}%]
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={energyDial}
                  onChange={(e) => setEnergyDial(Number(e.target.value))}
                  className="dank-slider-dark mt-3 w-full"
                  aria-label="Effect Spectrum slider"
                />
                <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-widest text-white/40">
                  <span>00 BODY MELT</span>
                  <span>50 EQUILIBRIUM</span>
                  <span>100 CEREBRAL</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="uppercase tracking-wider text-white/80">
                    POTENCY LOAD
                  </span>
                  <span className="text-white">
                    {intensityDial < 40
                      ? 'GENTLE / CBD'
                      : intensityDial > 75
                        ? 'RESERVE POTENCY'
                        : 'SESSION GRADE'}{' '}
                    [{intensityDial}%]
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={intensityDial}
                  onChange={(e) => setIntensityDial(Number(e.target.value))}
                  className="dank-slider-dark mt-3 w-full"
                  aria-label="Potency slider"
                />
              </div>

              {/* Delivery Medium */}
              <div className="border-t border-white/15 pt-5">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-white/50">
                  CONSUMPTION MEDIUM
                </span>
                <div className="mt-2.5 grid grid-cols-3 border border-white/20">
                  {[
                    { id: 'any', label: 'ALL' },
                    { id: 'smoke', label: 'COMBUST' },
                    { id: 'smokeless', label: 'EXTRACTS' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setRitualPref(opt.id as 'any' | 'smoke' | 'smokeless')
                      }
                      className={`border-r border-white/20 py-2.5 font-mono text-[11px] font-bold tracking-wider transition last:border-r-0 ${
                        ritualPref === opt.id
                          ? 'bg-[#FDFDFD] text-[#0B0B0B]'
                          : 'bg-transparent text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Live Geometric Terpene Radar Oscilloscope */}
          <div className="flex flex-col items-center justify-between border-b border-white/15 bg-[#111612] p-6 lg:col-span-3 lg:border-b-0 lg:border-r">
            <div className="w-full flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50">
              <span>BIO-RADAR</span>
              <span className="text-[#7CC486]">LIVE PLOT</span>
            </div>

            <div className="my-6 flex flex-col items-center">
              <svg
                viewBox="0 0 220 220"
                className="h-56 w-56 overflow-visible"
                aria-label="Terpene effect radar chart"
              >
                {/* Concentric Diamond Guides */}
                {[80, 55, 30].map((r) => (
                  <polygon
                    key={r}
                    points={`110,${110 - r} ${110 + r},110 110,${110 + r} ${110 - r},110`}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                ))}
                {/* Crosshair Axes */}
                <line x1="110" y1="22" x2="110" y2="198" stroke="rgba(255,255,255,0.15)" />
                <line x1="22" y1="110" x2="198" y2="110" stroke="rgba(255,255,255,0.15)" />

                {/* Active Cultivar Shape */}
                <polygon
                  points={radarPoints}
                  fill="rgba(102, 150, 110, 0.35)"
                  stroke="#7CC486"
                  strokeWidth="2"
                  style={{ transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />

                {/* Axis Labels */}
                <text x="110" y="14" textAnchor="middle" fill="#FDFDFD" fontSize="9" fontFamily="JetBrains Mono">
                  FOCUS
                </text>
                <text x="208" y="113" textAnchor="start" fill="#7CC486" fontSize="9" fontFamily="JetBrains Mono">
                  EUPHORIA
                </text>
                <text x="110" y="212" textAnchor="middle" fill="#FDFDFD" fontSize="9" fontFamily="JetBrains Mono">
                  MELT
                </text>
                <text x="12" y="113" textAnchor="end" fill="#7CC486" fontSize="9" fontFamily="JetBrains Mono">
                  CALM
                </text>
              </svg>
            </div>

            <div className="w-full border-t border-white/15 pt-4 text-center font-mono text-[10px] text-white/60">
              <div className="inline-flex items-center gap-1.5 text-[#7CC486]">
                <DankeryLeafCrest className="h-3.5 w-4" />
                <span>PRIMARY MATCH: {rankedMatches[0]?.matchPct ?? 96}%</span>
              </div>
            </div>
          </div>

          {/* COLUMN 3: Crisp Prescription Output Ledger */}
          <div className="divide-y divide-white/15 lg:col-span-4">
            {rankedMatches.map(({ item, matchPct }, idx) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between p-6 sm:p-8 ${
                  idx === 0 ? 'bg-[#FDFDFD] text-[#0B0B0B]' : 'bg-[#0B0B0B] text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                    <span
                      className={
                        idx === 0
                          ? 'bg-[#24552A] px-2.5 py-0.5 text-white'
                          : 'border border-white/25 px-2.5 py-0.5 text-[#7CC486]'
                      }
                    >
                      {idx === 0 ? 'PRIMARY PRESCRIPTION' : 'ALTERNATE'} · {matchPct}%
                    </span>
                    {item.priceDisplay && (
                      <span className="text-sm font-extrabold">{item.priceDisplay}</span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      onClick={() => setInspectedProduct(item)}
                      className={`h-20 w-20 shrink-0 cursor-pointer object-cover ${
                        idx === 0 ? 'border border-[#0B0B0B]' : 'border border-white/20'
                      }`}
                    />
                    <div>
                      <p
                        className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                          idx === 0 ? 'text-[#24552A]' : 'text-[#7CC486]'
                        }`}
                      >
                        {item.category} · {item.strainType}
                      </p>
                      <h3
                        onClick={() => setInspectedProduct(item)}
                        className="mt-0.5 cursor-pointer font-display text-2xl font-bold uppercase tracking-wide"
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`font-mono text-[11px] ${
                          idx === 0 ? 'text-[#0B0B0B]/70' : 'text-white/65'
                        }`}
                      >
                        {item.potencyTag} · {item.formatTag}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-stretch gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToStash(item.id);
                      setStashOpen(true);
                    }}
                    className={`flex flex-1 items-center justify-center gap-1.5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] transition ${
                      idx === 0
                        ? 'bg-[#0B0B0B] text-white hover:bg-[#24552A]'
                        : 'bg-[#24552A] text-white hover:bg-[#FDFDFD] hover:text-[#0B0B0B]'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Reserve Specimen
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedProduct(item)}
                    className={`flex items-center justify-center gap-1.5 border px-4 py-3 font-mono text-[11px] font-bold uppercase transition ${
                      idx === 0
                        ? 'border-[#0B0B0B] text-[#0B0B0B] hover:bg-[#EDF4EE]'
                        : 'border-white/25 text-white hover:border-[#7CC486]'
                    }`}
                  >
                    <Microscope className="h-3.5 w-3.5" />
                    COA
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
