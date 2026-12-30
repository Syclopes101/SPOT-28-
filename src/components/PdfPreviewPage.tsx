import React, { useState } from 'react';
import { ArrowLeft, Printer, Settings } from 'lucide-react';
import { MENU_CATEGORIES, ProductCategory } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

interface PdfPreviewPageProps {
  onBackToStore: () => void;
  onOpenOwnerPortal: () => void;
}

export const PdfPreviewPage: React.FC<PdfPreviewPageProps> = ({
  onBackToStore,
  onOpenOwnerPortal,
}) => {
  const { settings, products } = useStore();
  const [paperTheme, setPaperTheme] = useState<'ivory' | 'obsidian'>('ivory');

  const categories = MENU_CATEGORIES.filter(
    (c): c is Exclude<ProductCategory, 'All'> => c !== 'All'
  );

  const isDark = paperTheme === 'obsidian';

  return (
    <div className="min-h-screen bg-obsidian text-ivory print:bg-white print:text-black">
      {/* Top Action Toolbar (Hidden in @media print) */}
      <header className="no-print sticky top-0 z-40 border-b border-hairline-light bg-obsidian/92 backdrop-blur-md">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToStore}
              className="btn-ghost px-4 py-2 text-[10px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return
            </button>
            <div>
              <p className="font-serif text-lg text-ivory">
                A4 Botanical Index &amp; Counter Sheet
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex rounded-full border border-hairline-light p-0.5">
              <button
                type="button"
                onClick={() => setPaperTheme('ivory')}
                className={`rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                  !isDark ? 'bg-copper text-obsidian' : 'text-ivory/60 hover:text-ivory'
                }`}
              >
                Alabaster
              </button>
              <button
                type="button"
                onClick={() => setPaperTheme('obsidian')}
                className={`rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                  isDark ? 'bg-copper text-obsidian' : 'text-ivory/60 hover:text-ivory'
                }`}
              >
                Obsidian
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="btn-ghost px-4 py-2 text-[10px]"
            >
              <Settings className="h-3.5 w-3.5" />
              Studio
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-lux-solid px-5 py-2 text-[10px]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>
      </header>

      {/* Dedicated A4 Sheet */}
      <div className="mx-auto max-w-4xl px-6 py-12 print:max-w-none print:p-0">
        <div
          className={`rounded-[2px] border p-10 sm:p-14 print:border-0 print:bg-white print:p-8 print:text-black ${
            isDark
              ? 'border-hairline-light bg-obsidian-100 text-ivory'
              : 'border-hairline-dark bg-ivory text-obsidian'
          }`}
        >
          {/* Sheet Header */}
          <div
            className={`flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end ${
              isDark ? 'border-hairline-light' : 'border-hairline-dark'
            }`}
          >
            <DankeryLogoLockup
              theme={isDark ? 'dark' : 'light'}
              size="md"
              className="items-start"
            />

            <div className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-right">
              <p>{settings.address.full}</p>
              <p className="mt-1 opacity-65">DESK · {settings.phoneDisplay}</p>
            </div>
          </div>

          {/* Categorised Rows */}
          <div className="mt-10 space-y-10">
            {categories.map((category) => {
              const items = products.filter((p) => p.category === category);
              if (items.length === 0) return null;

              return (
                <section key={category} className="break-inside-avoid">
                  <div
                    className={`mb-4 flex items-baseline justify-between border-b pb-2 ${
                      isDark ? 'border-hairline-light' : 'border-hairline-dark'
                    }`}
                  >
                    <h3 className="font-serif text-2xl font-medium">{category}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-copper">
                      {items.length} FORMULATIONS
                    </span>
                  </div>

                  <div className="divide-y divide-current/10">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-baseline justify-between gap-6 py-3.5"
                      >
                        <div>
                          <div className="flex flex-wrap items-baseline gap-3">
                            <h4 className="font-serif text-lg font-medium">
                              {item.name}
                            </h4>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">
                              {item.strainType} · {item.potencyTag} · {item.formatTag}
                            </span>
                          </div>
                          <p className="mt-1 text-xs opacity-65">
                            {item.description}
                          </p>
                        </div>

                        <span className="shrink-0 font-mono text-sm font-medium">
                          {item.priceDisplay ?? 'POA'}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Print Footer */}
          <div
            className={`mt-12 flex flex-col justify-between gap-2 border-t pt-6 font-mono text-[10px] uppercase tracking-[0.22em] opacity-55 sm:flex-row ${
              isDark ? 'border-hairline-light' : 'border-hairline-dark'
            }`}
          >
            <span>
              {settings.tradingHours.map((h) => `${h.days}: ${h.hours}`).join(' · ')}
            </span>
            <span>STRICTLY ADULTS 18+</span>
          </div>
        </div>
      </div>
    </div>
  );
};
