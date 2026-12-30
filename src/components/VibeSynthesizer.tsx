import React, { useState, useMemo } from 'react';
import { Sliders, Plus, Microscope, RotateCcw, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductItem } from '../data/spot28Config';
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

  const presets = [
    { label: 'Couch-Lock Chill', energy: 14, intensity: 88, ritual: 'smoke' as const },
    { label: 'Social Laughs', energy: 68, intensity: 60, ritual: 'smokeless' as const },
    { label: 'Creative Daytime', energy: 92, intensity: 78, ritual: 'any' as const },
    { label: 'Zero-High CBD Reset', energy: 35, intensity: 20, ritual: 'smokeless' as const },
  ];

  const renderMatchCard = (entry: { item: ProductItem; matchPct: number }, rank: number) => {
    const { item, matchPct } = entry;
    const isTop = rank === 0;

    return (
      <div
        key={item.id}
        className={`flex flex-col justify-between rounded-3xl border-2 border-[#0B0B0B] p-5 transition duration-200 hover:-translate-y-1 ${
          isTop
            ? 'bg-[#0B0B0B] text-white shadow-[7px_7px_0px_#24552A]'
            : 'bg-[#FDFDFD] text-[#0B0B0B] shadow-[7px_7px_0px_#0B0B0B]'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                isTop
                  ? 'border-[#7CC486]/40 bg-[#24552A] text-white'
                  : 'border-[#0B0B0B] bg-[#EDF4EE] text-[#24552A]'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {matchPct}% Match {isTop ? '· #1 PICK' : ''}
            </span>
            {item.priceDisplay && (
              <span
                className={`rounded-lg px-2.5 py-0.5 font-mono text-xs font-extrabold ${
                  isTop
                    ? 'bg-[#FDFDFD] text-[#0B0B0B]'
                    : 'bg-[#0B0B0B] text-[#FDFDFD]'
                }`}
              >
                {item.priceDisplay}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3.5">
            <img
              src={item.image}
              alt={item.name}
              onClick={() => setInspectedProduct(item)}
              className={`h-20 w-20 shrink-0 cursor-pointer rounded-2xl border-2 object-cover transition hover:scale-105 ${
                isTop ? 'border-[#7CC486]' : 'border-[#0B0B0B]'
              }`}
            />
            <div>
              <p
                className={`font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                  isTop ? 'text-[#7CC486]' : 'text-[#24552A]'
                }`}
              >
                {item.category} · {item.strainType}
              </p>
              <h4
                onClick={() => setInspectedProduct(item)}
                className="mt-0.5 cursor-pointer font-display text-xl font-bold uppercase tracking-wide"
              >
                {item.name}
              </h4>
              <p
                className={`mt-0.5 font-mono text-[11px] ${
                  isTop ? 'text-white/75' : 'text-[#0B0B0B]/70'
                }`}
              >
                {item.potencyTag}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {item.tastingNotes.map((n) => (
              <span
                key={n}
                className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-bold ${
                  isTop
                    ? 'border-white/15 bg-white/10 text-white'
                    : 'border-[#0B0B0B]/15 bg-[#EDF4EE] text-[#24552A]'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`mt-5 flex items-center gap-2 border-t pt-3.5 ${
            isTop ? 'border-white/15' : 'border-[#0B0B0B]/15'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              addToStash(item.id);
              setStashOpen(true);
            }}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition ${
              isTop
                ? 'border-[#FDFDFD] bg-[#FDFDFD] text-[#0B0B0B] hover:bg-[#7CC486]'
                : 'border-[#0B0B0B] bg-[#24552A] text-white hover:bg-[#0B0B0B]'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            Bag It
          </button>
          <button
            type="button"
            onClick={() => setInspectedProduct(item)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-3.5 py-2.5 text-xs font-extrabold transition ${
              isTop
                ? 'border-white/25 bg-transparent text-white hover:border-[#7CC486]'
                : 'border-[#0B0B0B] bg-white text-[#0B0B0B] hover:bg-[#EDF4EE]'
            }`}
          >
            <Microscope className="h-3.5 w-3.5" />
            Terps
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      id="vibe-dial"
      className="bg-dank-light-grid scroll-mt-24 border-b-2 border-[#0B0B0B] bg-[#EDF4EE] py-20 text-[#0B0B0B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border-2 border-[#0B0B0B] bg-[#FDFDFD] p-6 shadow-[10px_10px_0px_#24552A] sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* LEFT: Interactive Mixer Controls */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0B0B] bg-[#24552A] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                <Sliders className="h-3.5 w-3.5" />
                INTERACTIVE TERPENE &amp; VIBE MIXER
              </div>

              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-[#0B0B0B] sm:text-5xl">
                Mix Your Session Vibe.
              </h2>
              <p className="mt-2 text-sm font-medium text-[#0B0B0B]/70">
                Slide the dials or tap a mood preset below — our live matcher calculates
                your top two Dankery jars in real time.
              </p>

              {/* Quick Mood Presets */}
              <div className="mt-5 flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setEnergyDial(preset.energy);
                      setIntensityDial(preset.intensity);
                      setRitualPref(preset.ritual);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-3.5 py-2 text-xs font-extrabold text-[#0B0B0B] transition hover:-translate-y-0.5 hover:bg-[#24552A] hover:text-white"
                  >
                    <DankeryLeafCrest className="h-3.5 w-4 text-current" />
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Tactile Sliders */}
              <div className="mt-6 space-y-6 rounded-2xl border-2 border-[#0B0B0B] bg-[#EDF4EE] p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="uppercase tracking-wider text-[#0B0B0B]">
                      1. Head vs. Body Feel
                    </span>
                    <span className="rounded-lg border border-[#0B0B0B] bg-[#24552A] px-2.5 py-0.5 font-mono text-white">
                      {energyDial < 35
                        ? 'Heavy Indica Melt'
                        : energyDial > 68
                          ? 'Sativa Headbuzz'
                          : '50/50 Balanced Hybrid'}{' '}
                      ({energyDial}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={energyDial}
                    onChange={(e) => setEnergyDial(Number(e.target.value))}
                    className="dank-slider mt-3 w-full"
                    aria-label="Effect Spectrum slider"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] font-bold uppercase text-[#24552A]">
                    <span>Deep Melt</span>
                    <span>Balanced</span>
                    <span>High Energy</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="uppercase tracking-wider text-[#0B0B0B]">
                      2. Punch / Potency Level
                    </span>
                    <span className="rounded-lg border border-[#0B0B0B] bg-[#FDFDFD] px-2.5 py-0.5 font-mono text-[#0B0B0B]">
                      {intensityDial < 40
                        ? 'Mellow / CBD'
                        : intensityDial > 75
                          ? 'Heavy-Hitter Exotic'
                          : 'Smooth Cruise'}{' '}
                      ({intensityDial}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={intensityDial}
                    onChange={(e) => setIntensityDial(Number(e.target.value))}
                    className="dank-slider mt-3 w-full"
                    aria-label="Potency slider"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#0B0B0B]/15 pt-4">
                  <span className="font-mono text-xs font-extrabold uppercase text-[#0B0B0B]">
                    How Do You Roll?
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'any', label: 'Anything' },
                      { id: 'smoke', label: 'Flower & Pre-Rolls' },
                      { id: 'smokeless', label: 'Edibles & Vapes' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setRitualPref(opt.id as 'any' | 'smoke' | 'smokeless')
                        }
                        className={`rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                          ritualPref === opt.id
                            ? 'border-[#0B0B0B] bg-[#0B0B0B] text-white'
                            : 'border-[#0B0B0B]/25 bg-white text-[#0B0B0B] hover:border-[#0B0B0B]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Live Matched Cultivar Cards */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#24552A]">
                    LIVE MATCH RESULTS
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-[#0B0B0B]">
                    Your Dankery Pairings
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEnergyDial(64);
                    setIntensityDial(76);
                    setRitualPref('any');
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-3.5 py-2 font-mono text-[11px] font-extrabold uppercase text-[#0B0B0B] transition hover:bg-[#0B0B0B] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {rankedMatches.map((entry, idx) => renderMatchCard(entry, idx))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
