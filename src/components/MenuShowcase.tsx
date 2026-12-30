import React, { useState, useMemo } from 'react';
import {
  MENU_CATEGORIES,
  ProductCategory,
} from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

interface MenuShowcaseProps {
  onOpenPdfPreview: () => void;
}

export const MenuShowcase: React.FC<MenuShowcaseProps> = ({ onOpenPdfPreview }) => {
  const {
    products,
    stash,
    addToStash,
    setInspectedProduct,
  } = useStore();

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      return activeCategory === 'All' || item.category === activeCategory;
    });
  }, [activeCategory, products]);

  const handleQuickStash = (productId: string) => {
    addToStash(productId);
    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((cur) => (cur === productId ? null : cur));
    }, 1200);
  };

  return (
    <section
      id="menu"
      className="grid-lines relative scroll-mt-24 border-b border-[#22C55E]/25 bg-[#060907] py-24 md:py-32"
    >
      <div className="shell">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">CURATED ARCHIVE</p>
            <h2 className="display mt-4 text-4xl text-white sm:text-5xl">
              Current dispensary selections.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              Each cultivar and extract is catalogued by batch, cannabinoid profile,
              and dominant terpene composition. Select any formulation to review its
              laboratory analysis or hold for in-store collection.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start lg:self-auto">
            <span className="rounded-full border border-[#22C55E]/40 bg-[#125B2B]/35 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4ADE80]">
              {filteredProducts.length} FORMULATIONS
            </span>
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="btn-lux"
            >
              A4 Print Sheet
            </button>
          </div>
        </div>

        {/* Vibrant Pill Category Filter Row */}
        <div
          className="no-scrollbar mt-9 flex items-center gap-2.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Product Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={
                  isActive
                    ? 'btn-lux-solid shrink-0 px-5 py-2.5 text-[10px]'
                    : 'btn-ghost shrink-0 px-5 py-2.5 text-[10px]'
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* High-Contrast Architectural Product Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => {
            const outOfStock = product.inStock === false;
            const inStashQty =
              stash.find((s) => s.productId === product.id)?.quantity ?? 0;
            const isJustAdded = justAddedId === product.id;
            const batchLabel =
              product.batchCode ?? `BATCH DK-${String(index + 101)}`;

            return (
              <article
                key={product.id}
                className={`group flex flex-col justify-between rounded-[2px] border border-white/15 bg-[#0C140F] transition-all duration-300 ease-editorial hover:-translate-y-1 hover:border-[#22C55E] hover:shadow-[0_24px_60px_rgba(34,197,94,0.12)] ${
                  outOfStock ? 'opacity-60' : ''
                }`}
              >
                <div>
                  {/* Image Top with Crisp Lineage & Price Badges */}
                  <div
                    onClick={() => setInspectedProduct(product)}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-white/15 bg-black"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover saturate-110 transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060907]/75 via-transparent to-black/20" />

                    <div className="absolute left-4 top-4 right-4 flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                      <span className="rounded-[2px] bg-[#15803D] px-2.5 py-1 text-white shadow">
                        {product.strainType}
                      </span>
                      <span
                        className={`rounded-[2px] px-2.5 py-1 shadow ${
                          outOfStock
                            ? 'bg-neutral-800 text-white/60'
                            : 'bg-white text-[#060907]'
                        }`}
                      >
                        {outOfStock
                          ? 'ALLOCATED'
                          : product.priceDisplay ?? 'IN STOCK'}
                      </span>
                    </div>
                  </div>

                  {/* Card Copy */}
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4ADE80]">
                      <span>{batchLabel}</span>
                      <span className="text-white/75">{product.formatTag}</span>
                    </div>

                    <h3
                      onClick={() => setInspectedProduct(product)}
                      className="mt-3 cursor-pointer font-serif text-2xl font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#4ADE80]"
                    >
                      {product.name}
                    </h3>

                    <p className="mt-2.5 line-clamp-2 text-[14px] leading-relaxed text-white/75">
                      {product.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-y border-white/15 py-3 font-mono text-[11px]">
                      <span className="font-semibold text-[#4ADE80]">
                        {product.potencyTag}
                      </span>
                      <span className="truncate pl-3 text-white/70">
                        {product.tastingNotes.slice(0, 2).join(' · ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tariff + Two Pill Buttons */}
                <div className="p-6 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
                      IN-STORE TARIFF
                    </span>
                    <span className="font-mono text-lg font-bold text-white">
                      {product.priceDisplay ?? 'Upon Request'}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => handleQuickStash(product.id)}
                      className={
                        isJustAdded
                          ? 'btn-lux flex-1 px-4 py-2.5 text-[10px]'
                          : 'btn-lux-solid flex-1 px-4 py-2.5 text-[10px] disabled:opacity-40'
                      }
                    >
                      {isJustAdded
                        ? 'Added'
                        : inStashQty > 0
                          ? `Reserved (${inStashQty})`
                          : 'Reserve'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedProduct(product)}
                      className="btn-ghost px-4 py-2.5 text-[10px]"
                    >
                      Terpene COA
                    </button>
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
