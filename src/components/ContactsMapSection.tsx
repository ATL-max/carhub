import React, { useState } from 'react';
import {
  MapPin,
  PhoneCall,
  Clock,
  Navigation,
  Copy,
  Check,
  Star,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalogData';
import { safeCopyText } from '../utils/safeBrowser';
import { CarHubLogo } from './CarHubLogo';

export const ContactsMapSection: React.FC = () => {
  const [copiedAddr, setCopiedAddr] = useState(false);

  const handleCopyAddress = () => {
    safeCopyText(`Новосибирск, ${COMPANY_INFO.address}`);
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 2000);
  };

  return (
    <section id="contacts" className="scroll-mt-28">
      <div className="rounded-2xl overflow-hidden bg-[#151515] border border-[#2b2b2b] grid grid-cols-1 lg:grid-cols-12 shadow-[0_10px_50px_rgba(0,0,0,0.65)]">
        {/* Left Contact Details */}
        <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-[#262626]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF9000]">
              <MapPin className="w-4 h-4" />
              Точка выдачи и бокс разбора
            </div>

            <h2
              className="text-2xl sm:text-3xl font-black text-white tracking-tight"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Как нас найти в Новосибирске
            </h2>

            {/* Address Block */}
            <div className="p-4 rounded-xl bg-[#1d1d1d] border border-[#2f2f2f] space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs text-zinc-400">Адрес склада:</div>
                  <div className="text-base sm:text-lg font-extrabold text-white">
                    г. Новосибирск, {COMPANY_INFO.address}
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">{COMPANY_INFO.landmark}</div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="p-2 rounded-lg bg-[#2a2a2a] hover:bg-[#FF9000] text-zinc-200 hover:text-black transition cursor-pointer shrink-0"
                  title="Скопировать адрес"
                >
                  {copiedAddr ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copiedAddr && (
                <div className="text-xs text-emerald-400 font-semibold">
                  Адрес скопирован в буфер обмена!
                </div>
              )}
            </div>

            {/* Phone + Pre-call Warning */}
            <div className="p-4 rounded-xl bg-[#1d1d1d] border border-[#2f2f2f] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-zinc-400">Телефон склада / выкупа:</div>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="text-xl sm:text-2xl font-black text-[#FF9000] hover:underline"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="w-11 h-11 rounded-xl bg-[#FF9000] hover:bg-[#ffa329] text-black flex items-center justify-center shrink-0 transition shadow-md"
                  aria-label="Позвонить"
                >
                  <PhoneCall className="w-5 h-5" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-zinc-300 pt-2 border-t border-[#2b2b2b]">
                <Clock className="w-4 h-4 text-[#FF9000] shrink-0" />
                <span>
                  График работы: <strong className="text-white">{COMPANY_INFO.hours}</strong>
                </span>
              </div>

              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FF9000]/15 border border-[#FF9000]/35 text-xs text-[#FF9000] font-bold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Внимание: работаем ПО ПРЕДВАРИТЕЛЬНОМУ ЗВОНКУ! Позвоните или напишите нам перед
                  выездом, чтобы мы подготовили деталь.
                </span>
              </div>
            </div>
          </div>

          {/* Route Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={COMPANY_INFO.dgisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#19aa1e] hover:bg-[#1ec024] text-white font-extrabold text-sm transition"
            >
              <Navigation className="w-4 h-4" />
              Маршрут в 2ГИС
            </a>

            <a
              href={COMPANY_INFO.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#fc3f1d] hover:bg-[#ff5233] text-white font-extrabold text-sm transition"
            >
              <Navigation className="w-4 h-4" />
              Яндекс Навигатор
            </a>
          </div>
        </div>

        {/* Right Interactive Stylized Dark 2GIS-inspired Map Card (Matching Image 3) */}
        <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] bg-[#1a1c1e] overflow-hidden flex items-center justify-center p-6">
          {/* Vector Architectural Street & Garage Grid inspired by Игарская 64 к3 map */}
          <svg
            viewBox="0 0 800 500"
            className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="800" height="500" fill="#18191b" />
            {/* Roads */}
            <path d="M0 95 L800 140" stroke="#2c2f36" strokeWidth="18" />
            <path d="M140 0 L130 500" stroke="#2c2f36" strokeWidth="22" />
            <path d="M135 280 L800 325" stroke="#343840" strokeWidth="14" />
            <path d="M460 30 L400 500" stroke="#262930" strokeWidth="12" />
            {/* Garage cooperative blocks (ГСК Север-5 / Волна) */}
            <g fill="#232529" stroke="#2f3238" strokeWidth="1.5">
              <rect x="180" y="60" width="28" height="90" rx="3" transform="rotate(14 180 60)" />
              <rect x="220" y="70" width="28" height="90" rx="3" transform="rotate(14 220 70)" />
              <rect x="260" y="80" width="28" height="90" rx="3" transform="rotate(14 260 80)" />
              <rect x="300" y="90" width="28" height="90" rx="3" transform="rotate(14 300 90)" />
              <rect x="480" y="150" width="220" height="28" rx="4" transform="rotate(8 480 150)" />
              <rect x="475" y="192" width="220" height="28" rx="4" transform="rotate(8 475 192)" />
              <rect x="470" y="234" width="220" height="28" rx="4" transform="rotate(8 470 234)" />
              <rect x="250" y="340" width="60" height="110" rx="5" />
              <rect x="440" y="350" width="55" height="120" rx="5" />
              <rect x="560" y="365" width="75" height="95" rx="5" />
            </g>
            {/* Subtle Map Labels */}
            <text x="610" y="55" fill="#6b7280" fontSize="13" fontWeight="600">
              ул. Мясниковой
            </text>
            <text x="235" y="52" fill="#6b7280" fontSize="12" fontStyle="italic">
              ГСК «Волна»
            </text>
            <text x="230" y="195" fill="#6b7280" fontSize="12" fontStyle="italic">
              ГСК «Север-5»
            </text>
            <text x="165" y="425" fill="#6b7280" fontSize="12">
              ул. Фадеева
            </text>
            <text x="580" y="308" fill="#9ca3af" fontSize="13" fontWeight="700">
              ул. Игарская, 64 к3
            </text>
          </svg>

          {/* Radial Glow */}
          <div className="pointer-events-none absolute w-80 h-80 rounded-full bg-[#FF9000]/15 blur-3xl" />

          {/* Centered Pin Overlay Card matching Image 3 */}
          <div className="relative z-10 max-w-md w-full bg-black/80 backdrop-blur-md border border-[#333] rounded-2xl p-6 text-center shadow-2xl space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                <span className="absolute inset-0 rounded-2xl bg-[#FF9000] blur-md opacity-40 animate-pulse" />
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-b from-[#FF9000] to-[#d97706] flex items-center justify-center text-black shadow-lg">
                  <MapPin className="w-8 h-8 stroke-[2.5]" />
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <CarHubLogo size="sm" showSubtitle={false} />
            </div>

            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white">
                Игарская улица, 64 к3
              </div>
              <div className="text-sm text-zinc-400 mt-0.5">
                Калининский район • Новосибирск (54 RUS)
              </div>
            </div>

            {/* 2GIS Rating Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1b1b] border border-[#333] text-xs font-bold text-white">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{COMPANY_INFO.dgisRating} в 2ГИС</span>
              <span className="text-zinc-500">•</span>
              <span className="text-zinc-300">{COMPANY_INFO.dgisVotes}</span>
            </div>

            <div className="pt-1 flex flex-wrap justify-center gap-2">
              <a
                href={COMPANY_INFO.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-xs transition"
              >
                Полный каталог на CarHub54.ru
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={COMPANY_INFO.dgisReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#222] hover:bg-[#2d2d2d] border border-[#383838] text-zinc-200 font-bold text-xs transition"
              >
                Читать отзывы (33)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
