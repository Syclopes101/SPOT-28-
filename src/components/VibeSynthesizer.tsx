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
      className="scroll-mt-24 border-b border-hairline-light bg-obsidian-200 py-24 md:py-32"
    >
      <div className="shell">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-hairline-light pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">BOTANICAL CONSULTATION</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Formulation &amp; terpene guidance.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ivory/55">
              Specify your preferred terpene direction, cannabinoid strength, and
              preparation format to surface the most suitable formulations currently
              in stock.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEnergyDial(48);
              setIntensityDial(72);
              setRitualPref('any');
            }}
            className="btn-ghost self-start lg:self-auto"
          >
            Reset Parameters
          </button>
        </div>

        {/* Clinical Consultation Panel */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Controls */}
          <div className="hairline rounded-[2px] bg-obsidian-100/40 p-7 sm:p-10 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ivory/45">
              SESSION PROFILES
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
                  className="btn-ghost px-4 py-2 text-[10px]"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mt-10 space-y-9 border-t border-hairline-light pt-8">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-ivory/75">TERPENE DIRECTION</span>
                  <span className="text-copper">
                    {energyDial < 35
                      ? 'SEDative / MYRCENE'
                      : energyDial > 68
                        ? 'ELEVATED / LIMONENE'
                        : 'BALANCED / CARYOPHYLLENE'}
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
                <div className="mt-2.5 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/35">
                  <span>Restorative</span>
                  <span>Equilibrium</span>
                  <span>Cerebral</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-ivory/75">CANNABINOID DENSITY</span>
                  <span className="text-copper">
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

              <div className="border-t border-hairline-light pt-7">
                <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-ivory/45">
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
                      className={
                        ritualPref === opt.id
                          ? 'btn-lux-solid px-4 py-2 text-[10px]'
                          : 'btn-ghost px-4 py-2 text-[10px]'
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Selections */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {rankedMatches.map(({ item, matchPct }, index) => (
              <article
                key={item.id}
                className="hairline flex flex-col justify-between rounded-[2px] bg-obsidian-100/40 p-6 transition-colors duration-500 ease-editorial hover:border-copper"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-hairline-light pb-3 font-mono text-[10px] uppercase tracking-[0.24em]">
                    <span className="text-copper">
                      {index === 0 ? 'PRIMARY RECOMMENDATION' : 'SECONDARY'}
                    </span>
                    <span className="text-ivory/65">{matchPct}% ALIGNMENT</span>
                  </div>

                  <div
                    onClick={() => setInspectedProduct(item)}
                    className="mt-5 aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[2px] border border-hairline-light bg-obsidian"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/45">
                    <span>{item.strainType}</span>
                    <span>{item.formatTag}</span>
                  </div>

                  <h3
                    onClick={() => setInspectedProduct(item)}
                    className="mt-2 cursor-pointer font-serif text-2xl font-medium text-ivory transition-colors duration-500 hover:text-copper"
                  >
                    {item.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-ivory/55">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-hairline-light pt-5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-ivory/50">{item.potencyTag}</span>
                    {item.priceDisplay && (
                      <span className="text-ivory">{item.priceDisplay}</span>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        addToStash(item.id);
                        setStashOpen(true);
                      }}
                      className="btn-lux-solid flex-1 px-4 py-2.5 text-[10px]"
                    >
                      Reserve
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectedProduct(item)}
                      className="btn-ghost px-4 py-2.5 text-[10px]"
                    >
                      Analysis
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
