import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';

export const VibeSynthesizer: React.FC = () => {
  const { products, addToStash, setStashOpen, setInspectedProduct } = useStore();

  const [energyDial, setEnergyDial] = useState<number>(48);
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
      const matchPct = Math.max(78, Math.min(99, Math.round(rawScore)));

      return { item, matchPct };
    });

    return scored.sort((a, b) => b.matchPct - a.matchPct).slice(0, 2);
  }, [products, energyDial, intensityDial, ritualPref]);

  const profiles = [
    { label: 'Evening Stillness', energy: 18, intensity: 86, ritual: 'smoke' as const },
    { label: 'Measured Social', energy: 64, intensity: 58, ritual: 'smokeless' as const },
    { label: 'Daytime Clarity', energy: 88, intensity: 74, ritual: 'any' as const },
    { label: 'Restorative CBD', energy: 34, intensity: 22, ritual: 'smokeless' as const },
  ];

  return (
    <section
      id="vibe-dial"
      className="grid-lines-dark scroll-mt-24 border-b border-[#15803D]/20 bg-[#F2F9F4] py-24 text-[#060907] md:py-32"
    >
      <div className="shell">
        {/* Crisp Light Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#15803D]/20 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-mega text-[#15803D]">
              BOTANICAL CONSULTATION
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[0.98] tracking-tight text-[#060907] sm:text-5xl">
              Formulation &amp; terpene guidance.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#060907]/75">
              Dial in your preferred terpene direction, cannabinoid strength, and
              preparation format to match live cultivars on The Dankery shelf.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEnergyDial(48);
              setIntensityDial(72);
              setRitualPref('any');
            }}
            className="self-start rounded-full border border-[#15803D] bg-white px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white lg:self-auto"
          >
            Reset Parameters
          </button>
        </div>

        {/* Consultation Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Crisp White Calibration Console */}
          <div className="rounded-[2px] border border-[#15803D]/25 bg-white p-7 shadow-[0_18px_50px_rgba(6,9,7,0.06)] sm:p-10 lg:col-span-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#15803D]">
              QUICK SESSION PROFILES
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profiles.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setEnergyDial(p.energy);
                    setIntensityDial(p.intensity);
                    setRitualPref(p.ritual);
                  }}
                  className="rounded-full border border-[#15803D]/30 bg-[#F2F9F4] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#060907] transition-colors hover:border-[#15803D] hover:bg-[#15803D] hover:text-white"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mt-9 space-y-8 border-t border-[#15803D]/15 pt-8">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                  <span className="text-[#060907]">TERPENE DIRECTION</span>
                  <span className="rounded bg-[#15803D] px-2.5 py-0.5 text-[10px] text-white">
                    {energyDial < 35
                      ? 'MYRCENE · REST'
                      : energyDial > 68
                        ? 'LIMONENE · CLARITY'
                        : 'CARYOPHYLLENE · BALANCED'}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={energyDial}
                  onChange={(e) => setEnergyDial(Number(e.target.value))}
                  className="lux-range mt-5 w-full"
                  aria-label="Terpene direction"
                />
                <div className="mt-2.5 flex justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#15803D]">
                  <span>Restorative</span>
                  <span>Equilibrium</span>
                  <span>Cerebral</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                  <span className="text-[#060907]">CANNABINOID DENSITY</span>
                  <span className="rounded bg-[#F2F9F4] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                    {intensityDial < 40
                      ? 'MICRO / CBD'
                      : intensityDial > 75
                        ? 'HIGH POTENCY'
                        : 'MODERATE'}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={intensityDial}
                  onChange={(e) => setIntensityDial(Number(e.target.value))}
                  className="lux-range mt-5 w-full"
                  aria-label="Cannabinoid density"
                />
              </div>

              <div className="border-t border-[#15803D]/15 pt-7">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#15803D]">
                  PREPARATION FORMAT
                </span>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {[
                    { id: 'any', label: 'All Preparations' },
                    { id: 'smoke', label: 'Whole Flower & Pre-Rolls' },
                    { id: 'smokeless', label: 'Rosin, Tinctures & Vapes' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setRitualPref(opt.id as 'any' | 'smoke' | 'smokeless')
                      }
                      className={`rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                        ritualPref === opt.id
                          ? 'bg-[#15803D] text-white shadow-md'
                          : 'border border-[#060907]/20 bg-white text-[#060907] hover:border-[#15803D]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Crisp Matched Cultivar Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {rankedMatches.map(({ item, matchPct }, index) => {
              const isPrimary = index === 0;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-[2px] border p-6 transition-all duration-300 ${
                    isPrimary
                      ? 'border-[#22C55E] bg-[#060907] text-white shadow-[0_22px_60px_rgba(6,9,7,0.22)]'
                      : 'border-[#15803D]/25 bg-white text-[#060907] shadow-[0_18px_50px_rgba(6,9,7,0.06)] hover:border-[#15803D]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between border-b pb-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] ${
                        isPrimary ? 'border-white/15' : 'border-[#060907]/10'
                      }`}
                    >
                      <span
                        className={
                          isPrimary ? 'text-[#4ADE80]' : 'text-[#15803D]'
                        }
                      >
                        {isPrimary ? 'PRIMARY MATCH' : 'SECONDARY MATCH'}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 ${
                          isPrimary
                            ? 'bg-[#22C55E] text-[#060907]'
                            : 'bg-[#F2F9F4] text-[#15803D]'
                        }`}
                      >
                        {matchPct}% MATCH
                      </span>
                    </div>

                    <div
                      onClick={() => setInspectedProduct(item)}
                      className="mt-5 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[2px] bg-black"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover saturate-110 transition-transform duration-700 ease-editorial hover:scale-105"
                      />
                    </div>

                    <div
                      className={`mt-5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
                        isPrimary ? 'text-[#4ADE80]' : 'text-[#15803D]'
                      }`}
                    >
                      <span>{item.strainType}</span>
                      <span>{item.formatTag}</span>
                    </div>

                    <h3
                      onClick={() => setInspectedProduct(item)}
                      className="mt-2 cursor-pointer font-serif text-2xl font-semibold transition-colors hover:text-[#22C55E]"
                    >
                      {item.name}
                    </h3>

                    <p
                      className={`mt-2 line-clamp-2 text-[14px] leading-relaxed ${
                        isPrimary ? 'text-white/80' : 'text-[#060907]/70'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`mt-6 border-t pt-5 ${
                      isPrimary ? 'border-white/15' : 'border-[#060907]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs font-bold">
                      <span className={isPrimary ? 'text-white/75' : 'text-[#060907]/70'}>
                        {item.potencyTag}
                      </span>
                      {item.priceDisplay && (
                        <span className="text-base">{item.priceDisplay}</span>
                      )}
                    </div>

                    <div className="mt-5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          addToStash(item.id);
                          setStashOpen(true);
                        }}
                        className={
                          isPrimary
                            ? 'btn-lux-solid flex-1 px-4 py-2.5 text-[10px]'
                            : 'flex-1 rounded-full bg-[#15803D] px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#22C55E] hover:text-[#060907]'
                        }
                      >
                        Reserve
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectedProduct(item)}
                        className={
                          isPrimary
                            ? 'btn-ghost px-4 py-2.5 text-[10px]'
                            : 'rounded-full border border-[#060907]/25 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#060907] hover:border-[#15803D] hover:text-[#15803D]'
                        }
                      >
                        Analysis
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
