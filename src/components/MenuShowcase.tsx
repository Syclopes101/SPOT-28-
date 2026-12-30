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
  Indica: 'border-[#0B0B0B] bg-[#24552A] text-white',
  Sativa: 'border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B]',
  Hybrid: 'border-[#7CC486] bg-[#0B0B0B]/90 text-[#7CC486]',
  'CBD Wellness': 'border-[#0B0B0B] bg-[#EDF4EE] text-[#24552A]',
  'Botanical Gear': 'border-white/35 bg-[#0B0B0B]/90 text-white',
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
    <section
      id="menu"
      className="bg-dank-grid scroll-mt-24 border-b-2 border-[#0B0B0B] bg-[#0B0B0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#7CC486]/45 bg-[#24552A] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
              <DankeryLeafCrest className="h-4 w-4 text-[#EDF4EE]" />
              <span>THE DANKERY LIVE MENU</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-[#FDFDFD] sm:text-5xl">
              Fresh Drops, <span className="text-[#7CC486]">Rosin &amp; Glass</span>
            </h2>
            <p className="mt-2 text-sm text-[#EDF4EE]/75 sm:text-base">
              Tap any jar to open its <strong className="text-white">Terpene COA Lab Sheet</strong>,
              stack your <strong className="text-[#7CC486]">Pickup Stash</strong>, or check
              live shelf stock at {settings.address.street}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeVibe !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveVibe('all')}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#7CC486] bg-[#24552A] px-4 py-2.5 font-mono text-xs font-extrabold text-white transition hover:bg-[#FDFDFD] hover:text-[#0B0B0B]"
              >
                <span>Vibe: {activeVibeObj.label} ×</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="dank-btn-pop inline-flex items-center gap-2 rounded-xl bg-[#FDFDFD] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B] hover:bg-[#EDF4EE]"
            >
              <FileText className="h-4 w-4 text-[#24552A]" />
              Printable Menu PDF
            </button>
          </div>
        </div>

        {/* Tactile Category Filter Pills */}
        <div
          className="no-scrollbar mt-8 flex items-center gap-2.5 overflow-x-auto py-2"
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
                className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border-2 px-5 py-3 text-xs font-extrabold uppercase tracking-wider transition duration-200 ${
                  isActive
                    ? '-translate-y-0.5 border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B] shadow-[4px_4px_0px_#357A3E]'
                    : 'border-white/20 bg-[#121813] text-[#FDFDFD]/85 hover:border-[#7CC486] hover:text-white'
                }`}
              >
                <DankeryLeafCrest
                  className={`h-4 w-4 ${
                    isActive ? 'text-[#24552A]' : 'text-[#7CC486]'
                  }`}
                />
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-[#24552A] text-white'
                      : 'bg-white/10 text-[#7CC486]'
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
          <div className="dank-sticker-dark mt-10 rounded-3xl p-12 text-center">
            <p className="font-display text-2xl font-bold uppercase text-white">
              No selections in &ldquo;{activeCategory}&rdquo; match that vibe filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveVibe('all');
              }}
              className="dank-btn-pop mt-5 rounded-xl bg-[#FDFDFD] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B]"
            >
              Show All Menu Items
            </button>
          </div>
        )}

        {/* Kinetic Sticker-Shadow Product Cards */}
        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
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
                className={`dank-sticker-dark group relative flex flex-col overflow-hidden rounded-3xl p-3.5 ${
                  outOfStock ? 'opacity-70' : ''
                }`}
              >
                {/* Image Frame */}
                <div
                  onClick={() => setInspectedProduct(product)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-white/15 bg-[#0B0B0B]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-transparent to-black/20" />

                  {/* Strain Pill */}
                  <span
                    className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                      STRAIN_BADGE_STYLES[product.strainType]
                    }`}
                  >
                    {product.strainType}
                  </span>

                  {/* Price Sticker */}
                  {product.priceDisplay && (
                    <span className="absolute right-2.5 top-2.5 rounded-xl border-2 border-[#0B0B0B] bg-[#FDFDFD] px-2.5 py-1 font-mono text-xs font-extrabold text-[#0B0B0B] shadow-[3px_3px_0px_#24552A]">
                      {product.priceDisplay}
                    </span>
                  )}

                  {/* Hover Terp Lab Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0B0B0B]/65 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#FDFDFD] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B] shadow-[4px_4px_0px_#24552A]">
                      <Microscope className="h-4 w-4 text-[#24552A]" />
                      Inspect Terps
                    </span>
                  </div>

                  {/* Potency Strip */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="rounded-lg border border-[#7CC486]/40 bg-[#0B0B0B]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#7CC486]">
                      {product.potencyTag}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#7CC486]">
                    {product.category} · {product.formatTag}
                  </span>

                  <button
                    type="button"
                    onClick={() => setInspectedProduct(product)}
                    className="mt-1 text-left font-display text-xl font-bold uppercase tracking-wide text-[#FDFDFD] transition-colors group-hover:text-[#7CC486]"
                  >
                    {product.name}
                  </button>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#EDF4EE]/75">
                    {product.description}
                  </p>

                  {/* Interactive Vibe Bars */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-[#0B0B0B] p-2.5">
                    <div>
                      <div className="flex justify-between font-mono text-[9px] font-bold uppercase">
                        <span className="text-[#7CC486]">Chill</span>
                        <span>{relaxVal}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#469D53]"
                          style={{ width: `${relaxVal}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-mono text-[9px] font-bold uppercase">
                        <span className="text-[#FDFDFD]">Spark</span>
                        <span>{sparkVal}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#FDFDFD]"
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
                        className="rounded-lg border border-white/15 bg-[#0B0B0B] px-2.5 py-0.5 text-[10px] font-bold text-[#EDF4EE]"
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
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
                        isJustAdded
                          ? 'border-[#7CC486] bg-[#24552A] text-white'
                          : outOfStock
                            ? 'cursor-not-allowed border-white/10 bg-white/10 text-white/40'
                            : 'border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B] hover:bg-[#7CC486]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          Bagged!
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
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#7CC486]/50 bg-[#24552A] text-white transition hover:bg-[#FDFDFD] hover:text-[#0B0B0B]"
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
