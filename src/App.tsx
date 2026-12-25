import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  Flame,
  ThumbsUp,
  Eye,
  CheckCircle2,
  PhoneCall,
  Send,
  ExternalLink,
  Play,
  Sparkles,
  Wrench,
  Car,
  QrCode,
  ShieldAlert,
  SlidersHorizontal,
  Award,
  Share2,
} from 'lucide-react';
import { CarHubLogo } from './components/CarHubLogo';
import { AgeGateModal } from './components/AgeGateModal';
import { PartPlayerModal } from './components/PartPlayerModal';
import { QrSocialSection } from './components/QrSocialSection';
import { CastingBuyoutSection } from './components/CastingBuyoutSection';
import { WarrantySection } from './components/WarrantySection';
import { ContactsMapSection } from './components/ContactsMapSection';
import { HubReviewsSection } from './components/HubReviewsSection';
import {
  BRANDS_IN_STOCK,
  CATEGORIES,
  COMPANY_INFO,
  HUB_ITEMS,
  HubItem,
  POPULAR_SEARCHES,
  TOP_DONOR_MODELS,
} from './data/catalogData';
import { safeGetStorage, safeSetStorage } from './utils/safeBrowser';

type SortMode = 'hot' | 'rating' | 'cheap' | 'expensive';

