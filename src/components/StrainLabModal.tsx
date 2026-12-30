import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../data/spot28Config';

export const StrainLabModal: React.FC = () => {
  const {
    inspectedProduct,
    setInspectedProduct,
    addToStash,
    setStashOpen,
    settings,
  } = useStore();

  useEffect(() => {
    if (!inspectedProduct) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [inspectedProduct, setInspectedProduct]);

  if (!inspectedProduct) return null;

  const fx = inspectedProduct.effects ?? {
    relaxation: 80,
    euphoria: 84,
    creativity: 72,
    bodyCalm: 78,
  };

  const terpenes = inspectedProduct.terpenes ?? [
    { name: 'Limonene', aroma: 'Citrus Rind & Uplift', percentage: '0.88%' },
    { name: 'Caryophyllene', aroma: 'Warm Clove & Calm', percentage: '0.64%' },
    { name: 'Myrcene', aroma: 'Botanical Earth', percentage: '0.52%' },
  ];

  const inquiryMsg = `Good day ${settings.name}, I would like to enquire regarding availability of ${inspectedProduct.name} (${inspectedProduct.potencyTag}) at ${settings.address.street}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/88 p-4 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${inspectedProduct.name} Certificate of Analysis`}
      onClick={() => setInspectedProduct(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hairline relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2px] bg-obsidian-100 p-6 sm:p-10 animate-scale-in"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setInspectedProduct(null)}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline-light text-ivory/70 transition-colors duration-500 hover:border-copper hover:text-copper"
          aria-label="Close Analysis Modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Left Image & Pairing */}
          <div className="md:col-span-5">
            <div className="hairline overflow-hidden rounded-[2px] bg-obsidian p-2">
              <img
                src={inspectedProduct.image}
                alt={inspectedProduct.name}
                className="aspect-square w-full rounded-[2px] object-cover"
              />
            </div>

            <div className="hairline mt-5 rounded-[2px] bg-obsidian/60 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper">
                DISPENSARY NOTE
              </p>
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/80">
                {inspectedProduct.pairingNote ??
                  'Store sealed away from direct light at ambient room temperature to preserve volatile aromatics.'}
              </p>
            </div>
          </div>

          {/* Right Analysis */}
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <p className="eyebrow">CERTIFICATE OF ANALYSIS</p>

              <h3 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-4xl">
                {inspectedProduct.name}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-4 border-y border-hairline-light py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/65">
                <span>{inspectedProduct.strainType}</span>
                <span>·</span>
                <span className="text-copper">{inspectedProduct.potencyTag}</span>
                <span>·</span>
                <span>{inspectedProduct.formatTag}</span>
              </div>

              <p className="mt-4 text-[14px] leading-relaxed text-white/80">
                {inspectedProduct.description}
              </p>

              {/* Effect Indices */}
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/75">
                  PHYSIOLOGICAL INDEX
                </p>
                <div className="mt-3.5 space-y-3">
                  {[
                    { label: 'Relaxation', val: fx.relaxation },
                    { label: 'Euphoria', val: fx.euphoria },
                    { label: 'Clarity', val: fx.creativity },
                    { label: 'Somatic Calm', val: fx.bodyCalm },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-ivory/75">{bar.label}</span>
                        <span className="text-white/75">{bar.val}%</span>
                      </div>
                      <div className="mt-1.5 h-px w-full bg-hairline-light">
                        <div
                          className="h-px bg-copper transition-all duration-700 ease-editorial"
                          style={{ width: `${bar.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dominant Terpenes */}
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/75">
                  DOMINANT TERPENE FRACTION
                </p>
                <div className="mt-3 divide-y divide-hairline-light border-y border-hairline-light">
                  {terpenes.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-medium text-ivory">{t.name}</span>
                        <span className="ml-2.5 text-white/75">{t.aroma}</span>
                      </div>
                      <span className="font-mono text-copper">{t.percentage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 flex flex-col gap-3 border-t border-hairline-light pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
                  TARIFF
                </span>
                <span className="font-mono text-lg text-ivory">
                  {inspectedProduct.priceDisplay ?? 'Upon Request'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToStash(inspectedProduct.id);
                    setInspectedProduct(null);
                    setStashOpen(true);
                  }}
                  className="btn-lux-solid"
                >
                  Add To Reservation
                </button>

                <a
                  href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Enquire
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
