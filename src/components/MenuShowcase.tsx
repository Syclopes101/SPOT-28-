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
import { CannabisLeafIcon } from './CannabisIcons';

const STRAIN_BUBBLE_COLORS: Record<StrainType, string> = {
  Indica: 'border-[#4ADE80] bg-[#22C55E] text-[#070907]',
  Sativa: 'border-[#FF8C42] bg-[#FF6B1A] text-[#070907]',
  Hybrid: 'border-[#4ADE80] bg-[#0E1410]/90 text-[#4ADE80]',
  'CBD Wellness': 'border-[#22C55E] bg-[#14532D] text-[#F7F9F7]',
  'Botanical Gear': 'border-[#FF6B1A] bg-[#070907]/90 text-[#FF6B1A]',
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/45 bg-[#22C55E]/15 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#A3E635]">
              <CannabisLeafIcon className="h-4 w-4 text-[#FF6B1A]" />
              <span>2027 EXOTIC STASH &amp; EDIBLE MENU</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F7FAF7] sm:text-5xl">
              Sticky Nugs, <span className="text-logo-gradient">Rosin &amp; Gear</span>
            </h2>
            <p className="mt-2 text-sm text-[#9EB3A4] sm:text-base">
              Tap any jar to pop open its <strong className="text-[#FF6B1A]">Terp Lab Bubble</strong>,
              drop favourites into your <strong className="text-[#4ADE80]">Stash Jar</strong>,
              or hit WhatsApp for fast 255 Rose Avenue pickup!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeVibe !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveVibe('all')}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#FF6B1A] bg-[#FF6B1A]/15 px-4 py-2.5 font-mono text-xs font-extrabold text-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#070907]"
              >
                <span>Filter: {activeVibeObj.label} ×</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#22C55E] bg-[#0E1410] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#4ADE80] transition hover:scale-105 hover:bg-[#22C55E] hover:text-[#070907]"
            >
              <FileText className="h-4 w-4" />
              PDF Menu
            </button>
          </div>
        </div>

        {/* Bouncy Category Bubble Bar */}
        <div
          className="no-scrollbar mt-8 flex items-center gap-2.5 overflow-x-auto py-2"
          role="tablist"
          aria-label="Product Categories"
        >
          {MENU_CATEGORIES.map((category, idx) => {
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
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border-2 px-5 py-3 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 hover:scale-105 active:scale-95 ${
                  isActive
                    ? idx % 2 === 0
                      ? 'terp-bubble border-[#FF8C42] bg-[#FF6B1A] text-[#070907]'
                      : 'terp-bubble border-[#4ADE80] bg-[#22C55E] text-[#070907]'
                    : 'border-white/15 bg-[#0E1410] text-[#F7F9F7] hover:border-[#22C55E]'
                }`}
              >
                <CannabisLeafIcon
                  className={`h-3.5 w-3.5 ${
                    isActive ? 'text-[#070907]' : 'text-[#22C55E]'
                  }`}
                />
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-black/20 text-[#070907]'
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
          <div className="bubble-card mt-10 rounded-[2.5rem] border-2 border-[#22C55E]/30 bg-[#0E1410] p-12 text-center">
            <p className="font-display text-2xl font-extrabold text-[#F7F9F7]">
              No jars in &ldquo;{activeCategory}&rdquo; match that bubble filter!
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveVibe('all');
              }}
              className="terp-bubble mt-5 rounded-full bg-[#FF6B1A] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-[#070907]"
            >
              Pop Back To Full Menu
            </button>
          </div>
        )}

        {/* Bouncy Bubble Product Pod Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const outOfStock = product.inStock === false;
            const inStashQty =
              stash.find((s) => s.productId === product.id)?.quantity ?? 0;
            const isJustAdded = justAddedId === product.id;
            const inquiryMsg = `Hi ${settings.name}, I'd like to check availability for ${product.name} (${product.category}) at ${settings.address.street}!`;

            const relaxVal = product.effects?.relaxation ?? 76;
            const sparkVal = product.effects?.creativity ?? 72;

            return (
              <article
                key={product.id}
                className={`bubble-card group relative flex flex-col overflow-hidden rounded-[2.4rem] border-2 border-white/10 bg-[#0E1410] p-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#22C55E] ${
                  outOfStock ? 'opacity-75' : ''
                }`}
              >
                {/* Rounded Bubble Image Frame */}
                <div
                  onClick={() => setInspectedProduct(product)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[1.9rem] bg-[#070907]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070907]/90 via-transparent to-black/25" />

                  {/* Strain Bubble Pill */}
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider shadow-lg ${
                      STRAIN_BUBBLE_COLORS[product.strainType]
                    }`}
                  >
                    <CannabisLeafIcon className="h-3 w-3" />
                    {product.strainType}
                  </span>

                  {/* Price Bubble */}
                  {product.priceDisplay && (
                    <span className="terp-bubble absolute right-3 top-3 rounded-full bg-[#FF6B1A] px-3 py-1 font-mono text-xs font-extrabold text-[#070907]">
                      {product.priceDisplay}
                    </span>
                  )}

                  {/* Hover Terp Bubble Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#070907]/60 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                    <span className="terp-bubble inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-4 py-2 text-xs font-extrabold uppercase text-[#070907]">
                      <Microscope className="h-4 w-4" />
                      Pop Terp Lab
                    </span>
                  </div>

                  {/* Potency Strip */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-full border border-[#22C55E]/40 bg-[#070907]/90 px-3 py-1 font-mono text-[10px] font-extrabold text-[#4ADE80]">
                      {product.potencyTag}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#FF6B1A]">
                      {product.category} · {product.formatTag}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setInspectedProduct(product)}
                    className="mt-1 text-left font-display text-xl font-extrabold text-[#F7F9F7] transition-colors group-hover:text-[#4ADE80]"
                  >
                    {product.name}
                  </button>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9EB3A4]">
                    {product.description}
                  </p>

                  {/* Kush Chill vs Tangie Spark Bubble Meters */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#070907] p-2.5">
                    <div>
                      <div className="flex justify-between font-mono text-[9px] font-bold uppercase">
                        <span className="text-[#4ADE80]">Chill</span>
                        <span>{relaxVal}%</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#22C55E]"
                          style={{ width: `${relaxVal}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-mono text-[9px] font-bold uppercase">
                        <span className="text-[#FF6B1A]">Spark</span>
                        <span>{sparkVal}%</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#FF6B1A]"
                          style={{ width: `${sparkVal}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Flavor Bubbles */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#22C55E]/30 bg-[#131C16] px-2.5 py-0.5 text-[10px] font-bold text-[#F7F9F7]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Bouncy Action Buttons */}
                  <div className="mt-4 flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => handleQuickStash(product.id)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition duration-200 hover:scale-105 active:scale-95 ${
                        isJustAdded
                          ? 'terp-bubble bg-[#22C55E] text-[#070907]'
                          : outOfStock
                            ? 'cursor-not-allowed bg-white/10 text-[#9EB3A4]'
                            : 'terp-bubble bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] text-[#070907]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          In Jar!
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          {inStashQty > 0 ? `Stashed (${inStashQty})` : 'Stash It'}
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Check Availability on WhatsApp"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#22C55E] bg-[#070907] text-[#22C55E] transition hover:scale-110 hover:bg-[#22C55E] hover:text-[#070907]"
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
