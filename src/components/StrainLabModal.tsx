import React from 'react';
import {
  X,
  Plus,
  MessageCircle,
  FlaskConical,
  Droplets,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../data/spot28Config';
import { DankeryLeafCrest, TerpDropIcon } from './CannabisIcons';

export const StrainLabModal: React.FC = () => {
  const {
    inspectedProduct,
    setInspectedProduct,
    addToStash,
    setStashOpen,
    settings,
  } = useStore();

  if (!inspectedProduct) return null;

  const fx = inspectedProduct.effects ?? {
    relaxation: 80,
    euphoria: 84,
    creativity: 72,
    bodyCalm: 78,
  };

  const terpenes = inspectedProduct.terpenes ?? [
    { name: 'Limonene', aroma: 'Bright Citrus Uplift', percentage: '0.88%' },
    { name: 'Caryophyllene', aroma: 'Warm Botanical Spice', percentage: '0.64%' },
    { name: 'Myrcene', aroma: 'Smooth Herbal Calm', percentage: '0.52%' },
  ];

  const inquiryMsg = `Hi ${settings.name} Dispensary, I'm inspecting ${inspectedProduct.name} (${inspectedProduct.potencyTag}) on your menu and would like to check availability at ${settings.address.street}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A08]/90 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={`${inspectedProduct.name} Terpene & Lab Profile`}
      onClick={() => setInspectedProduct(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="dank-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/20 p-5 sm:p-8"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setInspectedProduct(null)}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#070A08] text-white transition hover:border-[#22C55E] hover:text-[#4ADE80]"
          aria-label="Close Cultivar Modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Product Image & Batch Card */}
          <div className="md:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#070A08]">
              <img
                src={inspectedProduct.image}
                alt={inspectedProduct.name}
                className="aspect-square w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#113D1F] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white">
                  <DankeryLeafCrest className="h-3 w-3.5 text-[#4ADE80]" />
                  {inspectedProduct.strainType}
                </span>
                {inspectedProduct.priceDisplay && (
                  <span className="rounded-md bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-[#070A08]">
                    {inspectedProduct.priceDisplay}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#070A08] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#4ADE80]">
                <Sparkles className="h-3.5 w-3.5" />
                BUDTENDER PAIRING NOTE
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A3B3A7]">
                {inspectedProduct.pairingNote ??
                  'Best enjoyed in a clean session environment with chilled sparkling water.'}
              </p>
            </div>
          </div>

          {/* COA Terpene & Effect Breakdown */}
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#4ADE80]">
                <FlaskConical className="h-3.5 w-3.5" />
                {inspectedProduct.category} · CULTIVAR LAB PROFILE
              </div>

              <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-white">
                {inspectedProduct.name}
              </h3>

              <div className="mt-2 flex flex-wrap gap-2 font-mono text-xs">
                <span className="rounded-md border border-[#22C55E]/40 bg-[#1F6E37]/25 px-2.5 py-1 font-bold text-[#4ADE80]">
                  {inspectedProduct.potencyTag}
                </span>
                <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-white">
                  {inspectedProduct.formatTag}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#A3B3A7]">
                {inspectedProduct.description}
              </p>

              {/* Cannabinoid Effect Spectrum */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#070A08] p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/70">
                  EFFECT SPECTRUM
                </p>
                <div className="mt-3 space-y-2.5">
                  {[
                    { label: 'Relaxation', val: fx.relaxation, color: 'bg-[#22C55E]' },
                    { label: 'Euphoria', val: fx.euphoria, color: 'bg-white' },
                    { label: 'Creative Focus', val: fx.creativity, color: 'bg-[#4ADE80]' },
                    { label: 'Body Calm', val: fx.bodyCalm, color: 'bg-[#1F6E37]' },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="flex justify-between font-mono text-[11px] font-semibold">
                        <span className="text-white">{bar.label}</span>
                        <span className="text-[#A3B3A7]">{bar.val}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${bar.color}`}
                          style={{ width: `${bar.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dominant Terpenes */}
              <div className="mt-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#4ADE80]">
                  <Droplets className="h-3.5 w-3.5" />
                  DOMINANT TERPENES
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {terpenes.map((t) => (
                    <div
                      key={t.name}
                      className="rounded-xl border border-white/10 bg-[#070A08] p-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-white">
                          <TerpDropIcon className="h-3 w-3 text-[#22C55E]" />
                          {t.name}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#4ADE80]">
                          {t.percentage}
                        </span>
                      </div>
                      <p className="mt-1 text-[10px] text-[#A3B3A7]">{t.aroma}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  addToStash(inspectedProduct.id);
                  setInspectedProduct(null);
                  setStashOpen(true);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#070A08] transition hover:bg-[#22C55E]"
              >
                <Plus className="h-4 w-4" />
                Add to Pickup Stash
              </button>

              <a
                href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#22C55E] bg-[#1F6E37] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#22C55E] hover:text-[#070A08]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