export function App() {
  const [ageGateOpen, setAgeGateOpen] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined' && window.location) {
        const hash = (window.location.hash || '').toLowerCase();
        const params = new URLSearchParams(window.location.search || '');
        if (
          hash === '#discounts' ||
          hash === '#qr' ||
          hash === '#warranty' ||
          params.get('qr') === '1'
        ) {
          return false;
        }
      }
      return safeGetStorage('carhub54_age_verified') !== '1';
    } catch {
      return false;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>('hot');
  const [activeNav, setActiveNav] = useState('home');
  const [selectedItem, setSelectedItem] = useState<HubItem | null>(null);
  const [shareSiteModalOpen, setShareSiteModalOpen] = useState(false);

  // Support GitHub Pages hash deep-linking (#discounts, #buyout, #warranty, #contacts, #qr)
  useEffect(() => {
    try {
      if (typeof window === 'undefined' || !window.location) return;
      const rawHash = (window.location.hash || '').replace('#', '').trim().toLowerCase();
      if (!rawHash) return;

      if (rawHash === 'qr') {
        setShareSiteModalOpen(true);
        return;
      }

      const validSections = ['catalog', 'models', 'discounts', 'reviews', 'buyout', 'warranty', 'contacts'];
      if (validSections.includes(rawHash)) {
        setActiveNav(rawHash);
        setTimeout(() => {
          document.getElementById(rawHash)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } catch {
      // ignore hash errors
    }
  }, []);

  const handleConfirmAge = () => {
    safeSetStorage('carhub54_age_verified', '1');
    setAgeGateOpen(false);
  };

  const scrollToSection = (id: string, navKey: string) => {
    setActiveNav(navKey);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = HUB_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && !item.category.includes(activeCategory)) {
        return false;
      }
      if (selectedBrand) {
        const brandLower = selectedBrand.toLowerCase();
        const matchesBrand =
          item.brand.toLowerCase().includes(brandLower) ||
          item.title.toLowerCase().includes(brandLower) ||
          item.description.toLowerCase().includes(brandLower);
        if (!matchesBrand) return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.subtitle,
          item.brand,
          item.model,
          item.year,
          item.engine,
          item.oem || '',
          item.description,
          item.itemCode,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    if (sortMode === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    if (sortMode === 'cheap') {
      return [...list].sort((a, b) => (a.price ?? 9999999) - (b.price ?? 9999999));
    }
    if (sortMode === 'expensive') {
      return [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }
    return list;
  }, [searchQuery, activeCategory, selectedBrand, sortMode]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setSelectedBrand(null);
    setSortMode('hot');
  };

  return (
    <div id="top" className="min-h-screen bg-black text-white pb-20 md:pb-0">
      {/* 18+ Pornhub-style Age Verification Gate */}
      <AgeGateModal isOpen={ageGateOpen} onConfirm={handleConfirmAge} />

      {/* Video Watch-Page Style Part Modal */}
      <PartPlayerModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onNavigateToBuyout={() => scrollToSection('buyout', 'buyout')}
      />

      {/* Top Black PH Network Strip */}
      <div className="bg-black border-b border-[#222222] text-[11px] font-bold tracking-wide text-zinc-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
            <a
              href={COMPANY_INFO.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#FF9000] transition"
            >
              БАЗА ЗАПЧАСТЕЙ CARHUB54.RU
            </a>
            <a
              href={COMPANY_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF9000] transition"
            >
              TELEGRAM {COMPANY_INFO.telegramHandle}
            </a>
            <a
              href={COMPANY_INFO.maxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF9000] transition"
            >
              КАНАЛ MAX
            </a>
            <a
              href={COMPANY_INFO.dgisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline hover:text-[#FF9000] transition"
            >
              НОВОСИБИРСК, {COMPANY_INFO.address.toUpperCase()} (★ {COMPANY_INFO.dgisRating})
            </a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShareSiteModalOpen(true)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1f1f1f] hover:bg-[#FF9000] text-zinc-200 hover:text-black transition cursor-pointer font-bold"
              title="QR-визитка этой страницы"
            >
              <Share2 className="w-3 h-3 text-[#FF9000] group-hover:text-black" />
              QR сайта
            </button>
            <button
              type="button"
              onClick={() => setAgeGateOpen(true)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1f1f1f] hover:bg-[#FF9000] text-[#FF9000] hover:text-black transition cursor-pointer font-extrabold"
              title="Показать окно проверки 18+"
            >
              <ShieldAlert className="w-3 h-3" />
              18+
            </button>
            <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-[#1a1a1a] text-zinc-300 border border-[#2e2e2e]">
              54 RUS
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky PH Header */}
      <header className="sticky top-0 z-40 bg-[#1b1b1b]/95 backdrop-blur-md border-b border-[#2c2c2c] shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 sm:gap-5">
          {/* Official Car [hub] 54 Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              resetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveNav('home');
            }}
            className="shrink-0 pr-2"
          >
            <CarHubLogo size="sm" className="sm:hidden" />
            <CarHubLogo size="md" className="hidden sm:inline-flex" />
          </a>

          {/* Iconic PH Search Bar */}
          <div className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                scrollToSection('catalog', 'parts');
              }}
              className="relative flex items-center w-full"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Искать горячие запчасти, ДВС, кузовню, марку... (Polo, Rapid, Rio, K4M)"
                  className="w-full h-10 sm:h-11 pl-4 pr-9 rounded-l-full bg-[#262626] border border-[#3a3a3a] focus:border-[#FF9000] focus:bg-[#1f1f1f] focus:outline-none text-xs sm:text-sm text-white placeholder:text-zinc-400 transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white cursor-pointer"
                    aria-label="Очистить поиск"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="h-10 sm:h-11 px-5 sm:px-6 rounded-r-full bg-[#FF9000] hover:bg-[#ffa329] text-black font-black flex items-center justify-center transition cursor-pointer shrink-0"
                aria-label="Найти запчасти"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.8]" />
              </button>
            </form>
          </div>

          {/* Right Header Actions */}
          <div className="order-2 lg:order-3 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('buyout', 'buyout')}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-md bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-xs sm:text-sm transition cursor-pointer shadow-[0_2px_14px_rgba(255,144,0,0.3)]"
            >
              <Car className="w-4 h-4" />
              <span>Продать авто</span>
            </button>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[#2a2a2a] hover:bg-[#343434] border border-[#3d3d3d] text-white font-bold text-xs sm:text-sm transition"
            >
              <PhoneCall className="w-4 h-4 text-[#FF9000]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Classic PH Secondary Navigation Tabs */}
        <nav className="bg-[#121212] border-t border-[#252525]">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar text-xs sm:text-[13px] font-extrabold uppercase tracking-wide">
            {[
              {
                key: 'home',
                label: 'Главная',
                action: () => {
                  resetFilters();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setActiveNav('home');
                },
              },
              {
                key: 'dismantle',
                label: '🔥 Свежий разбор',
                action: () => {
                  setActiveCategory('dismantle');
                  scrollToSection('catalog', 'dismantle');
                },
              },
              {
                key: 'parts',
                label: '⚙️ Горячие запчасти',
                action: () => {
                  setActiveCategory('all');
                  scrollToSection('catalog', 'parts');
                },
              },
              {
                key: 'models',
                label: '⭐ Модели авто',
                action: () => scrollToSection('models', 'models'),
              },
              {
                key: 'discounts',
                label: '🎁 Скидки & QR',
                action: () => scrollToSection('discounts', 'discounts'),
              },
              {
                key: 'buyout',
                label: '💸 Выкуп авто',
                action: () => scrollToSection('buyout', 'buyout'),
              },
              {
                key: 'warranty',
                label: '🛡️ Гарантия',
                action: () => scrollToSection('warranty', 'warranty'),
              },
              {
                key: 'contacts',
                label: '📍 Игарская, 64 к3',
                action: () => scrollToSection('contacts', 'contacts'),
              },
            ].map((tab) => {
              const isActive = activeNav === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={tab.action}
                  className={`px-3 sm:px-4 py-3 whitespace-nowrap border-b-[3px] transition cursor-pointer ${
                    isActive
                      ? 'border-[#FF9000] text-white bg-[#1b1b1b]'
                      : 'border-transparent text-zinc-400 hover:text-white hover:bg-[#191919]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-12">
        {/* Hero PH Premium Promo Banner */}
        <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#141414] via-[#19140d] to-[#111111] border border-[#2d2d2d] p-5 sm:p-8 shadow-2xl">
          <div className="pointer-events-none absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#FF9000]/15 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FF9000] text-black text-xs font-black uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  CARHUB PREMIUM 54
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#222] border border-[#383838] text-emerald-400 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  ПН–ВС 10:00–19:00 • По предварительному звонку
                </span>
              </div>

              <h1
                className="text-2xl sm:text-4xl lg:text-[42px] font-black text-white leading-[1.12] tracking-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Раздеваем автомобили до голого кузова.{' '}
                <span className="text-[#FF9000]">Живые запчасти без цензуры!</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Авторазбор <strong className="text-white">CarHub54</strong> в Новосибирске (ул.
                Игарская, 64 к3): проверенные б/у и контрактные запчасти для иномарок и авто
                российской сборки, срочный выкуп машин в любом состоянии и отправка по всей РФ.{' '}
                <span className="text-[#FF9000] font-bold">
                  Подписчикам Telegram и MAX — персональные скидки!
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={COMPANY_INFO.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm transition shadow-[0_4px_20px_rgba(255,144,0,0.35)]"
                >
                  <Wrench className="w-4 h-4" />
                  Полный склад запчастей (CarHub54.ru)
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={COMPANY_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#222] hover:bg-[#2d2d2d] border border-[#3a3a3a] text-white font-bold text-sm transition"
                >
                  <Send className="w-4 h-4 text-[#38bdf8]" />
                  Telegram {COMPANY_INFO.telegramHandle}
                </a>

                <button
                  type="button"
                  onClick={() => scrollToSection('discounts', 'discounts')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#1a1a1a] hover:bg-[#262626] border border-[#FF9000]/40 text-[#FF9000] font-bold text-sm transition cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  Получить скидку & QR
                </button>
              </div>
            </div>

            {/* Quick Stats Box */}
            <div className="grid grid-cols-2 gap-2.5 lg:w-72 shrink-0">
              <div className="bg-black/65 border border-[#2c2c2c] rounded-xl p-3.5 text-center">
                <div className="text-2xl font-black text-[#FF9000]">4.9 ★</div>
                <div className="text-[11px] text-zinc-400 font-semibold mt-0.5">
                  Рейтинг в 2ГИС
                </div>
              </div>
              <div className="bg-black/65 border border-[#2c2c2c] rounded-xl p-3.5 text-center">
                <div className="text-2xl font-black text-white">7 ДНЕЙ</div>
                <div className="text-[11px] text-zinc-400 font-semibold mt-0.5">
                  Гарантия ДВС/КПП
                </div>
              </div>
              <div className="bg-black/65 border border-[#2c2c2c] rounded-xl p-3.5 text-center">
                <div className="text-2xl font-black text-white">500 ₽</div>
                <div className="text-[11px] text-zinc-400 font-semibold mt-0.5">
                  Доставка до ТК
                </div>
              </div>
              <div className="bg-black/65 border border-[#2c2c2c] rounded-xl p-3.5 text-center">
                <div className="text-2xl font-black text-[#FF9000]">30 МИН</div>
                <div className="text-[11px] text-zinc-400 font-semibold mt-0.5">
                  Оценка и выкуп
                </div>
              </div>
            </div>
          </div>

          {/* Popular Car Brands Strip */}
          <div className="mt-6 pt-4 border-t border-[#292929] space-y-2.5">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 shrink-0 mr-1">
                Марки в разборе:
              </span>
              {selectedBrand && (
                <button
                  type="button"
                  onClick={() => setSelectedBrand(null)}
                  className="px-2.5 py-1 rounded bg-[#FF9000] text-black text-xs font-extrabold shrink-0 cursor-pointer"
                >
                  ✕ Сбросить: {selectedBrand}
                </button>
              )}
              {BRANDS_IN_STOCK.map((b) => {
                const isSelected = selectedBrand === b.name;
                return (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => {
                      setSelectedBrand(isSelected ? null : b.name);
                      scrollToSection('catalog', 'parts');
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF9000] text-black border-[#FF9000]'
                        : 'bg-[#1f1f1f] hover:bg-[#2b2b2b] text-zinc-300 hover:text-white border-[#323232]'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>

            {/* Quick Search Tags */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[11px] font-bold text-zinc-500 shrink-0 mr-1">
                Часто ищут:
              </span>
              {POPULAR_SEARCHES.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag);
                    scrollToSection('catalog', 'parts');
                  }}
                  className="px-2 py-0.5 rounded bg-black/50 hover:bg-[#FF9000]/20 text-[11px] text-zinc-400 hover:text-[#FF9000] border border-[#2a2a2a] whitespace-nowrap transition cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PH-Style "Top Models / Performers" Strip: Топ доноров месяца */}
        <section id="models" className="scroll-mt-28 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#FF9000]" />
              <h2
                className="text-lg sm:text-xl font-black text-white tracking-tight uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Топ модели месяца в разборе
              </h2>
            </div>
            <a
              href={COMPANY_INFO.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-extrabold text-[#FF9000] hover:underline"
            >
              Все авто на складе →
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {TOP_DONOR_MODELS.map((m) => {
              const active = selectedBrand === m.filterBrand;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setSelectedBrand(active ? null : m.filterBrand);
                    scrollToSection('catalog', 'parts');
                  }}
                  className={`group p-3 rounded-xl border text-center transition cursor-pointer flex flex-col items-center ${
                    active
                      ? 'bg-[#FF9000]/15 border-[#FF9000]'
                      : 'bg-[#141414] hover:bg-[#1c1c1c] border-[#262626] hover:border-[#FF9000]/60'
                  }`}
                >
                  <div className="relative mb-2">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-0.5 bg-gradient-to-tr from-[#FF9000] to-amber-300">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        loading="lazy"
                        className="w-full h-full rounded-full object-cover border-2 border-black group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="absolute -top-1 -left-1 px-1.5 py-0.5 rounded bg-black border border-[#FF9000] text-[#FF9000] text-[10px] font-black leading-none">
                      #{m.rank}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#FF9000] fill-[#FF9000] stroke-black absolute bottom-0 right-0" />
                  </div>
                  <div className="text-xs font-extrabold text-white group-hover:text-[#FF9000] line-clamp-1">
                    {m.name}
                  </div>
                  <div className="text-[10px] text-zinc-400 line-clamp-1">{m.nickname}</div>
                  <div className="mt-1 px-2 py-0.5 rounded-full bg-black/70 text-[10px] font-bold text-[#FF9000]">
                    {m.partsCount}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* PH Video Grid Section: Cars in Dismantling & Hot Parts */}
        <section id="catalog" className="scroll-mt-28 space-y-5">
          {/* Section Heading + Sort Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Flame className="w-6 h-6 text-[#FF9000] fill-[#FF9000]" />
              <h2
                className="text-xl sm:text-2xl font-black text-white tracking-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Горячее в Новосибирске сейчас
              </h2>
              <span className="px-2 py-0.5 rounded bg-[#222] border border-[#333] text-xs font-bold text-[#FF9000]">
                {filteredItems.length} ролик(ов)
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs overflow-x-auto no-scrollbar">
              <SlidersHorizontal className="w-4 h-4 text-zinc-400 shrink-0" />
              <span className="text-zinc-400 font-semibold hidden sm:inline">Сортировка:</span>
              {(
                [
                  { id: 'hot', label: '🔥 В тренде' },
                  { id: 'rating', label: '👍 Топ рейтинг' },
                  { id: 'cheap', label: '💸 Дешевле' },
                  { id: 'expensive', label: '💎 Дороже' },
                ] as { id: SortMode; label: string }[]
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSortMode(s.id)}
                  className={`px-3 py-1.5 rounded-md font-bold whitespace-nowrap transition cursor-pointer ${
                    sortMode === s.id
                      ? 'bg-[#FF9000] text-black'
                      : 'bg-[#1b1b1b] hover:bg-[#262626] text-zinc-300 border border-[#2e2e2e]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Category Pills (Classic PH Tags) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border transition cursor-pointer ${
                    active
                      ? 'bg-[#FF9000] text-black border-[#FF9000] shadow-[0_0_15px_rgba(255,144,0,0.35)]'
                      : 'bg-[#1a1a1a] hover:bg-[#262626] text-zinc-200 border-[#2f2f2f]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      active ? 'bg-black/20 text-black' : 'bg-black/50 text-zinc-400'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Empty State if Search Doesn't Match */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-[#141414] border border-[#2b2b2b] p-8 sm:p-12 text-center space-y-4">
              <div className="text-4xl">🔍</div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                По запросу «{searchQuery || selectedBrand}» в превью не нашлось, но на складе может
                быть!
              </h3>
              <p className="text-sm text-zinc-400 max-w-xl mx-auto">
                На этой витрине показаны свежие завозы и хиты, а на нашем складе на Игарской, 64 к3
                сотни мелких и крупных деталей. Проверьте полную базу Bazon или напишите менеджеру!
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-lg bg-[#252525] hover:bg-[#323232] text-white font-bold text-sm cursor-pointer transition"
                >
                  Сбросить фильтры
                </button>
                <a
                  href={COMPANY_INFO.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm transition"
                >
                  Искать на CarHub54.ru
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-sm transition"
                >
                  Спросить в Telegram
                </a>
              </div>
            </div>
          ) : (
            /* Authentic PH 4-Column Video Thumbnail Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="group cursor-pointer flex flex-col"
                >
                  {/* 16:9 Video Thumbnail Frame */}
                  <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-[#181818] border border-[#262626] group-hover:border-[#FF9000] transition-colors">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Subtle dark gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

                    {/* Top-Left Category/Promo Tag */}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[#FF9000] border border-[#FF9000]/40 text-[10px] font-extrabold tracking-wide">
                      {item.topBadge}
                    </span>

                    {/* Top-Right Classic PH Quality Tag (4K / HD / VIP) */}
                    <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#FF9000] text-black text-[10px] font-black leading-none">
                      {item.qualityBadge}
                    </span>

                    {/* Hover Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      <div className="w-12 h-12 rounded-full bg-[#FF9000]/95 text-black flex items-center justify-center shadow-[0_0_25px_rgba(255,144,0,0.65)]">
                        <Play className="w-6 h-6 fill-black ml-0.5" />
                      </div>
                    </div>

                    {/* Bottom-Left Price Tag */}
                    <div className="absolute bottom-2 left-2 flex items-baseline gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-black/90 text-white font-black text-xs sm:text-sm border border-white/15 group-hover:text-[#FF9000] transition-colors">
                        {item.priceLabel}
                      </span>
                      {item.oldPrice && (
                        <span className="text-[11px] text-zinc-400 line-through font-semibold drop-shadow">
                          {item.oldPrice}
                        </span>
                      )}
                    </div>

                    {/* Bottom-Right Duration / Mileage Badge */}
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/90 text-zinc-100 font-mono text-[11px] font-bold">
                      {item.durationBadge}
                    </span>

                    {/* Animated PH Orange Scrub Bar at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-zinc-800">
                      <div className="h-full w-0 bg-[#FF9000] ph-scrub-bar" />
                    </div>
                  </div>

                  {/* Below Thumbnail PH Metadata */}
                  <div className="pt-2.5 flex flex-col gap-1">
                    {/* Verified Channel / Car Line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1 truncate font-semibold text-zinc-300">
                        {item.brand} {item.model} ({item.year})
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9000] fill-[#FF9000] stroke-black shrink-0" />
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                        {item.itemCode}
                      </span>
                    </div>

                    {/* Video Title */}
                    <h3 className="text-[13.5px] sm:text-sm font-bold text-zinc-100 group-hover:text-[#FF9000] leading-snug line-clamp-2 transition-colors">
                      {item.title}
                    </h3>

                    {/* Views & Rating Row */}
                    <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-0.5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-zinc-500" />
                          {item.views}
                        </span>
                        <span className="inline-flex items-center gap-1 text-zinc-300 font-semibold">
                          <ThumbsUp className="w-3 h-3 text-[#FF9000]" />
                          {item.rating}%
                        </span>
                      </div>
                      <span className="text-zinc-500 truncate">{item.postedAgo}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Full Warehouse Catalog CTA Bar */}
          <div className="rounded-xl bg-[#161616] border border-[#2b2b2b] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-sm sm:text-base font-extrabold text-white">
                Ищете конкретный датчик, проводку, четверть кузова или редкий блок управления?
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">
                Вся актуальная база с фотографиями и OEM-номерами обновляется ежедневно на{' '}
                <span className="text-[#FF9000] font-semibold">CarHub54.ru</span>
              </div>
            </div>
            <a
              href={COMPANY_INFO.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm shrink-0 transition"
            >
              Перейти в полный каталог
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Subscriber Discounts & 4 NFC/QR Plaques (From Image 5) */}
        <QrSocialSection
          externalShareOpen={shareSiteModalOpen}
          onCloseExternalShare={() => setShareSiteModalOpen(false)}
        />

        {/* PH-Style Customer Comments & 2GIS / Yandex Reviews */}
        <HubReviewsSection />

        {/* CarHub Casting — Urgent Car Buyout */}
        <CastingBuyoutSection />

        {/* Official Warranty, Delivery & Return Rules (From Image 6) */}
        <WarrantySection />

        {/* Contacts & Map (Игарская, 64 к3) */}
        <ContactsMapSection />
      </main>

      {/* PH-Style Dark Footer */}
      <footer className="mt-14 bg-[#0b0b0b] border-t border-[#222222] text-zinc-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <CarHubLogo size="md" />
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md pt-1">
                Авторазбор, скупка автомобилей и продажа проверенных б/у и контрактных автозапчастей
                в Новосибирске. Честное описание, маркировка, гарантия на установку и отправка ТК по
                всей России.
              </p>
              <div className="text-xs text-zinc-500">
                18+ Дизайн выполнен в юмористических целях — мы раздеваем исключительно автомобили!
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
              <div className="font-extrabold text-white uppercase tracking-wider text-xs">
                Разделы хаба
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href={COMPANY_INFO.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF9000] transition"
                  >
                    Каталог запчастей (CarHub54.ru) ↗
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('discounts', 'discounts')}
                    className="hover:text-[#FF9000] transition cursor-pointer"
                  >
                    Персональные скидки и QR
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('buyout', 'buyout')}
                    className="hover:text-[#FF9000] transition cursor-pointer"
                  >
                    Срочный выкуп авто в разбор
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('warranty', 'warranty')}
                    className="hover:text-[#FF9000] transition cursor-pointer"
                  >
                    Гарантия и возврат товара
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
              <div className="font-extrabold text-white uppercase tracking-wider text-xs">
                Связь с гаражом 54
              </div>
              <div className="text-white font-bold">г. Новосибирск, {COMPANY_INFO.address}</div>
              <div>
                Тел.:{' '}
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="text-[#FF9000] font-extrabold hover:underline"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div>{COMPANY_INFO.hours} (по предварительному звонку)</div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={COMPANY_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded bg-[#1a1a1a] hover:bg-[#FF9000] text-zinc-200 hover:text-black font-bold text-xs border border-[#2d2d2d] transition"
                >
                  Telegram @CAR_HUB54
                </a>
                <a
                  href={COMPANY_INFO.maxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded bg-[#1a1a1a] hover:bg-[#FF9000] text-zinc-200 hover:text-black font-bold text-xs border border-[#2d2d2d] transition"
                >
                  MAX Канал
                </a>
                <a
                  href={COMPANY_INFO.dgisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded bg-[#1a1a1a] hover:bg-[#FF9000] text-zinc-200 hover:text-black font-bold text-xs border border-[#2d2d2d] transition"
                >
                  2ГИС 4.9 ★
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#1c1c1c] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
            <div>© {new Date().getFullYear()} CarHub54 (CarHubNsk). Все запчасти помечены.</div>
            <div>Новосибирск • ул. Игарская, 64 к3 • Регион 54</div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar for Thumb-Friendly QR / Bio Visitors */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#121212]/95 backdrop-blur-md border-t border-[#2c2c2c] px-2 py-2 grid grid-cols-4 gap-1.5">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-[#FF9000] text-black font-extrabold text-[10px]"
        >
          <PhoneCall className="w-4 h-4 mb-0.5" />
          Позвонить
        </a>
        <a
          href={COMPANY_INFO.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-[#1d1d1d] text-sky-400 font-bold text-[10px] border border-[#2e2e2e]"
        >
          <Send className="w-4 h-4 mb-0.5" />
          Telegram
        </a>
        <a
          href={COMPANY_INFO.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-[#1d1d1d] text-white font-bold text-[10px] border border-[#2e2e2e]"
        >
          <Wrench className="w-4 h-4 mb-0.5 text-[#FF9000]" />
          Склад 54
        </a>
        <button
          type="button"
          onClick={() => scrollToSection('discounts', 'discounts')}
          className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-[#1d1d1d] text-[#FF9000] font-bold text-[10px] border border-[#2e2e2e] cursor-pointer"
        >
          <QrCode className="w-4 h-4 mb-0.5" />
          Скидка QR
        </button>
      </div>
    </div>
  );
}

export default App;
