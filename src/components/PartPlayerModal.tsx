import React, { useState } from 'react';
import {
  X,
  Play,
  ThumbsUp,
  Share2,
  CheckCircle2,
  PhoneCall,
  Send,
  ExternalLink,
  ShieldCheck,
  Copy,
  Check,
  Volume2,
  Maximize2,
} from 'lucide-react';
import { COMPANY_INFO, HubItem } from '../data/catalogData';
import { safeCopyText } from '../utils/safeBrowser';

interface PartPlayerModalProps {
  item: HubItem | null;
  onClose: () => void;
  onNavigateToBuyout: () => void;
}

export const PartPlayerModal: React.FC<PartPlayerModalProps> = ({
  item,
  onClose,
  onNavigateToBuyout,
}) => {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const inquiryText = `Здравствуйте! Интересует с сайта CarHub54: ${item.brand} ${item.model} (${item.year}, ${item.engine}) — ${item.title} [${item.itemCode}]`;

  const handleCopyInquiry = () => {
    safeCopyText(inquiryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#141414] border border-[#2c2c2c] rounded-xl overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.9)] my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0a0a0a] border-b border-[#242424]">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
            <span className="px-2 py-0.5 rounded bg-[#FF9000] text-black font-black">
              {item.qualityBadge}
            </span>
            <span className="truncate">CARHUB54 GARAGE PLAYER • {item.itemCode}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md bg-[#222] hover:bg-[#FF9000] text-zinc-300 hover:text-black transition cursor-pointer"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {/* Simulated PH Video Player Frame */}
          <div className="relative aspect-video sm:max-h-[380px] w-full bg-black overflow-hidden group">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />

            {/* Top Overlays */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded bg-black/80 border border-[#FF9000]/50 text-[#FF9000] text-xs font-extrabold">
                {item.topBadge}
              </span>
              <span className="px-2.5 py-1 rounded bg-emerald-500/90 text-black text-xs font-extrabold">
                В НАЛИЧИИ • НОВОСИБИРСК
              </span>
            </div>

            {/* Center Play / Action Badge */}
            <a
              href={item.catalogUrl === '#buyout' ? undefined : item.catalogUrl}
              target={item.catalogUrl === '#buyout' ? undefined : '_blank'}
              rel="noopener noreferrer"
              onClick={(e) => {
                if (item.catalogUrl === '#buyout') {
                  e.preventDefault();
                  onClose();
                  onNavigateToBuyout();
                }
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 cursor-pointer"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF9000]/95 group-hover:scale-110 transition flex items-center justify-center shadow-[0_0_35px_rgba(255,144,0,0.6)]">
                <Play className="w-8 h-8 sm:w-9 sm:h-9 text-black fill-black ml-1" />
              </div>
              <span className="px-3 py-1 rounded-full bg-black/85 text-white text-xs font-bold border border-white/15">
                {item.catalogUrl === '#buyout'
                  ? 'Перейти к оценке вашего авто'
                  : 'Открыть карточку / фото без цензуры'}
              </span>
            </a>

            {/* Fake PH Video Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 px-4 pb-2.5 pt-6 bg-gradient-to-t from-black to-transparent">
              {/* Orange Progress Bar */}
              <div className="w-full h-1 bg-zinc-700 rounded-full mb-2.5 overflow-hidden">
                <div className="w-2/3 h-full bg-[#FF9000] relative" />
              </div>
              <div className="flex items-center justify-between text-xs text-zinc-300 font-mono">
                <div className="flex items-center gap-3">
                  <Play className="w-4 h-4 text-[#FF9000] fill-[#FF9000]" />
                  <Volume2 className="w-4 h-4 text-zinc-300" />
                  <span>00:54 / {item.durationBadge}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#FF9000] font-bold">{item.qualityBadge} 60FPS</span>
                  <Maximize2 className="w-4 h-4 text-zinc-300" />
                </div>
              </div>
            </div>
          </div>

          {/* Watch Page Details */}
          <div className="p-4 sm:p-6 space-y-5">
            {/* Title + Price */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#262626] pb-4">
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {item.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                  <span>👁 {item.views} просмотров</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-semibold">
                    👍 {liked ? Math.min(100, item.rating + 1) : item.rating}% одобряют
                  </span>
                  <span>•</span>
                  <span>{item.postedAgo}</span>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-center md:items-end justify-between bg-[#1d1d1d] px-4 py-2.5 rounded-lg border border-[#303030] shrink-0">
                {item.oldPrice && (
                  <span className="text-xs text-zinc-500 line-through">{item.oldPrice}</span>
                )}
                <span className="text-xl sm:text-2xl font-black text-[#FF9000]">
                  {item.priceLabel}
                </span>
                <span className="text-[11px] text-zinc-400">Скидка подписчикам!</span>
              </div>
            </div>

            {/* Channel & Interactive PH Buttons Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#FF9000] text-black font-black flex items-center justify-center text-sm shrink-0">
                  CH54
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-white text-sm">
                    CarHub54 Official
                    <CheckCircle2 className="w-4 h-4 text-[#FF9000] fill-[#FF9000] stroke-black" />
                  </div>
                  <div className="text-xs text-zinc-400">
                    г. Новосибирск, {COMPANY_INFO.address}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLiked(!liked)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold border transition cursor-pointer ${
                    liked
                      ? 'bg-[#FF9000] text-black border-[#FF9000]'
                      : 'bg-[#222] text-zinc-200 border-[#333] hover:border-[#FF9000]'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {liked ? 'Огонь!' : 'Нравится'}
                </button>

                <button
                  type="button"
                  onClick={handleCopyInquiry}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold bg-[#222] hover:bg-[#2b2b2b] text-zinc-200 border border-[#333] transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Запрос скопирован!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#FF9000]" />
                      Скопировать запрос
                    </>
                  )}
                </button>

                <a
                  href={COMPANY_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-extrabold bg-[#FF9000]/15 text-[#FF9000] border border-[#FF9000]/40 hover:bg-[#FF9000] hover:text-black transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Подписаться (-% скидка)
                </a>
              </div>
            </div>

            {/* Description & Technical Specs */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-3 bg-[#1b1b1b] rounded-lg p-4 border border-[#282828] space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF9000]">
                  Описание без цензуры
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">{item.description}</p>
                <div className="pt-2 flex items-start gap-2 text-xs text-zinc-400 border-t border-[#2a2a2a]">
                  <ShieldCheck className="w-4 h-4 text-[#FF9000] shrink-0 mt-0.5" />
                  <span>
                    Гарантия на проверку: <strong className="text-white">7 дней</strong> на ДВС и
                    КПП, <strong className="text-white">3 дня</strong> на остальные запчасти (при
                    отправке ТК — со дня получения!).
                  </span>
                </div>
              </div>

              <div className="md:col-span-2 bg-[#1b1b1b] rounded-lg p-4 border border-[#282828] text-xs space-y-2">
                <div className="font-extrabold uppercase tracking-wider text-zinc-400 mb-2">
                  Параметры донора
                </div>
                <div className="flex justify-between py-1 border-b border-[#262626]">
                  <span className="text-zinc-400">Марка:</span>
                  <span className="font-bold text-white">{item.brand}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#262626]">
                  <span className="text-zinc-400">Модель:</span>
                  <span className="font-bold text-white">{item.model}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#262626]">
                  <span className="text-zinc-400">Год выпуска:</span>
                  <span className="font-bold text-white">{item.year}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#262626]">
                  <span className="text-zinc-400">Двигатель / КПП:</span>
                  <span className="font-bold text-[#FF9000]">{item.engine}</span>
                </div>
                {item.oem && (
                  <div className="flex justify-between py-1 border-b border-[#262626]">
                    <span className="text-zinc-400">OEM номер:</span>
                    <span className="font-mono font-bold text-white">{item.oem}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">Код позиции:</span>
                  <span className="font-mono text-zinc-300">{item.itemCode}</span>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
              <a
                href={COMPANY_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopyInquiry}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm transition"
              >
                <Send className="w-4 h-4" />
                Спросить в Telegram
              </a>

              <a
                href={COMPANY_INFO.maxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-95 text-white font-extrabold text-sm transition"
              >
                💬 Написать в MAX
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#242424] hover:bg-[#303030] border border-[#3a3a3a] text-white font-bold text-sm transition"
              >
                <PhoneCall className="w-4 h-4 text-[#FF9000]" />
                {COMPANY_INFO.phoneDisplay}
              </a>

              <a
                href={item.catalogUrl === '#buyout' ? COMPANY_INFO.siteUrl : item.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1d1d1d] hover:bg-[#282828] border border-[#333] text-zinc-200 font-bold text-sm transition"
              >
                <ExternalLink className="w-4 h-4 text-[#FF9000]" />
                База CarHub54.ru
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
