import React, { useState, useMemo } from 'react';
import { Sliders, Sparkles, Plus, Microscope, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductItem } from '../data/spot28Config';
import { CannabisLeafIcon } from './CannabisIcons';

export const VibeSynthesizer: React.FC = () => {
  const { products, addToStash, setStashOpen, setInspectedProduct } = useStore();

  const [energyDial, setEnergyDial] = useState<number>(65);
  const [intensityDial, setIntensityDial] = useState<number>(72);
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
      const matchPct = Math.max(70, Math.min(99, Math.round(rawScore)));

      return { item, matchPct };
    });

    return scored.sort((a, b) => b.matchPct - a.matchPct).slice(0, 2);
  }, [products, energyDial, intensityDial, ritualPref]);

  const presets = [
    { label: 'Heavy Kush Couch-Lock', energy: 15, intensity: 88, ritual: 'smoke' as const },
    { label: 'Juicy Tangie Social', energy: 72, intensity: 60, ritual: 'smokeless' as const },
    { label: 'Wake & Bake Spark', energy: 94, intensity: 78, ritual: 'any' as const },
    { label: 'Chill CBD No-High', energy: 35, intensity: 20, ritual: 'smokeless' as const },
  ];

  const renderMatchCard = (entry: { item: ProductItem; matchPct: number }, rank: number) => {
    const { item, matchPct } = entry;
    const isTop = rank === 0;

    return (
      <div
        key={item.id}
        className={`bubble-card group relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] border-2 p-5 transition duration-300 hover:-translate-y-1 ${
          isTop
            ? 'border-[#FF6B1A] bg-[#0B120D]'
            : 'border-[#22C55E]/40 bg-[#070907]'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                isTop
                  ? 'bg-[#FF6B1A] text-[#070907]'
                  : 'bg-[#22C55E] text-[#070907]'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {matchPct}% Match {isTop ? '· TOP BUD' : ''}
            </span>
            {item.priceDisplay && (
              <span className="rounded-full bg-[#22C55E]/15 px-3 py-0.5 font-mono text-xs font-extrabold text-[#4ADE80]">
                {item.priceDisplay}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3.5">
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 shrink-0 rounded-full border-2 border-[#22C55E] object-cover transition duration-500 group-hover:scale-105"
            />
            <div>
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B1A]">
                {item.category} · {item.strainType}
              </p>
              <h4 className="mt-0.5 font-display text-xl font-extrabold text-[#F7F9F7]">
                {item.name}
              </h4>
              <p className="mt-0.5 font-mono text-[11px] font-bold text-[#4ADE80]">
                {item.potencyTag}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {item.tastingNotes.map((n) => (
              <span
                key={n}
                className="rounded-full border border-[#22C55E]/30 bg-[#131C16] px-2.5 py-0.5 text-[11px] font-bold text-[#F7F9F7]"
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              addToStash(item.id);
              setStashOpen(true);
            }}
            className="terp-bubble inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#070907] transition hover:scale-105"
          >
            <Plus className="h-3.5 w-3.5" />
            Stash It
          </button>
          <button
            type="button"
            onClick={() => setInspectedProduct(item)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#22C55E]/50 bg-[#0E1410] px-3.5 py-2.5 text-xs font-extrabold text-[#4ADE80] transition hover:bg-[#22C55E] hover:text-[#070907]"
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
      className="bg-2027-grid scroll-mt-24 border-b border-[#22C55E]/25 bg-[#060906] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-pod-2027 rounded-[3rem] border-2 border-[#22C55E]/45 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* LEFT: Bubble Sliders */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1A]/50 bg-[#FF6B1A]/15 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF6B1A]">
                <Sliders className="h-3.5 w-3.5" />
                INTERACTIVE HIGH MIXER
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F7F9F7] sm:text-4xl">
                Mix Your Ideal Terp Buzz.
              </h2>
              <p className="mt-2 text-sm text-[#9EB3A4]">
                Slide the glowing Kush-to-Tangie bubble faders or tap a session preset to
                match with your ultimate Spot 28 strain.
              </p>

              {/* Bouncy Preset Bubbles */}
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/40 bg-[#070907] px-3.5 py-2 text-xs font-bold text-[#F7F9F7] transition hover:scale-105 hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                  >
                    <CannabisLeafIcon className="h-3 w-3 text-[#22C55E]" />
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Bubble Sliders Box */}
              <div className="mt-6 space-y-6 rounded-[2rem] border border-white/10 bg-[#070907] p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="uppercase tracking-wider text-[#4ADE80]">
                      1. Headspace Bubble
                    </span>
                    <span className="rounded-full bg-[#FF6B1A]/20 px-3 py-0.5 font-mono text-[#FF6B1A]">
                      {energyDial < 35
                        ? 'Indica Couch-Melt'
                        : energyDial > 68
                          ? 'Tangie Sativa Lift'
                          : '50/50 Hybrid Float'}{' '}
                      ({energyDial}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={energyDial}
                    onChange={(e) => setEnergyDial(Number(e.target.value))}
                    className="spot-slider mt-3 w-full"
                    aria-label="Headspace slider"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] font-bold uppercase text-[#9EB3A4]">
                    <span className="text-[#22C55E]">● Deep Kush Chill</span>
                    <span>Hybrid</span>
                    <span className="text-[#FF6B1A]">Tangie Spark ●</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="uppercase tracking-wider text-[#4ADE80]">
                      2. THC Strength Level
                    </span>
                    <span className="rounded-full bg-[#22C55E]/20 px-3 py-0.5 font-mono text-[#4ADE80]">
                      {intensityDial < 40
                        ? 'Mellow / CBD Calm'
                        : intensityDial > 75
                          ? 'Loud Exotic Potency'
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
                    className="spot-slider mt-3 w-full"
                    aria-label="THC Strength slider"
                  />
                </div>

                {/* Format Bubble Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs font-bold uppercase text-[#9EB3A4]">
                    Session Style:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'any', label: 'All Goodies' },
                      { id: 'smoke', label: 'Flower & Joints' },
                      { id: 'smokeless', label: 'Gummies & Vapes' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setRitualPref(opt.id as 'any' | 'smoke' | 'smokeless')
                        }
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                          ritualPref === opt.id
                            ? 'bg-[#22C55E] text-[#070907]'
                            : 'border border-white/15 bg-[#0E1410] text-[#9EB3A4] hover:text-[#F7F9F7]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Matched Bubble Cards */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#22C55E]">
                    LIVE BUDTENDER PICKS
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F7F9F7]">
                    Your Custom Stash Match
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEnergyDial(65);
                    setIntensityDial(72);
                    setRitualPref('any');
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#FF6B1A] hover:border-[#FF6B1A]"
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
