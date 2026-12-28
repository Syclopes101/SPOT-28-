import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  Download,
  Settings,
  MapPin,
  Phone,
  Clock,
  Sparkles,
} from 'lucide-react';
import { MENU_CATEGORIES, ProductCategory } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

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
    <div className="min-h-screen bg-[#050705] text-[#F7FAF7] print:bg-white print:text-black">
      {/* Top Action Toolbar (Hidden when printing/saving PDF) */}
      <header className="sticky top-0 z-40 border-b border-[#22C55E]/30 bg-[#0A0F0B]/95 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-extrabold text-[#F7FAF7] transition hover:border-[#22C55E] hover:text-[#A3E635]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Site
            </button>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/spot28-mascot-badge.png"
                alt="Spot 28"
                className="h-9 w-9 rounded-full border border-[#FF6B1A] bg-[#050705] object-contain"
              />
              <div>
                <h1 className="font-display text-lg font-extrabold tracking-tight text-[#F7FAF7] sm:text-xl">
                  SPOT 28 — 2027 Lookbook &amp; Menu PDF
                </h1>
                <p className="hidden font-mono text-[11px] text-[#9FB3A4] sm:block">
                  Live A4 sheet synced with Owner Studio · Print or download anytime
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Theme Toggle for Print Economy vs 2027 Dark */}
            <div className="flex rounded-full border border-white/15 bg-[#050705] p-1 text-xs">
              <button
                type="button"
                onClick={() => setPaperTheme('obsidian')}
                className={`rounded-full px-3.5 py-1.5 font-extrabold transition ${
                  isDarkSheet
                    ? 'bg-[#22C55E] text-[#050705]'
                    : 'text-[#9FB3A4] hover:text-[#F7FAF7]'
                }`}
              >
                2027 Dark Club
              </button>
              <button
                type="button"
                onClick={() => setPaperTheme('ivory')}
                className={`rounded-full px-3.5 py-1.5 font-extrabold transition ${
                  !isDarkSheet
                    ? 'bg-[#FF6B1A] text-[#050705]'
                    : 'text-[#9FB3A4] hover:text-[#F7FAF7]'
                }`}
              >
                Ink-Saver Light
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050705] px-4 py-2 text-xs font-extrabold text-[#F7FAF7] transition hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
            >
              <Settings className="h-3.5 w-3.5 text-[#FF6B1A]" />
              Edit Items
            </button>

            <a
              href="/SPOT-28-Website-Ready-To-Deploy.zip"
              download="SPOT-28-Website-Ready-To-Deploy.zip"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/40 bg-[#050705] px-4 py-2 text-xs font-extrabold text-[#A3E635] transition hover:bg-[#22C55E] hover:text-[#050705]"
            >
              <Download className="h-3.5 w-3.5" />
              Site (.zip)
            </a>

            <button
              type="button"
              onClick={handlePrintToPdf}
              className="ember-glow terp-bubble inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050705] transition hover:scale-105"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>
      </header>

      {/* Printable A4 Sheet Container */}
      <div className="mx-auto max-w-4xl px-4 py-10 print:max-w-none print:p-0">
        <div
          className={`overflow-hidden rounded-[2.25rem] border-2 shadow-2xl print:rounded-none print:border-0 print:shadow-none ${
            isDarkSheet
              ? 'border-[#22C55E]/45 bg-[#080C09] text-[#F7FAF7]'
              : 'border-stone-300 bg-[#FAF9F5] text-[#080C09]'
          }`}
        >
          {/* Sheet Brand Header Featuring Official Mascot Logo */}
          <div
            className={`border-b px-8 py-8 sm:px-12 ${
              isDarkSheet
                ? 'border-[#22C55E]/25 bg-gradient-to-r from-[#050705] via-[#101C13] to-[#160D07]'
                : 'border-stone-300 bg-[#F1F5EE]'
            }`}
          >
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <img
                  src="/images/spot28-logo.png"
                  alt="Spot 28 Official Logo"
                  className="h-24 w-auto shrink-0 object-contain drop-shadow-lg"
                />
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] ${
                      isDarkSheet ? 'text-[#FF6B1A]' : 'text-[#EA580C]'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    2027 Exotic Cannabis Club &amp; Terp Bar
                  </span>
                  <h2
                    className={`mt-0.5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
                      isDarkSheet ? 'text-logo-gradient' : 'text-[#050705]'
                    }`}
                  >
                    {settings.name}
                  </h2>
                </div>
              </div>

              <div className="space-y-1 font-mono text-xs sm:text-right">
                <p className="inline-flex items-center gap-1.5 font-extrabold sm:justify-end">
                  <MapPin
                    className={`h-3.5 w-3.5 ${
                      isDarkSheet ? 'text-[#22C55E]' : 'text-[#15803D]'
                    }`}
                  />
                  {settings.address.full}
                </p>
                <p
                  className={`flex items-center gap-1.5 sm:justify-end ${
                    isDarkSheet ? 'text-[#FF8C42]' : 'text-stone-700'
                  }`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  WhatsApp Pickup: {settings.phoneDisplay}
                </p>
              </div>
            </div>

            <p
              className={`mt-5 border-t pt-4 font-mono text-xs ${
                isDarkSheet
                  ? 'border-white/10 text-[#A3E635]'
                  : 'border-stone-300 text-stone-700'
              }`}
            >
              {settings.heroHeadlineLine1} {settings.heroHeadlineAccent} — In-store
              consultation &amp; WhatsApp pickup menu. Strictly 18+.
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
                      isDarkSheet ? 'border-[#22C55E]/35' : 'border-[#15803D]/30'
                    }`}
                  >
                    <h3
                      className={`font-display text-2xl font-extrabold tracking-tight ${
                        isDarkSheet ? 'text-[#A3E635]' : 'text-[#14532D]'
                      }`}
                    >
                      {category}
                    </h3>
                    <span
                      className={`font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                        isDarkSheet ? 'text-[#FF6B1A]' : 'text-[#EA580C]'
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
                              ? 'border-white/10 bg-[#0E1510]'
                              : 'border-stone-200 bg-white'
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 shrink-0 rounded-xl border border-[#22C55E]/40 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-lg font-extrabold leading-snug">
                                {item.name}
                              </h4>
                              {item.priceDisplay && (
                                <span
                                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-black ${
                                    isDarkSheet
                                      ? 'bg-[#FF6B1A] text-[#050705]'
                                      : 'bg-[#FF6B1A] text-white'
                                  }`}
                                >
                                  {item.priceDisplay}
                                </span>
                              )}
                            </div>

                            <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider">
                              <span
                                className={`rounded-full px-2 py-0.5 ${
                                  isDarkSheet
                                    ? 'bg-[#22C55E] text-[#050705]'
                                    : 'bg-[#15803D] text-white'
                                }`}
                              >
                                {item.strainType}
                              </span>
                              <span
                                className={
                                  isDarkSheet ? 'text-[#A3E635]' : 'text-stone-700'
                                }
                              >
                                {item.potencyTag}
                              </span>
                              <span
                                className={
                                  isDarkSheet ? 'text-[#9FB3A4]' : 'text-stone-500'
                                }
                              >
                                · {item.formatTag}
                              </span>
                              {outOfStock && (
                                <span className="text-[#FF6B1A]">· Restocking</span>
                              )}
                            </div>

                            <p
                              className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                                isDarkSheet ? 'text-[#9FB3A4]' : 'text-stone-600'
                              }`}
                            >
                              {item.description}
                            </p>

                            <p
                              className={`mt-1.5 font-mono text-[10px] font-bold ${
                                isDarkSheet ? 'text-[#FF8C42]' : 'text-stone-700'
                              }`}
                            >
                              Terp Notes: {item.tastingNotes.join(' · ')}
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

          {/* Sheet Footer: Hours & 18+ Compliance */}
          <div
            className={`border-t px-8 py-6 sm:px-12 ${
              isDarkSheet
                ? 'border-white/10 bg-[#050705]'
                : 'border-stone-300 bg-[#F1F5EE]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold">
                <Clock
                  className={`h-3.5 w-3.5 ${
                    isDarkSheet ? 'text-[#FF6B1A]' : 'text-[#EA580C]'
                  }`}
                />
                Trading Hours:
              </span>
              {settings.tradingHours.map((slot) => (
                <span
                  key={slot.days}
                  className={isDarkSheet ? 'text-[#9FB3A4]' : 'text-stone-700'}
                >
                  <strong
                    className={isDarkSheet ? 'text-[#A3E635]' : 'text-[#080C09]'}
                  >
                    {slot.days}:
                  </strong>{' '}
                  {slot.hours}
                </span>
              ))}
            </div>

            <p
              className={`mt-4 font-mono text-[10px] leading-relaxed ${
                isDarkSheet ? 'text-[#9FB3A4]/80' : 'text-stone-500'
              }`}
            >
              18+ Responsible Adult Use Only · Valid ID required upon entry at{' '}
              {settings.address.full}. Batch availability &amp; cannabinoid percentages
              rotate with fresh small-batch harvests—message Spot 28 on WhatsApp to
              confirm live stock.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
