import React, { useState, useMemo } from 'react';
import { Sliders, Plus, Microscope, RotateCcw, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductItem } from '../data/spot28Config';
import { DankeryLeafCrest } from './CannabisIcons';

export const VibeSynthesizer: React.FC = () => {
  const { products, addToStash, setStashOpen, setInspectedProduct } = useStore();

  const [energyDial, setEnergyDial] = useState<number>(62);
  const [intensityDial, setIntensityDial] = useState<number>(74);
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
      const matchPct = Math.max(72, Math.min(99, Math.round(rawScore)));

      return { item, matchPct };
    });

    return scored.sort((a, b) => b.matchPct - a.matchPct).slice(0, 2);
  }, [products, energyDial, intensityDial, ritualPref]);

  const presets = [
    { label: 'Deep Indica Rest', energy: 15, intensity: 88, ritual: 'smoke' as const },
    { label: 'Balanced Social Hybrid', energy: 68, intensity: 60, ritual: 'smokeless' as const },
    { label: 'Daytime Sativa Focus', energy: 92, intensity: 78, ritual: 'any' as const },
    { label: 'Clear CBD Recovery', energy: 35, intensity: 20, ritual: 'smokeless' as const },
  ];

  const renderMatchCard = (entry: { item: ProductItem; matchPct: number }, rank: number) => {
    const { item, matchPct } = entry;
    const isTop = rank === 0;

    return (
      <div
        key={item.id}
        className={`dank-card group flex flex-col justify-between rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 ${
          isTop ? 'border-[#22C55E]' : 'border-white/15'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                isTop
                  ? 'bg-[#22C55E] text-[#070A08]'
                  : 'border border-white/20 bg-white/10 text-white'
              }`}
            >
              <Check className="h-3 w-3" />
              {matchPct}% Match {isTop ? '· PRIMARY' : ''}
            </span>
            {item.priceDisplay && (
              <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#070A08]">
                {item.priceDisplay}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3.5">
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 shrink-0 rounded-xl border border-white/15 object-cover transition duration-500 group-hover:scale-105"
            />
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">
                {item.category} · {item.strainType}
              </p>
              <h4 className="mt-0.5 font-display text-xl font-bold uppercase tracking-wide text-white">
                {item.name}
              </h4>
              <p className="mt-0.5 font-mono text-[11px] text-[#A3B3A7]">
                {item.potencyTag}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {item.tastingNotes.map((n) => (
              <span
                key={n}
                className="rounded-md border border-white/10 bg-[#070A08] px-2.5 py-0.5 text-[11px] font-medium text-white/85"
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-3.5">
          <button
            type="button"
            onClick={() => {
              addToStash(item.id);
              setStashOpen(true);
            }}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#070A08] transition hover:bg-[#22C55E]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Stash
          </button>
          <button
            type="button"
            onClick={() => setInspectedProduct(item)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-[#070A08] px-3.5 py-2.5 text-xs font-bold text-white transition hover:border-[#22C55E] hover:text-[#4ADE80]"
          >
            <Microscope className="h-3.5 w-3.5 text-[#22C55E]" />
            COA
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      id="vibe-dial"
      className="scroll-mt-24 border-b border-white/10 bg-[#0A0E0B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="dank-card rounded-3xl border border-white/15 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* LEFT: Calibration Controls */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#1F6E37]/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
                <Sliders className="h-3.5 w-3.5" />
                TERPENE &amp; EFFECT CALIBRATOR
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
                Dial In Your Ideal Cultivar.
              </h2>
              <p className="mt-2 text-sm text-[#A3B3A7]">
                Calibrate desired effect spectrum and potency to match directly with
                live batches on The Dankery shelf.
              </p>

              {/* Presets */}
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#070A08] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#22C55E] hover:text-[#4ADE80]"
                  >
                    <DankeryLeafCrest className="h-3 w-3.5 text-[#22C55E]" />
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Sliders */}
              <div className="mt-6 space-y-6 rounded-2xl border border-white/10 bg-[#070A08] p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="uppercase tracking-wider text-white">
                      1. Effect Spectrum
                    </span>
                    <span className="rounded bg-[#1F6E37]/40 px-2.5 py-0.5 font-mono text-[#4ADE80]">
                      {energyDial < 35
                        ? 'Indica Body Calm'
                        : energyDial > 68
                          ? 'Sativa Clarity'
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
                  <div className="mt-2 flex justify-between font-mono text-[10px] uppercase text-[#A3B3A7]">
                    <span>Deep Rest</span>
                    <span>Hybrid</span>
                    <span>Elevated Focus</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="uppercase tracking-wider text-white">
                      2. Cannabinoid Potency
                    </span>
                    <span className="rounded bg-white/10 px-2.5 py-0.5 font-mono text-white">
                      {intensityDial < 40
                        ? 'Micro / CBD Wellness'
                        : intensityDial > 75
                          ? 'High-Potency Reserve'
                          : 'Moderate Session'}{' '}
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

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs font-semibold uppercase text-[#A3B3A7]">
                    Format Preference:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'any', label: 'All Formats' },
                      { id: 'smoke', label: 'Flower & Pre-Rolls' },
                      { id: 'smokeless', label: 'Edibles & Extracts' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setRitualPref(opt.id as 'any' | 'smoke' | 'smokeless')
                        }
                        className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                          ritualPref === opt.id
                            ? 'bg-white text-[#070A08]'
                            : 'border border-white/15 bg-[#0E1410] text-[#A3B3A7] hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Matched Cultivar Cards */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#4ADE80]">
                    RECOMMENDED PAIRINGS
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    Curated Dispensary Matches
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEnergyDial(62);
                    setIntensityDial(74);
                    setRitualPref('any');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-white/80 hover:border-white hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {rankedMatches.map((entry, idx) => renderMatchCard(entry, idx))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
