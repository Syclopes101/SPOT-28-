import React from 'react';
import { X, Plus, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon } from './CannabisIcons';

export const TerpeneInspectorModal: React.FC = () => {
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
    euphoria: 82,
    creativity: 74,
    bodyCalm: 78,
  };

  const terps = inspectedProduct.terpenes ?? [
    { name: 'Myrcene', percentage: '1.40%', aroma: 'Sticky Kush Earth' },
    { name: 'Limonene', percentage: '0.95%', aroma: 'Tangie Citrus Peel' },
    { name: 'Caryophyllene', percentage: '0.78%', aroma: 'Warm Spice' },
  ];

  const inquiryMsg = `Hi ${settings.name}! Checking out ${inspectedProduct.name} (${inspectedProduct.potencyTag}) on the Terp Bubble Card—is it in stock at ${settings.address.street}?`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
      onClick={() => setInspectedProduct(null)}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bubble-card max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2.75rem] border-2 border-[#22C55E] bg-[#0D130F] shadow-2xl"
      >
        {/* Top Bubble Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#070907] px-7 py-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#4ADE80]">
            <CannabisLeafIcon className="h-4 w-4 text-[#FF6B1A]" />
            <span>TERP LAB BUBBLE // {inspectedProduct.batchCode ?? 'SMALL BATCH #28'}</span>
          </div>
          <button
            type="button"
            onClick={() => setInspectedProduct(null)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0E1410] text-[#F7F9F7] hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border-2 border-[#FF6B1A] bg-[#070907]">
              <img
                src={inspectedProduct.image}
                alt={inspectedProduct.name}
                className="aspect-square w-full object-cover"
              />
            </div>

            {inspectedProduct.pairingNote && (
              <div className="mt-4 rounded-3xl border border-[#22C55E]/40 bg-[#22C55E]/10 p-4">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B1A]">
                  SESSION PAIRING VIBE
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#F7F9F7]">
                  {inspectedProduct.pairingNote}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#22C55E] px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#070907]">
                  {inspectedProduct.category} · {inspectedProduct.strainType}
                </span>
                {inspectedProduct.priceDisplay && (
                  <span className="terp-bubble rounded-full bg-[#FF6B1A] px-4 py-1 font-mono text-sm font-extrabold text-[#070907]">
                    {inspectedProduct.priceDisplay}
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-3xl font-extrabold text-[#F7F9F7]">
                {inspectedProduct.name}
              </h3>
              <p className="mt-1 font-mono text-xs font-bold text-[#4ADE80]">
                {inspectedProduct.potencyTag} · {inspectedProduct.formatTag}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#9EB3A4]">
                {inspectedProduct.description}
              </p>

              {/* Terpene Orbs */}
              <div className="mt-5">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#FF6B1A]">
                  DOMINANT TERPENE BUBBLES
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {terps.map((t, i) => (
                    <div
                      key={t.name}
                      className={`rounded-2xl border p-3 ${
                        i % 2 === 0
                          ? 'border-[#22C55E]/40 bg-[#070907]'
                          : 'border-[#FF6B1A]/40 bg-[#070907]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs font-extrabold">
                        <span className="text-[#F7F9F7]">{t.name}</span>
                        <span className={i % 2 === 0 ? 'text-[#4ADE80]' : 'text-[#FF6B1A]'}>
                          {t.percentage}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#9EB3A4]">{t.aroma}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Effect Bars */}
              <div className="mt-5 rounded-3xl border border-white/10 bg-[#070907] p-4">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#4ADE80]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF6B1A]" />
                  <span>HIGH METER</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Relaxation', value: fx.relaxation, color: '#22C55E' },
                    { label: 'Euphoria', value: fx.euphoria, color: '#FF6B1A' },
                    { label: 'Creative Spark', value: fx.creativity, color: '#FF8C42' },
                    { label: 'Body Melt', value: fx.bodyCalm, color: '#4ADE80' },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex justify-between font-mono text-[10px] font-bold uppercase">
                        <span className="text-[#9EB3A4]">{metric.label}</span>
                        <span className="text-[#F7F9F7]">{metric.value}%</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${metric.value}%`,
                            backgroundColor: metric.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  addToStash(inspectedProduct.id);
                  setInspectedProduct(null);
                  setStashOpen(true);
                }}
                className="terp-bubble inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#070907] transition hover:scale-105"
              >
                <Plus className="h-4 w-4" />
                Drop In Stash Jar
              </button>

              <a
                href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="terp-bubble inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#22C55E] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#070907] transition hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
