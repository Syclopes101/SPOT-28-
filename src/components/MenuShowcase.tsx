import React, { useState, useMemo } from 'react';
import {
  MessageCircle,
  Plus,
  Microscope,
  FileText,
  Check,
  LayoutGrid,
  List,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  VIBE_MODES,
  ProductCategory,
  buildWhatsAppLink,
} from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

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
  const [viewMode, setViewMode] = useState<'ledger' | 'gallery'>('gallery');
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
      className="scroll-mt-20 border-b border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Architectural Top Index Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0B] px-5 py-10 sm:px-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="bg-[#0B0B0B] px-2.5 py-1 font-mono text-xs font-bold text-white">
                02
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#24552A]">
                BOTANICAL ARCHIVE &amp; APOTHECARY MENU
              </span>
            </div>
            <h2 className="mt-3 font-display text-5xl font-bold uppercase leading-none tracking-[-0.01em] text-[#0B0B0B] sm:text-6xl">
              Current Club Rotation.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeVibe !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveVibe('all')}
                className="border border-[#0B0B0B] bg-[#24552A] px-4 py-2.5 font-mono text-xs font-bold uppercase text-white transition hover:bg-[#0B0B0B]"
              >
                Active Filter: {activeVibeObj.label} [×]
              </button>
            )}

            {/* View Switcher: Gallery Plates vs Index Ledger */}
            <div className="inline-flex border border-[#0B0B0B]">
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] font-bold uppercase transition ${
                  viewMode === 'gallery'
                    ? 'bg-[#0B0B0B] text-white'
                    : 'bg-white text-[#0B0B0B] hover:bg-[#EDF4EE]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Plates
              </button>
              <button
                type="button"
                onClick={() => setViewMode('ledger')}
                className={`inline-flex items-center gap-1.5 border-l border-[#0B0B0B] px-3.5 py-2 font-mono text-[11px] font-bold uppercase transition ${
                  viewMode === 'ledger'
                    ? 'bg-[#0B0B0B] text-white'
                    : 'bg-white text-[#0B0B0B] hover:bg-[#EDF4EE]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                Ledger
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="inline-flex items-center gap-2 border border-[#0B0B0B] bg-[#EDF4EE] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#24552A] hover:text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              A4 Print Sheet
            </button>
          </div>
        </div>

        {/* Full-Bleed Architectural Category Tabs */}
        <div
          className="no-scrollbar flex overflow-x-auto border-b border-[#0B0B0B] bg-[#EDF4EE]"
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
                className={`flex shrink-0 items-center gap-3 border-r border-[#0B0B0B] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em] transition ${
                  isActive
                    ? 'bg-[#24552A] text-white'
                    : 'bg-[#EDF4EE] text-[#0B0B0B] hover:bg-white'
                }`}
              >
                <span className="opacity-60">0{idx}</span>
                <span>{category}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? 'bg-white text-[#0B0B0B]'
                      : 'bg-[#0B0B0B]/10 text-[#24552A]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty Filter State */}
        {filteredProducts.length === 0 && (
          <div className="p-16 text-center">
            <p className="font-display text-2xl font-bold uppercase">
              No cultivars in &ldquo;{activeCategory}&rdquo; match that filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveVibe('all');
              }}
              className="mt-5 bg-[#0B0B0B] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white"
            >
              Reset Archive Filter
            </button>
          </div>
        )}

        {/* MODE A: EDITORIAL GALLERY PLATES (Hairline Architectural Grid — Zero Generic Rounded Cards) */}
        {viewMode === 'gallery' && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 divide-y divide-[#0B0B0B] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const outOfStock = product.inStock === false;
              const inStashQty =
                stash.find((s) => s.productId === product.id)?.quantity ?? 0;
              const isJustAdded = justAddedId === product.id;
              const inquiryMsg = `Hi ${settings.name} Dispensary, checking availability for ${product.name} (${product.category}) at ${settings.address.street}.`;

              return (
                <article
                  key={product.id}
                  className={`group flex flex-col justify-between border-[#0B0B0B] bg-[#FDFDFD] transition-colors duration-300 hover:bg-[#EDF4EE] sm:border-b sm:border-r ${
                    outOfStock ? 'opacity-65' : ''
                  }`}
                >
                  <div>
                    {/* Plate Header Serial Row */}
                    <div className="flex items-center justify-between border-b border-[#0B0B0B]/15 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest">
                      <span className="text-[#24552A]">
                        LOT № {String(index + 1).padStart(2, '0')} · {product.strainType}
                      </span>
                      {product.priceDisplay && (
                        <span className="bg-[#0B0B0B] px-2.5 py-0.5 text-xs font-extrabold text-white">
                          {product.priceDisplay}
                        </span>
                      )}
                    </div>

                    {/* Crisp Botanical Plate Image */}
                    <div
                      onClick={() => setInspectedProduct(product)}
                      className="relative aspect-square w-full cursor-pointer overflow-hidden border-b border-[#0B0B0B]/15 bg-[#0B0B0B]"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent p-4">
                        <span className="bg-[#0B0B0B]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#7CC486]">
                          {product.potencyTag}
                        </span>
                        <span className="translate-y-2 bg-[#FDFDFD] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#0B0B0B] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          Inspect COA →
                        </span>
                      </div>
                    </div>

                    {/* Editorial Specimen Copy */}
                    <div className="px-5 pt-5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#24552A]">
                        {product.category} // {product.formatTag}
                      </p>
                      <h3
                        onClick={() => setInspectedProduct(product)}
                        className="mt-1 cursor-pointer font-display text-2xl font-bold uppercase tracking-wide text-[#0B0B0B] group-hover:text-[#24552A]"
                      >
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#0B0B0B]/70">
                        {product.description}
                      </p>

                      {/* Terpene Notes */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {product.tastingNotes.map((note) => (
                          <span
                            key={note}
                            className="border border-[#0B0B0B]/20 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B0B0B]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Docked Bottom Action Bar */}
                  <div className="mt-6 grid grid-cols-12 border-t border-[#0B0B0B]">
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => handleQuickStash(product.id)}
                      className={`col-span-8 flex items-center justify-center gap-1.5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] transition ${
                        isJustAdded
                          ? 'bg-[#24552A] text-white'
                          : outOfStock
                            ? 'cursor-not-allowed bg-neutral-200 text-neutral-500'
                            : 'bg-[#0B0B0B] text-white hover:bg-[#24552A]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added To Stash
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          {inStashQty > 0 ? `In Stash (${inStashQty})` : 'Reserve'}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedProduct(product)}
                      title="Open Terpene COA"
                      className="col-span-2 flex items-center justify-center border-l border-[#0B0B0B] bg-white text-[#0B0B0B] transition hover:bg-[#24552A] hover:text-white"
                    >
                      <Microscope className="h-4 w-4" />
                    </button>

                    <a
                      href={buildWhatsAppLink(inquiryMsg, settings.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Enquire via WhatsApp"
                      className="col-span-2 flex items-center justify-center border-l border-[#0B0B0B] bg-[#EDF4EE] text-[#24552A] transition hover:bg-[#0B0B0B] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* MODE B: INTERACTIVE APOTHECARY LEDGER TABLE */}
        {viewMode === 'ledger' && filteredProducts.length > 0 && (
          <div className="divide-y divide-[#0B0B0B]">
            {filteredProducts.map((product, idx) => {
              const inStashQty =
                stash.find((s) => s.productId === product.id)?.quantity ?? 0;
              return (
                <div
                  key={product.id}
                  className="group grid grid-cols-1 items-center gap-4 px-5 py-5 transition-colors hover:bg-[#EDF4EE] sm:px-10 md:grid-cols-12"
                >
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span className="font-mono text-xs font-bold text-[#24552A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => setInspectedProduct(product)}
                      className="h-14 w-14 shrink-0 cursor-pointer border border-[#0B0B0B] object-cover"
                    />
                    <div>
                      <h3
                        onClick={() => setInspectedProduct(product)}
                        className="cursor-pointer font-display text-xl font-bold uppercase tracking-wide text-[#0B0B0B] group-hover:text-[#24552A]"
                      >
                        {product.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[#0B0B0B]/65">
                        {product.category} · {product.formatTag}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 font-mono text-xs md:col-span-3">
                    <span className="border border-[#0B0B0B] bg-white px-2 py-0.5 font-bold">
                      {product.strainType}
                    </span>
                    <span className="bg-[#EDF4EE] px-2 py-0.5 font-bold text-[#24552A]">
                      {product.potencyTag}
                    </span>
                  </div>

                  <div className="font-mono text-base font-extrabold text-[#0B0B0B] md:col-span-2">
                    {product.priceDisplay ?? 'POA'}
                  </div>

                  <div className="flex items-center justify-end gap-2 md:col-span-2">
                    <button
                      type="button"
                      onClick={() => setInspectedProduct(product)}
                      className="border border-[#0B0B0B] px-3 py-2 font-mono text-[11px] font-bold uppercase hover:bg-[#0B0B0B] hover:text-white"
                    >
                      COA
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickStash(product.id)}
                      className="bg-[#24552A] px-4 py-2 font-mono text-[11px] font-bold uppercase text-white hover:bg-[#0B0B0B]"
                    >
                      {inStashQty > 0 ? `+ Stash (${inStashQty})` : '+ Reserve'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
