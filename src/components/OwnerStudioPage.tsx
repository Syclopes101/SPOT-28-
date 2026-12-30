import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  ArrowUp,
  ArrowDown,
  Package,
  Sliders,
  Clock,
  Download,
  Upload,
  RotateCcw,
  FileText,
  Lock,
  Image as ImageIcon,
  Sparkles,
  MessageCircle,
  Eye,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  STRAIN_TYPES,
  PRESET_PRODUCT_IMAGES,
  ProductCategory,
  ProductItem,
  StrainType,
} from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

interface OwnerStudioPageProps {
  onBackToStore: () => void;
  onOpenPdfPreview: () => void;
}

const OWNER_SESSION_KEY = 'dankery_owner_unlocked_session';

const EMPTY_FORM: Omit<ProductItem, 'id'> = {
  name: '',
  category: 'Flower',
  strainType: 'Hybrid',
  potencyTag: 'THC 24% · CBD <1%',
  formatTag: '3.5g Craft Cure',
  priceDisplay: 'R 450',
  inStock: true,
  tastingNotes: ['Earthy Pine', 'Sweet Citrus'],
  description: '',
  image: '/images/product-flower-og.jpg',
  featuredBadge: '',
};

export const OwnerStudioPage: React.FC<OwnerStudioPageProps> = ({
  onBackToStore,
  onOpenPdfPreview,
}) => {
  const {
    settings,
    products,
    updateSettings,
    addProduct,
    updateProduct,
    deleteProduct,
    moveProduct,
    replaceAllData,
    resetToDefaults,
  } = useStore();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(OWNER_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<'merchandise' | 'site' | 'hours' | 'backup'>(
    'merchandise'
  );
  const [filterCat, setFilterCat] = useState<ProductCategory>('All');

  // Add / Edit Product Modal State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Omit<ProductItem, 'id'>>(EMPTY_FORM);
  const [notesRaw, setNotesRaw] = useState('Earthy Pine, Sweet Citrus');
  const [toast, setToast] = useState<string | null>(null);

  const fileUploadRef = useRef<HTMLInputElement | null>(null);
  const jsonImportRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === settings.ownerPin) {
      setUnlocked(true);
      setPinError('');
      try {
        window.sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
      } catch {
        // Ignore
      }
    } else {
      setPinError('Incorrect PIN. Default studio PIN is 2828.');
    }
  };

  const openNewProductModal = () => {
    setEditingId(null);
    setFormState(EMPTY_FORM);
    setNotesRaw(EMPTY_FORM.tastingNotes.join(', '));
    setEditorOpen(true);
  };

  const openEditProductModal = (product: ProductItem) => {
    setEditingId(product.id);
    setFormState({
      name: product.name,
      category: product.category,
      strainType: product.strainType,
      potencyTag: product.potencyTag,
      formatTag: product.formatTag,
      priceDisplay: product.priceDisplay ?? '',
      inStock: product.inStock !== false,
      tastingNotes: product.tastingNotes,
      description: product.description,
      image: product.image,
      featuredBadge: product.featuredBadge ?? '',
    });
    setNotesRaw(product.tastingNotes.join(', '));
    setEditorOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormState((prev) => ({ ...prev, image: reader.result as string }));
        showToast('Custom product photo loaded');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) return;

    const parsedNotes = notesRaw
      .split(',')
      .map((n) => n.trim())
      .filter(Boolean);

    const cleanPayload: Omit<ProductItem, 'id'> = {
      ...formState,
      name: formState.name.trim(),
      tastingNotes: parsedNotes.length > 0 ? parsedNotes : ['Botanical Reserve'],
      featuredBadge: formState.featuredBadge?.trim() || undefined,
      priceDisplay: formState.priceDisplay?.trim() || undefined,
    };

    if (editingId) {
      updateProduct(editingId, cleanPayload);
      showToast(`Updated "${cleanPayload.name}" on live menu`);
    } else {
      const slug =
        cleanPayload.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4);
      addProduct({ id: slug, ...cleanPayload });
      showToast(`Added "${cleanPayload.name}" to live menu`);
    }
    setEditorOpen(false);
  };

  const handleExportJson = () => {
    const data = JSON.stringify({ settings, products }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dankery-catalog-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported The Dankery catalog & site configuration JSON');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        replaceAllData(parsed);
        showToast('Successfully imported The Dankery catalog & settings!');
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const visibleProducts =
    filterCat === 'All'
      ? products
      : products.filter((item) => item.category === filterCat);

  // PIN Gate Screen for Owner Studio
  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D0C] px-4 text-[#F5F3EE]">
        <div className="w-full max-w-md rounded-2xl border border-[#C86D3B]/35 bg-[#121614] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C86D3B]/30 bg-[#143625]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#C86D3B]">
              <Lock className="h-3 w-3" />
              Owner Studio
            </span>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1 text-xs text-[rgba(245,243,238,0.55)] hover:text-[#F5F3EE]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Site
            </button>
          </div>

          <h1 className="mt-6 font-display text-3xl font-semibold text-[#F5F3EE]">
            The Dankery Management Portal
          </h1>
          <p className="mt-2 text-sm text-[rgba(245,243,238,0.55)]">
            Enter your owner PIN to swap out merchandise, update prices &amp; stock, edit
            WhatsApp numbers, or generate the printable PDF menu.
          </p>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#C86D3B]">
                Studio Access PIN
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN (default: 2828)"
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-3 text-sm text-[#F5F3EE] placeholder-[rgba(245,243,238,0.55)]/50 focus:border-[#C86D3B] focus:outline-none"
                autoFocus
              />
              {pinError && <p className="mt-2 text-xs text-rose-400">{pinError}</p>}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#C86D3B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0D0C] transition hover:bg-[#DB8A57]"
              >
                Unlock Studio
              </button>
              <button
                type="button"
                onClick={() => {
                  setUnlocked(true);
                  try {
                    window.sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
                  } catch {
                    // Ignore
                  }
                }}
                className="rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-xs font-medium text-[rgba(245,243,238,0.55)] transition hover:border-[#C86D3B]/40 hover:text-[#F5F3EE]"
              >
                Quick Demo Unlock
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F5F3EE]">
      {/* Sticky Studio Topbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D0C]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div
              style={{ '--leaf-vein': '#F5F3EE' } as React.CSSProperties}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white"
            >
              <DankeryLeafCrest className="h-6 w-7 text-[#143625]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-xl font-bold tracking-wider text-white">
                  THE DANKERY · OWNER STUDIO
                </h1>
                <span className="rounded-full border border-[#C86D3B]/40 bg-[#0E2819] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#DB8A57]">
                  Live Sync Active
                </span>
              </div>
              <p className="text-xs text-[rgba(245,243,238,0.55)]">
                Manage cultivars, update WhatsApp &amp; hours, and preview printable PDF
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="inline-flex items-center gap-2 rounded-lg border border-[#C86D3B]/50 bg-[#143625]/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#C86D3B] transition hover:bg-[#C86D3B] hover:text-[#0B0D0C]"
            >
              <FileText className="h-4 w-4" />
              PDF Menu Preview
            </button>

            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C86D3B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0D0C] transition hover:bg-[#DB8A57]"
            >
              <Eye className="h-4 w-4" />
              View Live Storefront
            </button>
          </div>
        </div>

        {/* Studio Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/5 py-2.5">
            {[
              { id: 'merchandise', label: 'Merchandise & Menu', icon: Package },
              { id: 'site', label: 'WhatsApp, Hero & Banner', icon: Sliders },
              { id: 'hours', label: 'Hours & Location', icon: Clock },
              { id: 'backup', label: 'Backup, Import & Reset', icon: Download },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    active
                      ? 'bg-[#C86D3B] text-[#0B0D0C]'
                      : 'text-[rgba(245,243,238,0.55)] hover:bg-white/5 hover:text-[#F5F3EE]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-[#C86D3B] bg-[#121614] px-4 py-3 text-xs font-semibold text-[#F5F3EE] shadow-2xl">
          <Check className="h-4 w-4 text-[#C86D3B]" />
          <span>{toast}</span>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* TAB 1: MERCHANDISE & MENU MANAGER */}
        {activeTab === 'merchandise' && (
          <div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#121614] p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#F5F3EE] sm:text-3xl">
                  Merchandise &amp; Shelf Catalog ({products.length} items)
                </h2>
                <p className="mt-1 text-sm text-[rgba(245,243,238,0.55)]">
                  Add new strains, swap photos, toggle stock status, reorder cards, or
                  remove sold-out items. Changes appear immediately on the storefront and
                  PDF menu.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewProductModal}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C86D3B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0D0C] transition hover:bg-[#DB8A57]"
              >
                <Plus className="h-4 w-4" />
                Add New Merchandise
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-2">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    filterCat === cat
                      ? 'bg-[#143625] border border-[#C86D3B] text-[#F5F3EE]'
                      : 'border border-white/10 bg-[#121614] text-[rgba(245,243,238,0.55)] hover:text-[#F5F3EE]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Merchandise List */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {visibleProducts.map((item) => {
                const inStock = item.inStock !== false;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#121614] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 shrink-0 rounded-xl border border-white/10 object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C86D3B]">
                            {item.category}
                          </span>
                          <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-[rgba(245,243,238,0.55)]">
                            {item.strainType}
                          </span>
                          {item.priceDisplay && (
                            <span className="rounded bg-[#0B0D0C] px-2 py-0.5 text-xs font-semibold text-[#C86D3B]">
                              {item.priceDisplay}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F3EE]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[rgba(245,243,238,0.55)]">
                          {item.potencyTag} · {item.formatTag}
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              updateProduct(item.id, { inStock: !inStock });
                              showToast(
                                `${item.name} marked as ${
                                  !inStock ? 'In Stock' : 'Restocking Soon'
                                }`
                              );
                            }}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition ${
                              inStock
                                ? 'border border-emerald-400/40 bg-emerald-950/60 text-emerald-200'
                                : 'border border-rose-400/40 bg-rose-950/60 text-rose-200'
                            }`}
                          >
                            {inStock ? 'In Stock (Click to toggle)' : 'Restocking Soon'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex items-center justify-end gap-1.5 border-t border-white/5 pt-3 sm:flex-col sm:border-t-0 sm:pt-0">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => moveProduct(item.id, 'up')}
                          title="Move Up"
                          className="rounded-lg border border-white/10 bg-[#0B0D0C] p-2 text-[rgba(245,243,238,0.55)] hover:border-[#C86D3B]/50 hover:text-[#F5F3EE]"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveProduct(item.id, 'down')}
                          title="Move Down"
                          className="rounded-lg border border-white/10 bg-[#0B0D0C] p-2 text-[rgba(245,243,238,0.55)] hover:border-[#C86D3B]/50 hover:text-[#F5F3EE]"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => openEditProductModal(item)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#C86D3B]/40 bg-[#143625]/35 px-3 py-2 text-xs font-semibold text-[#C86D3B] hover:bg-[#C86D3B] hover:text-[#0B0D0C]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteProduct(item.id);
                            showToast(`Removed "${item.name}" from menu`);
                          }}
                          title="Remove item"
                          className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-2 text-rose-300 hover:bg-rose-900/60"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: WHATSAPP, HERO COPY & PROMO BANNER */}
        {activeTab === 'site' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* WhatsApp & Contact Settings */}
            <div className="rounded-2xl border border-white/10 bg-[#121614] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C86D3B]">
                <MessageCircle className="h-4 w-4" />
                Direct Contact &amp; Socials
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F3EE]">
                WhatsApp Number &amp; Social Links
              </h2>
              <p className="mt-1 text-xs text-[rgba(245,243,238,0.55)]">
                Every &ldquo;Chat on WhatsApp&rdquo; and &ldquo;Check Availability&rdquo;
                button across the website updates automatically when you change this
                number.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                    International WhatsApp Number (Digits only, e.g. 27821234567)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      updateSettings({ whatsappNumber: e.target.value.trim() })
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                    Displayed Phone / Concierge Number
                  </label>
                  <input
                    type="text"
                    value={settings.phoneDisplay}
                    onChange={(e) => updateSettings({ phoneDisplay: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={settings.socials.instagram}
                      onChange={(e) =>
                        updateSettings({
                          socials: { ...settings.socials, instagram: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                      TikTok URL
                    </label>
                    <input
                      type="url"
                      value={settings.socials.tiktok}
                      onChange={(e) =>
                        updateSettings({
                          socials: { ...settings.socials, tiktok: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                    Owner Studio PIN
                  </label>
                  <input
                    type="text"
                    value={settings.ownerPin}
                    onChange={(e) => updateSettings({ ownerPin: e.target.value })}
                    className="mt-1.5 w-48 rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Announcement Bar & Hero Messaging */}
            <div className="rounded-2xl border border-white/10 bg-[#121614] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C86D3B]">
                <Sparkles className="h-4 w-4" />
                Storefront Copy &amp; Drop Banner
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F3EE]">
                Announcement Strip &amp; Hero Text
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-[#143625] bg-[#0B0D0C] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F3EE]">
                      Show Top Announcement Banner
                    </p>
                    <p className="text-xs text-[rgba(245,243,238,0.55)]">
                      Highlight fresh harvest drops or holiday hours at the top of the
                      site
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.announcementEnabled}
                    onChange={(e) =>
                      updateSettings({ announcementEnabled: e.target.checked })
                    }
                    className="h-5 w-5 accent-[#C86D3B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                    Announcement Banner Text
                  </label>
                  <input
                    type="text"
                    value={settings.announcementBanner}
                    onChange={(e) =>
                      updateSettings({ announcementBanner: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                      Hero Headline (Line 1)
                    </label>
                    <input
                      type="text"
                      value={settings.heroHeadlineLine1}
                      onChange={(e) =>
                        updateSettings({ heroHeadlineLine1: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                      Hero Gold Italic Line
                    </label>
                    <input
                      type="text"
                      value={settings.heroHeadlineAccent}
                      onChange={(e) =>
                        updateSettings({ heroHeadlineAccent: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#C86D3B] focus:border-[#C86D3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                    Hero Subheadline
                  </label>
                  <textarea
                    rows={3}
                    value={settings.heroSubheadline}
                    onChange={(e) => updateSettings({ heroSubheadline: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE] focus:border-[#C86D3B] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: HOURS & LOCATION */}
        {activeTab === 'hours' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#121614] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                Trading Hours
              </h2>
              <p className="mt-1 text-xs text-[rgba(245,243,238,0.55)]">
                Adjust weekday, weekend, or public holiday hours at any time.
              </p>

              <div className="mt-6 space-y-4">
                {settings.tradingHours.map((slot, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#0B0D0C] p-4 sm:grid-cols-2"
                  >
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[rgba(245,243,238,0.55)]">
                        Days Label
                      </label>
                      <input
                        type="text"
                        value={slot.days}
                        onChange={(e) => {
                          const next = [...settings.tradingHours];
                          next[idx] = { ...next[idx], days: e.target.value };
                          updateSettings({ tradingHours: next });
                        }}
                        className="mt-1 w-full rounded-md border border-white/10 bg-[#121614] px-3 py-2 text-sm text-[#F5F3EE]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[rgba(245,243,238,0.55)]">
                        Opening Hours
                      </label>
                      <input
                        type="text"
                        value={slot.hours}
                        onChange={(e) => {
                          const next = [...settings.tradingHours];
                          next[idx] = { ...next[idx], hours: e.target.value };
                          updateSettings({ tradingHours: next });
                        }}
                        className="mt-1 w-full rounded-md border border-white/10 bg-[#121614] px-3 py-2 text-sm text-[#C86D3B]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121614] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                Dispensary Address
              </h2>
              <p className="mt-1 text-xs text-[rgba(245,243,238,0.55)]">
                Locked in to 255 Rose Avenue, Lenasia by default—editable if needed.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={settings.address.street}
                    onChange={(e) =>
                      updateSettings({
                        address: {
                          ...settings.address,
                          street: e.target.value,
                          full: `${e.target.value}, ${settings.address.suburb}, ${settings.address.province}`,
                        },
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                      Suburb / City
                    </label>
                    <input
                      type="text"
                      value={settings.address.suburb}
                      onChange={(e) =>
                        updateSettings({
                          address: {
                            ...settings.address,
                            suburb: e.target.value,
                            full: `${settings.address.street}, ${e.target.value}, ${settings.address.province}`,
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/85">
                      Province
                    </label>
                    <input
                      type="text"
                      value={settings.address.province}
                      onChange={(e) =>
                        updateSettings({
                          address: {
                            ...settings.address,
                            province: e.target.value,
                            full: `${settings.address.street}, ${settings.address.suburb}, ${e.target.value}`,
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-4 py-2.5 text-sm text-[#F5F3EE]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: BACKUP, EXPORT & RESET */}
        {activeTab === 'backup' && (
          <div className="rounded-2xl border border-white/10 bg-[#121614] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3EE]">
              Catalog Backup, Import &amp; Factory Reset
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[rgba(245,243,238,0.55)]">
              Download a JSON snapshot of your entire merchandise menu and site settings
              to share across devices, or restore the original The Dankery starter catalog.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenPdfPreview}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B0D0C] transition hover:bg-[#C86D3B]"
              >
                <FileText className="h-4 w-4 text-[#143625]" />
                Open Printable PDF Menu
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C86D3B]/50 bg-[#121614] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#DB8A57] transition hover:bg-[#C86D3B] hover:text-[#0B0D0C]"
              >
                <Download className="h-4 w-4" />
                Export Catalog Backup (.json)
              </button>

              <button
                type="button"
                onClick={() => jsonImportRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#0E2819]/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#C86D3B]"
              >
                <Upload className="h-4 w-4 text-[#C86D3B]" />
                Import Backup (.json)
              </button>
              <input
                ref={jsonImportRef}
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  showToast('Restored default The Dankery menu & settings');
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-rose-400/35 bg-rose-950/40 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-rose-200 transition hover:bg-rose-900/60"
              >
                <RotateCcw className="h-4 w-4" />
                Reset to Default Starter Menu
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C86D3B]/40 bg-[#121614] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                {editingId ? 'Edit Merchandise Item' : 'Add New Merchandise Item'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-lg p-2 text-[rgba(245,243,238,0.55)] hover:bg-white/5 hover:text-[#F5F3EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C86D3B]">
                    Product / Strain Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="e.g. Lenasia Gold Reserve"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C86D3B]">
                    Price / Tier Tag (Optional)
                  </label>
                  <input
                    type="text"
                    value={formState.priceDisplay ?? ''}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, priceDisplay: e.target.value }))
                    }
                    placeholder="e.g. R 480 or Ask In-Store"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((p) => ({
                        ...p,
                        category: e.target.value as Exclude<ProductCategory, 'All'>,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3 py-2.5 text-sm text-[#F5F3EE]"
                  >
                    {MENU_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                    Strain / Type Badge
                  </label>
                  <select
                    value={formState.strainType}
                    onChange={(e) =>
                      setFormState((p) => ({
                        ...p,
                        strainType: e.target.value as StrainType,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3 py-2.5 text-sm text-[#F5F3EE]"
                  >
                    {STRAIN_TYPES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                    Featured Ribbon (Optional)
                  </label>
                  <input
                    type="text"
                    value={formState.featuredBadge ?? ''}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, featuredBadge: e.target.value }))
                    }
                    placeholder="e.g. Top Shelf"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3 py-2.5 text-sm text-[#F5F3EE]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                    THC / CBD / Material Profile
                  </label>
                  <input
                    type="text"
                    value={formState.potencyTag}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, potencyTag: e.target.value }))
                    }
                    placeholder="e.g. THC 26% · CBD <1%"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                    Format / Weight
                  </label>
                  <input
                    type="text"
                    value={formState.formatTag}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, formatTag: e.target.value }))
                    }
                    placeholder="e.g. 3.5g Indoor Cure"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                  Tasting &amp; Profile Notes (Comma separated)
                </label>
                <input
                  type="text"
                  value={notesRaw}
                  onChange={(e) => setNotesRaw(e.target.value)}
                  placeholder="Earthy Pine, Warm Kush, Crushed Citrus"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#F5F3EE]/80">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={formState.description}
                  onChange={(e) =>
                    setFormState((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Describe lineage, aroma, and experience..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-[#F5F3EE]"
                />
              </div>

              {/* Image Selector + Custom Upload */}
              <div className="rounded-xl border border-white/10 bg-[#0B0D0C] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#C86D3B]">
                    Product Photography
                  </label>
                  <button
                    type="button"
                    onClick={() => fileUploadRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#C86D3B]/40 bg-[#143625]/40 px-3 py-1.5 text-xs font-semibold text-[#C86D3B] hover:bg-[#C86D3B] hover:text-[#0B0D0C]"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    Upload Photo From Device
                  </button>
                  <input
                    ref={fileUploadRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={formState.image}
                    alt="Preview"
                    className="h-16 w-16 rounded-lg border border-white/15 object-cover"
                  />
                  <select
                    value={
                      PRESET_PRODUCT_IMAGES.some((p) => p.url === formState.image)
                        ? formState.image
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) {
                        setFormState((p) => ({ ...p, image: e.target.value }));
                      }
                    }}
                    className="flex-1 rounded-lg border border-white/15 bg-[#121614] px-3 py-2 text-xs text-[#F5F3EE]"
                  >
                    <option value="">— Or choose a The Dankery studio preset —</option>
                    {PRESET_PRODUCT_IMAGES.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#F5F3EE]">
                  <input
                    type="checkbox"
                    checked={formState.inStock !== false}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, inStock: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#C86D3B]"
                  />
                  Currently In Stock at 255 Rose Avenue
                </label>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-[rgba(245,243,238,0.55)] hover:text-[#F5F3EE]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#C86D3B] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0D0C] hover:bg-[#DB8A57]"
                  >
                    {editingId ? 'Save Changes' : 'Add to Live Menu'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
