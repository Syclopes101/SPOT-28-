import React, { useState } from 'react';
import { Flame, Candy, Thermometer, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const VibeSynthesizer: React.FC = () => {
  const { products, addToStash, setStashOpen, setInspectedProduct } = useStore();

  const [activeTool, setActiveTool] = useState<'edible' | 'dab'>('edible');

  // Edible Calculator State
  const [tolerance, setTolerance] = useState<'rookie' | 'regular' | 'veteran'>('regular');
  const [goal, setGoal] = useState<'chill' | 'giggly' | 'astronaut'>('giggly');

  // Dab Temp Timer State
  const [dabStyle, setDabStyle] = useState<'terpy' | 'balanced' | 'clouds'>('terpy');

  const edibleResult = (() => {
    const baseMg =
      tolerance === 'rookie' ? 10 : tolerance === 'regular' ? 25 : 50;
    const mult = goal === 'chill' ? 0.6 : goal === 'giggly' ? 1 : 1.6;
    const recMg = Math.round((baseMg * mult) / 5) * 5;

    const cubesCount =
      recMg <= 15
        ? '1/4 of a Dankery 50mg Cube (~12.5mg)'
        : recMg <= 30
          ? 'Half a Dankery 50mg Cube (25mg) or 1 Cap Nano Syrup (30mg)'
          : recMg <= 55
            ? '1 Full Dankery 50mg Rosin Cube'
            : '1.5 – 2 Dankery Rosin Cubes (75mg–100mg · Buckle Up!)';

    const matchItem =
      goal === 'giggly' || tolerance === 'rookie'
        ? products.find((p) => p.id === 'green-ambulance-creme-soda-lean') ?? products[0]
        : products.find((p) => p.id === 'lekker-granadilla-guava-cubes') ?? products[0];

    return { recMg, cubesCount, matchItem };
  })();

  const dabResult = (() => {
    if (dabStyle === 'terpy') {
      return {
        tempF: '480°F – 510°F',
        tempC: '250°C – 265°C',
        heatSec: '30s Torch Heat',
        coolSec: '55s Cool-Down',
        verdict:
          'Maximum tropical papaya & mango terps — smooth on the chest, zero burnt puddle.',
        matchItem:
          products.find((p) => p.id === 'papaya-guava-wet-badder-dab') ?? products[0],
      };
    }
    if (dabStyle === 'balanced') {
      return {
        tempF: '520°F – 545°F',
        tempC: '270°C – 285°C',
        heatSec: '35s Torch Heat',
        coolSec: '45s Cool-Down',
        verdict:
          'Sweet spot for THCA Diamonds & Live Sauce — Milky clouds + full lemon-gas punch.',
        matchItem:
          products.find((p) => p.id === 'rainbow-thca-diamonds-sauce') ?? products[0],
      };
    }
    return {
      tempF: '560°F – 580°F',
      tempC: '295°C – 305°C',
      heatSec: '35s Torch Heat',
      coolSec: '35s Cool-Down',
      verdict:
        'Heavy instant lung expansion & thick vapour — best through a water recycler rig.',
      matchItem:
        products.find((p) => p.id === 'dichroic-emerald-recycler-rig') ?? products[0],
    };
  })();

  return (
    <section
      id="vibe-dial"
      className="bg-club-dots-dark scroll-mt-20 border-b-2 border-[#060A07] bg-[#060A07] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#4ADE80] bg-[#15803D] px-4 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-white">
              <Flame className="h-4 w-4 text-[#4ADE80]" />
              INTERACTIVE SESH LAB · EDIBLES &amp; 710 DABS
            </span>
            <h2 className="mt-3 font-brand text-4xl font-bold uppercase tracking-wide text-white sm:text-5xl">
              Edible Dosage Meter &amp; 710 Dab Temp Guide
            </h2>
          </div>

          {/* Tool Switcher */}
          <div className="inline-flex rounded-2xl border-2 border-white/25 bg-[#0E1711] p-1.5">
            <button
              type="button"
              onClick={() => setActiveTool('edible')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-brand text-sm font-bold uppercase tracking-wider transition ${
                activeTool === 'edible'
                  ? 'bg-[#22C55E] text-[#060A07]'
                  : 'text-white hover:text-[#4ADE80]'
              }`}
            >
              <Candy className="h-4 w-4" />
              Edible Dose Check
            </button>
            <button
              type="button"
              onClick={() => setActiveTool('dab')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-brand text-sm font-bold uppercase tracking-wider transition ${
                activeTool === 'dab'
                  ? 'bg-[#22C55E] text-[#060A07]'
                  : 'text-white hover:text-[#4ADE80]'
              }`}
            >
              <Thermometer className="h-4 w-4" />
              710 Dab Dial
            </button>
          </div>
        </div>

        {/* TOOL 1: EDIBLE DOSAGE CALCULATOR */}
        {activeTool === 'edible' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="club-sticker-dark rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-brand text-2xl font-bold uppercase text-[#4ADE80]">
                1. What&apos;s Your Smoke / Edible Tolerance?
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { id: 'rookie', title: 'Weekend Toker', sub: 'Low tolerance · Easygoing' },
                  { id: 'regular', title: 'Daily Smoker', sub: '1–2 joints a day' },
                  { id: 'veteran', title: 'Heavy Hitter', sub: 'Bongs, dabs & indoors daily' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setTolerance(opt.id as 'rookie' | 'regular' | 'veteran')
                    }
                    className={`rounded-2xl border-2 p-4 text-left transition ${
                      tolerance === opt.id
                        ? 'border-[#060A07] bg-white text-[#060A07] shadow-[4px_4px_0px_#22C55E]'
                        : 'border-white/20 bg-[#060A07] text-white hover:border-[#4ADE80]'
                    }`}
                  >
                    <p className="font-brand text-lg font-bold uppercase">{opt.title}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        tolerance === opt.id ? 'text-[#060A07]/75' : 'text-white/65'
                      }`}
                    >
                      {opt.sub}
                    </p>
                  </button>
                ))}
              </div>

              <h3 className="mt-7 font-brand text-2xl font-bold uppercase text-[#4ADE80]">
                2. How Zooted Are You Trying To Get?
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { id: 'chill', title: 'Mellow Buzz', sub: 'Still social at the braai' },
                  { id: 'giggly', title: 'Proper Lekker', sub: 'Floaty, giggly &hungry' },
                  { id: 'astronaut', title: 'Space Cadet', sub: 'Cancel all plans tonight' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setGoal(opt.id as 'chill' | 'giggly' | 'astronaut')
                    }
                    className={`rounded-2xl border-2 p-4 text-left transition ${
                      goal === opt.id
                        ? 'border-[#060A07] bg-[#22C55E] text-[#060A07] shadow-[4px_4px_0px_#FFFFFF]'
                        : 'border-white/20 bg-[#060A07] text-white hover:border-[#4ADE80]'
                    }`}
                  >
                    <p className="font-brand text-lg font-bold uppercase">{opt.title}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        goal === opt.id ? 'text-[#060A07]/80' : 'text-white/65'
                      }`}
                    >
                      {opt.sub}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Result Card */}
            <div className="club-sticker-white flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="rounded-lg bg-[#060A07] px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#4ADE80]">
                  YOUR SWEET-SPOT DOSE
                </span>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-brand text-6xl font-bold text-[#060A07]">
                    ~{edibleResult.recMg}mg
                  </span>
                  <span className="font-mono text-sm font-extrabold uppercase text-[#15803D]">
                    THC SWEET SPOT
                  </span>
                </div>

                <p className="mt-3 rounded-2xl border-2 border-[#060A07] bg-[#F2F9F4] p-3.5 font-sans text-sm font-bold text-[#060A07]">
                  Take: <span className="text-[#15803D]">{edibleResult.cubesCount}</span>
                </p>

                {edibleResult.matchItem && (
                  <div className="mt-4 flex items-center gap-3.5 rounded-2xl border-2 border-[#060A07] bg-white p-3">
                    <img
                      src={edibleResult.matchItem.image}
                      alt={edibleResult.matchItem.name}
                      className="h-16 w-16 rounded-xl border border-[#060A07] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] font-extrabold uppercase text-[#15803D]">
                        MATCHED DANKERY EDIBLE
                      </span>
                      <p className="truncate font-brand text-lg font-bold uppercase text-[#060A07]">
                        {edibleResult.matchItem.name}
                      </p>
                      <p className="font-mono text-xs font-extrabold text-[#060A07]">
                        {edibleResult.matchItem.priceDisplay}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {edibleResult.matchItem && (
                <div className="mt-5 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      addToStash(edibleResult.matchItem.id);
                      setStashOpen(true);
                    }}
                    className="club-btn-black flex flex-1 items-center justify-center gap-1.5 rounded-xl py-3.5 font-brand text-sm font-bold uppercase tracking-wider"
                  >
                    <Plus className="h-4 w-4 text-[#4ADE80]" />
                    Bag This Edible
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedProduct(edibleResult.matchItem)}
                    className="rounded-xl border-2 border-[#060A07] bg-[#22C55E] px-4 py-3.5 font-mono text-xs font-extrabold uppercase text-[#060A07]"
                  >
                    Lab Info
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TOOL 2: 710 DAB TEMP & QUARTZ BANGER TIMER */}
        {activeTool === 'dab' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="club-sticker-dark rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-brand text-2xl font-bold uppercase text-[#4ADE80]">
                Pick Your 710 Dab Style (Rosin vs Diamonds)
              </h3>
              <p className="mt-1 text-sm text-white/75">
                Never scorch R650 hash rosin! Tap how you like to dab to get exact
                quartz banger torch &amp; cool-down timings.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {[
                  {
                    id: 'terpy',
                    title: 'Low-Temp Terp Chaser',
                    sub: 'Best for Cold-Cure Hash Rosin Badder',
                  },
                  {
                    id: 'balanced',
                    title: 'Golden Middle Punch',
                    sub: 'Best for THCA Diamonds & Terp Sauce',
                  },
                  {
                    id: 'clouds',
                    title: 'Heavy Rig Clouds',
                    sub: 'Thick milk through a recycler rig',
                  },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() =>
                      setDabStyle(mode.id as 'terpy' | 'balanced' | 'clouds')
                    }
                    className={`rounded-2xl border-2 p-4 text-left transition ${
                      dabStyle === mode.id
                        ? 'border-[#060A07] bg-[#22C55E] text-[#060A07] shadow-[4px_4px_0px_#FFFFFF]'
                        : 'border-white/20 bg-[#060A07] text-white hover:border-[#4ADE80]'
                    }`}
                  >
                    <p className="font-brand text-lg font-bold uppercase">{mode.title}</p>
                    <p
                      className={`mt-1 text-xs ${
                        dabStyle === mode.id ? 'text-[#060A07]/80' : 'text-white/65'
                      }`}
                    >
                      {mode.sub}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-[#060A07] p-4 font-mono">
                <div>
                  <span className="block text-[10px] uppercase text-[#4ADE80]">
                    STEP 1 · TORCH QUARTZ
                  </span>
                  <span className="mt-1 block text-xl font-extrabold text-white">
                    {dabResult.heatSec}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-[#4ADE80]">
                    STEP 2 · LET BANGER COOL
                  </span>
                  <span className="mt-1 block text-xl font-extrabold text-white">
                    {dabResult.coolSec}
                  </span>
                </div>
              </div>
            </div>

            <div className="club-sticker-white flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="rounded-lg bg-[#15803D] px-3 py-1 font-mono text-xs font-extrabold uppercase text-white">
                  TARGET BANGER TEMP
                </span>
                <p className="mt-4 font-brand text-4xl font-bold text-[#060A07]">
                  {dabResult.tempC}
                </p>
                <p className="font-mono text-xs font-extrabold text-[#15803D]">
                  ({dabResult.tempF})
                </p>

                <p className="mt-3 text-xs font-semibold leading-relaxed text-[#060A07]/80">
                  {dabResult.verdict}
                </p>

                {dabResult.matchItem && (
                  <div className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-[#060A07] bg-[#F2F9F4] p-3">
                    <img
                      src={dabResult.matchItem.image}
                      alt={dabResult.matchItem.name}
                      className="h-16 w-16 rounded-xl border border-[#060A07] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] font-extrabold uppercase text-[#15803D]">
                        RECOMMENDED 710 PICK
                      </span>
                      <p className="truncate font-brand text-lg font-bold uppercase text-[#060A07]">
                        {dabResult.matchItem.name}
                      </p>
                      <p className="font-mono text-xs font-extrabold text-[#060A07]">
                        {dabResult.matchItem.priceDisplay}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {dabResult.matchItem && (
                <button
                  type="button"
                  onClick={() => {
                    addToStash(dabResult.matchItem.id);
                    setStashOpen(true);
                  }}
                  className="club-btn-black mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-brand text-sm font-bold uppercase tracking-wider"
                >
                  <Plus className="h-4 w-4 text-[#4ADE80]" />
                  Add To Stash
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
