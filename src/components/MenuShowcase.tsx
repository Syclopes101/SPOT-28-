import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Check, Microscope, MessageCircle, FileText } from 'lucide-react';
import {
  MENU_CATEGORIES,
  VIBE_MODES,
  ProductCategory,
  buildWhatsAppLink,
} from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

interface MenuShowcaseProps {
  onOpenPdfPreview: () => void;
  externalCategory?: ProductCategory | null;
}

export const MenuShowcase: React.FC<MenuShowcaseProps> = ({
  onOpenPdfPreview,
  externalCategory,
}) => {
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
  const [selectedTierById, setSelectedTierById] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (externalCategory) {
      setActiveCategory(externalCategory);
    }
  }, [externalCategory]);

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
    }, 1000);
  };

  return (
    <section
      id="menu"
      className="scroll-mt-20 border-b-2 border-[#060A07] bg-white py-16 text-[#060A07] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#060A07] bg-[#22C55E] px-4 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#060A07]">
              <DankeryLeafCrest className="h-4 w-4 text-[#060A07]" />
              <span>LIVE LENASIA SHELF · TAP WEIGHTS ON ANY BUD JAR</span>
            </div>
            <h2 className="mt-3 font-brand text-4xl font-bold uppercase tracking-wide text-[#060A07] sm:text-5xl">
              Exotic Bud, Pre-Rolls, <span className="text-[#15803D]">710 Dabs &amp; Edibles</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeVibe !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveVibe('all')}
                className="rounded-xl border-2 border-[#060A07] bg-[#22C55E] px-4 py-2.5 font-mono text-xs font-extrabold uppercase text-[#060A07]"
              >
                Vibe: {activeVibeObj.label} [Clear ×]
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="club-btn-black inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-extrabold uppercase"
            >
              <FileText className="h-4 w-4 text-[#4ADE80]" />
              Print Counter Menu
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar mt-7 flex items-center gap-2.5 overflow-x-auto py-2"
          role="tablist"
          aria-label="Menu Categories"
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
                className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border-2 px-5 py-3 font-brand text-sm font-bold uppercase tracking-wider transition ${
                  isActive
                    ? '-translate-y-0.5 border-[#060A07] bg-[#060A07] text-white shadow-[4px_4px_0px_#22C55E]'
                    : 'border-[#060A07] bg-[#F2F9F4] text-[#060A07] hover:bg-[#22C55E]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                    isActive
                      ? 'bg-[#22C55E] text-[#060A07]'
                      : 'bg-white text-[#15803D]'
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
          <div className="mt-10 rounded-3xl border-2 border-[#060A07] bg-[#F2F9F4] p-12 text-center">
            <p className="font-brand text-2xl font-bold uppercase">
              Nothing in &ldquo;{activeCategory}&rdquo; matches that vibe filter right now.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveVibe('all');
              }}
              className="club-btn-black mt-4 rounded-xl px-6 py-3 font-mono text-xs font-extrabold uppercase"
            >
              Show Full Shelf
            </button>
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const outOfStock = product.inStock === false;
            const inStashQty =
              stash.find((s) => s.productId === product.id)?.quantity ?? 0;
            const isJustAdded = justAddedId === product.id;

            const tiers = product.weightTiers;
            const activeTierIndex = selectedTierById[product.id] ?? 0;
            const currentTier = tiers && tiers[activeTierIndex] ? tiers[activeTierIndex] : null;
            const livePriceDisplay = currentTier
              ? `${currentTier.display} (${currentTier.label})`
              : product.priceDisplay ?? 'Ask in Store';

            const inquiryMsg = `Aweh ${settings.name}! Is ${product.name} (${
              currentTier ? currentTier.label : product.formatTag
            } — ${livePriceDisplay}) in stock at ${settings.address.street}?`;

            return (
              <article
                key={product.id}
                className={`club-sticker-white flex flex-col justify-between rounded-3xl p-4 ${
                  outOfStock ? 'opacity-65' : ''
                }`}
              >
                <div>
                  {/* Image */}
                  <div
                    onClick={() => setInspectedProduct(product)}
                    className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-[#060A07] bg-[#060A07]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover saturate-110 transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060A07]/85 via-transparent to-black/20" />

                    {/* Top Chips */}
                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                      <span
                        style={{ backgroundColor: product.accentColor ?? '#22C55E' }}
                        className="rounded-lg border-2 border-[#060A07] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-white shadow"
                      >
                        {product.featuredBadge ?? product.strainType}
                      </span>
                      <span className="rounded-lg border-2 border-[#060A07] bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-[#060A07] shadow">
                        {currentTier ? currentTier.display : product.priceDisplay}
                      </span>
                    </div>

                    {/* Bottom Potency & Grow Tier */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="rounded-lg bg-[#060A07]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#4ADE80]">
                        {product.potencyTag}
                      </span>
                      <span className="rounded-lg bg-white/95 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#060A07]">
                        {product.strainType}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between font-mono text-[11px] font-extrabold uppercase text-[#15803D]">
                      <span>{product.category}</span>
                      <span>{product.growTier ?? product.formatTag}</span>
                    </div>

                    <h3
                      onClick={() => setInspectedProduct(product)}
                      className="mt-1 cursor-pointer font-brand text-2xl font-bold uppercase tracking-wide text-[#060A07] hover:text-[#15803D]"
                    >
                      {product.name}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-[#060A07]/80">
                      {product.description}
                    </p>

                    {/* Interactive SA Weight Switcher (1g / 3.5g / 5g Bankie) */}
                    {tiers && tiers.length > 0 && (
                      <div className="mt-3.5 rounded-2xl border-2 border-[#060A07] bg-[#F2F9F4] p-2">
                        <span className="block px-1 font-mono text-[9px] font-extrabold uppercase text-[#15803D]">
                          SELECT WEIGHT TIER:
                        </span>
                        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                          {tiers.map((tier, tIdx) => {
                            const selected = activeTierIndex === tIdx;
                            return (
                              <button
                                key={tier.label}
                                type="button"
                                onClick={() =>
                                  setSelectedTierById((prev) => ({
                                    ...prev,
                                    [product.id]: tIdx,
                                  }))
                                }
                                className={`rounded-xl border px-2 py-1.5 font-mono text-[11px] font-extrabold transition ${
                                  selected
                                    ? 'border-[#060A07] bg-[#060A07] text-[#4ADE80]'
                                    : 'border-[#060A07]/20 bg-white text-[#060A07] hover:border-[#060A07]'
                                }`}
                              >
                                <span className="block text-[10px]">{tier.label}</span>
                                <span className="block">{tier.display}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Tasting Tags */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {product.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="rounded-lg border border-[#060A07]/20 bg-[#F2F9F4] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#060A07]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-4 flex items-center gap-2 border-t-2 border-[#060A07]/10 pt-3.5">
                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => handleQuickStash(product.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-[#060A07] py-3 font-brand text-sm font-bold uppercase tracking-wider transition ${
                      isJustAdded
                        ? 'bg-[#22C55E] text-[#060A07]'
                        : 'bg-[#060A07] text-white hover:bg-[#15803D]'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        In Stash!
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 text-[#4ADE80]" />
                        {inStashQty > 0 ? `Stash (${inStashQty})` : 'Add To Stash'}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setInspectedProduct(product)}
                    title="Inspect Terps & Effects"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#060A07] bg-white text-[#060A07] hover:bg-[#22C55E]"
                  >
                    <Microscope className="h-4 w-4 text-[#15803D]" />
                  </button>

                  <a
                    href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Ask on WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#060A07] bg-[#22C55E] text-[#060A07] hover:bg-[#4ADE80]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
