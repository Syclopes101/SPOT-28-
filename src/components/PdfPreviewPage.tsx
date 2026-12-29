import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  Settings,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import { MENU_CATEGORIES, ProductCategory } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest, DankeryLogoLockup } from './CannabisIcons';

interface PdfPreviewPageProps {
  onBackToStore: () => void;
  onOpenOwnerPortal: () => void;
}

export const PdfPreviewPage: React.FC<PdfPreviewPageProps> = ({
  onBackToStore,
  onOpenOwnerPortal,
}) => {
  const { settings, products } = useStore();
  const [paperTheme, setPaperTheme] = useState<'obsidian' | 'ivory'>('obsidian');

  const categories = MENU_CATEGORIES.filter(
    (c): c is Exclude<ProductCategory, 'All'> => c !== 'All'
  );

  const handlePrintToPdf = () => {
    window.print();
  };

  const isDarkSheet = paperTheme === 'obsidian';

  return (
    <div className="min-h-screen bg-[#070A08] text-white print:bg-white print:text-black">
      {/* Top Action Toolbar (Hidden when printing/saving PDF) */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#070A08]/95 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E1410] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#22C55E] hover:text-[#4ADE80]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Site
            </button>
            <div className="flex items-center gap-2.5">
              <div
                style={{ '--leaf-vein': '#FFFFFF' } as React.CSSProperties}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white"
              >
                <DankeryLeafCrest className="h-6 w-7 text-[#1F6E37]" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                  THE DANKERY — Printable Club Menu
                </h1>
                <p className="hidden font-mono text-[11px] text-[#A3B3A7] sm:block">
                  Live A4 sheet synced with Owner Studio · Print or save PDF anytime
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Theme Toggle */}
            <div className="flex rounded-xl border border-white/15 bg-[#0E1410] p-1 text-xs">
              <button
                type="button"
                onClick={() => setPaperTheme('obsidian')}
                className={`rounded-lg px-3.5 py-1.5 font-bold uppercase tracking-wider transition ${
                  isDarkSheet
                    ? 'bg-[#22C55E] text-[#070A08]'
                    : 'text-[#A3B3A7] hover:text-white'
                }`}
              >
                Dark Club
              </button>
              <button
                type="button"
                onClick={() => setPaperTheme('ivory')}
                className={`rounded-lg px-3.5 py-1.5 font-bold uppercase tracking-wider transition ${
                  !isDarkSheet
                    ? 'bg-white text-[#070A08]'
                    : 'text-[#A3B3A7] hover:text-white'
                }`}
              >
                Crisp White
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E1410] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#22C55E] hover:text-[#4ADE80]"
            >
              <Settings className="h-3.5 w-3.5 text-[#22C55E]" />
              Edit Menu
            </button>

            <button
              type="button"
              onClick={handlePrintToPdf}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#070A08] transition hover:bg-[#22C55E]"
            >
              <Printer className="h-3.5 w-3.5 text-[#1F6E37]" />
              Print / Save PDF
            </button>
          </div>
        </div>
      </header>

      {/* Printable A4 Sheet Container */}
      <div className="mx-auto max-w-4xl px-4 py-10 print:max-w-none print:p-0">
        <div
          className={`overflow-hidden rounded-3xl border shadow-2xl print:rounded-none print:border-0 print:shadow-none ${
            isDarkSheet
              ? 'border-white/20 bg-[#070A08] text-white'
              : 'border-stone-300 bg-white text-[#070A08]'
          }`}
        >
          {/* Sheet Brand Header */}
          <div
            className={`border-b px-8 py-8 sm:px-12 ${
              isDarkSheet
                ? 'border-white/15 bg-[#0E1410]'
                : 'border-stone-200 bg-[#F8FAF8]'
            }`}
          >
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div
                className={`inline-flex rounded-2xl px-6 py-4 ${
                  isDarkSheet ? 'bg-white shadow-md' : 'border border-stone-200 bg-white'
                }`}
              >
                <DankeryLogoLockup theme="light" size="md" />
              </div>

              <div className="space-y-1.5 font-mono text-xs sm:text-right">
                <p className="inline-flex items-center gap-1.5 font-bold sm:justify-end">
                  <MapPin
                    className={`h-3.5 w-3.5 ${
                      isDarkSheet ? 'text-[#22C55E]' : 'text-[#1F6E37]'
                    }`}
                  />
                  {settings.address.full}
                </p>
                <p
                  className={`flex items-center gap-1.5 sm:justify-end ${
                    isDarkSheet ? 'text-[#4ADE80]' : 'text-[#1F6E37]'
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  Club Desk: {settings.phoneDisplay}
                </p>
              </div>
            </div>

            <p
              className={`mt-5 border-t pt-4 font-mono text-xs ${
                isDarkSheet
                  ? 'border-white/10 text-[#A3B3A7]'
                  : 'border-stone-200 text-stone-600'
              }`}
            >
              {settings.heroHeadlineLine1} {settings.heroHeadlineAccent} — Private
              cannabis club &amp; dispensary menu. Strictly 18+.
            </p>
          </div>

          {/* Categorized Menu Sections */}
          <div className="space-y-9 px-8 py-9 sm:px-12">
            {categories.map((category) => {
              const items = products.filter((p) => p.category === category);
              if (items.length === 0) return null;

              return (
                <section key={category} className="break-inside-avoid">
                  <div
                    className={`mb-4 flex items-center justify-between border-b pb-2 ${
                      isDarkSheet ? 'border-white/15' : 'border-[#1F6E37]/25'
                    }`}
                  >
                    <h3
                      className={`font-display text-2xl font-bold uppercase tracking-wide ${
                        isDarkSheet ? 'text-white' : 'text-[#070A08]'
                      }`}
                    >
                      {category}
                    </h3>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                        isDarkSheet ? 'text-[#4ADE80]' : 'text-[#1F6E37]'
                      }`}
                    >
                      {items.length} {items.length === 1 ? 'Selection' : 'Selections'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {items.map((item) => {
                      const outOfStock = item.inStock === false;
                      return (
                        <div
                          key={item.id}
                          className={`flex gap-3.5 rounded-2xl border p-3.5 ${
                            isDarkSheet
                              ? 'border-white/10 bg-[#0E1410]'
                              : 'border-stone-200 bg-[#F8FAF8]'
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 shrink-0 rounded-xl border border-[#1F6E37]/40 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-lg font-bold uppercase leading-snug">
                                {item.name}
                              </h4>
                              {item.priceDisplay && (
                                <span
                                  className={`shrink-0 rounded px-2 py-0.5 font-mono text-xs font-extrabold ${
                                    isDarkSheet
                                      ? 'bg-white text-[#070A08]'
                                      : 'bg-[#1F6E37] text-white'
                                  }`}
                                >
                                  {item.priceDisplay}
                                </span>
                              )}
                            </div>

                            <p
                              className={`mt-0.5 font-mono text-[10px] font-semibold uppercase ${
                                isDarkSheet ? 'text-[#4ADE80]' : 'text-[#1F6E37]'
                              }`}
                            >
                              {item.strainType} · {item.potencyTag} · {item.formatTag}
                              {outOfStock ? ' · OUT OF STOCK' : ''}
                            </p>

                            <p
                              className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                                isDarkSheet ? 'text-[#A3B3A7]' : 'text-stone-600'
                              }`}
                            >
                              {item.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Sheet Footer */}
          <div
            className={`border-t px-8 py-6 sm:px-12 ${
              isDarkSheet
                ? 'border-white/15 bg-[#0E1410] text-[#A3B3A7]'
                : 'border-stone-200 bg-[#F8FAF8] text-stone-600'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-4 font-mono">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <Clock className="h-3.5 w-3.5 text-[#1F6E37]" />
                  {settings.tradingHours.map((h) => `${h.days}: ${h.hours}`).join(' · ')}
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                STRICTLY 18+ · THE DANKERY DISPENSARY LENASIA
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
