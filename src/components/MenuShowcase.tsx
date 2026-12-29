import React, { useState, useMemo } from 'react';
import {
  MessageCircle,
  Plus,
  Microscope,
  FileText,
  Check,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  VIBE_MODES,
  ProductCategory,
  StrainType,
  buildWhatsAppLink,
} from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

const STRAIN_BADGE_STYLES: Record<StrainType, string> = {
  Indica: 'border-[#22C55E] bg-[#113D1F] text-white',
  Sativa: 'border-white bg-white text-[#070A08]',
  Hybrid: 'border-[#22C55E]/60 bg-[#070A08]/90 text-[#4ADE80]',
  'CBD Wellness': 'border-white/40 bg-[#1F6E37] text-white',
  'Botanical Gear': 'border-white/30 bg-[#070A08]/90 text-white',
};

interface MenuShowcaseProps {
  onOpenPdfPreview: () => void;
}

export const MenuShowcase: React.FC<MenuShowcaseProps> = ({ onOpenPdfPreview }) => {
  const {
    products,
    settings,
    activeVibe,
    setActiveVibe,
    stash,
    addToStash,
    setInspectedProduct,
  } = useStore();

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const catMatch =
        activeCategory === 'All' || item.category === activeCategory;
      const vibeMatch =
        activeVibe === 'all' ||
        !item.vibeTags ||
        item.vibeTags.includes(activeVibe);
      return catMatch && vibeMatch;
    });
  }, [activeCategory, activeVibe, products]);

  const activeVibeObj =
    VIBE_MODES.find((v) => v.id === activeVibe) ?? VIBE_MODES[0];

  const handleQuickStash = (productId: string) => {
    addToStash(productId);
    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((cur) => (cur === productId ? null : cur));
    }, 1100);
  };

  return (
    <section id="menu" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#1F6E37]/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
              <DankeryLeafCrest className="h-3.5 w-4 text-[#22C55E]" />
              <span>CURATED DISPENSARY MENU</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide text-white sm:text-5xl">
              Indoor Flower, <span className="text-[#22C55E]">Rosin &amp; Gear</span>
            </h2>
            <p className="mt-2 text-sm text-[#A3B3A7] sm:text-base">
              Select any cultivar to inspect its <strong className="text-white">Terpene Profile</strong>,
              add items to your <strong className="text-[#4ADE80]">Pickup Stash</strong>,
              or enquire via WhatsApp for collection at {settings.address.street}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeVibe !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveVibe('all')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#22C55E] bg-[#1F6E37]/20 px-4 py-2.5 font-mono text-xs font-bold text-[#4ADE80] hover:bg-[#22C55E] hover:text-[#070A08]"
              >
                <span>Filter: {activeVibeObj.label} ×</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#0E1410] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-[#070A08]"
            >
              <FileText className="h-4 w-4 text-[#22C55E]" />
              Printable Menu PDF
            </button>
          </div>
        </div>

        {/* Clean Category Bar */}
        <div
          className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto py-2"
          role="tablist"
          aria-label="Product Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? products.length
                : products.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-5 py-3 text-xs font-bold uppercase tracking-wider transition ${
                  isActive
                    ? 'border-white bg-white text-[#070A08] shadow-md'
                    : 'border-white/15 bg-[#0E1410] text-white/85 hover:border-[#22C55E] hover:text-white'
                }`}
              >
                <DankeryLeafCrest
                  className={`h-3.5 w-4 ${
                    isActive ? 'text-[#1F6E37]' : 'text-[#22C55E]'
                  }`}
                />
                <span>{category}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-[#070A08]/10 text-[#070A08]'
                      : 'bg-white/10 text-[#4ADE80]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="dank-card mt-10 rounded-3xl border border-white/15 p-12 text-center">
            <p className="font-display text-2xl font-bold uppercase text-white">
              No selections in &ldquo;{activeCategory}&rdquo; match that filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveVibe('all');
              }}
              className="mt-5 rounded-xl bg-white px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-[#070A08]"
            >
              Reset Menu Filters
            </button>
          </div>
        )}

        {/* Architectural Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const outOfStock = product.inStock === false;
            const inStashQty =
              stash.find((s) => s.productId === product.id)?.quantity ?? 0;
            const isJustAdded = justAddedId === product.id;
            const inquiryMsg = `Hi ${settings.name} Dispensary, I'd like to check availability for ${product.name} (${product.category}) at ${settings.address.street}.`;

            const relaxVal = product.effects?.relaxation ?? 76;
            const sparkVal = product.effects?.creativity ?? 72;

            return (
              <article
                key={product.id}
                className={`dank-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 p-3 transition duration-300 hover:-translate-y-1.5 hover:border-[#22C55E] ${
                  outOfStock ? 'opacity-75' : ''
                }`}
              >
                {/* Image Frame */}
                <div
                  onClick={() => setInspectedProduct(product)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-[#070A08]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A08]/90 via-transparent to-black/25" />

                  {/* Strain Pill */}
                  <span
                    className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      STRAIN_BADGE_STYLES[product.strainType]
                    }`}
                  >
                    {product.strainType}
                  </span>

                  {/* Price Tag */}
                  {product.priceDisplay && (
                    <span className="absolute right-2.5 top-2.5 rounded-md bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-[#070A08] shadow">
                      {product.priceDisplay}
                    </span>
                  )}

                  {/* Hover COA Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#070A08]/65 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#070A08]">
                      <Microscope className="h-4 w-4 text-[#1F6E37]" />
                      Inspect Terpenes
                    </span>
                  </div>

                  {/* Potency Strip */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="rounded border border-white/15 bg-[#070A08]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#4ADE80]">
                      {product.potencyTag}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4ADE80]">
                    {product.category} · {product.formatTag}
                  </span>

                  <button
                    type="button"
                    onClick={() => setInspectedProduct(product)}
                    className="mt-1 text-left font-display text-xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#4ADE80]"
                  >
                    {product.name}
                  </button>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A3B3A7]">
                    {product.description}
                  </p>

                  {/* Calm vs Clarity Bars */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-xl border border-white/10 bg-[#070A08] p-2.5">
                    <div>
                      <div className="flex justify-between font-mono text-[9px] font-bold uppercase">
                        <span className="text-[#4ADE80]">Body Calm</span>
                        <span>{relaxVal}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#22C55E]"
                          style={{ width: `${relaxVal}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-mono text-[9px] font-bold uppercase">
                        <span className="text-white">Clarity</span>
                        <span>{sparkVal}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-white"
                          style={{ width: `${sparkVal}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tasting Notes */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded border border-white/10 bg-[#070A08] px-2 py-0.5 text-[10px] font-medium text-white/85"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="mt-4 flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => handleQuickStash(product.id)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
                        isJustAdded
                          ? 'bg-[#22C55E] text-[#070A08]'
                          : outOfStock
                            ? 'cursor-not-allowed bg-white/10 text-[#A3B3A7]'
                            : 'bg-white text-[#070A08] hover:bg-[#22C55E]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          {inStashQty > 0 ? `In Stash (${inStashQty})` : 'Add to Stash'}
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Enquire on WhatsApp"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/60 bg-[#113D1F]/50 text-[#4ADE80] transition hover:bg-[#22C55E] hover:text-[#070A08]"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
