import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowDown,
  ExternalLink,
  Maximize2,
  Star,
  Wifi,
  X,
  Check,
  Copy,
  Gift,
  Share2,
  MonitorSmartphone,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalogData';
import { safeCopyText, safeGetShareUrl } from '../utils/safeBrowser';
import { CarHubLogo } from './CarHubLogo';

interface QrCardItem {
  id: 'yandex' | 'dgis' | 'telegram' | 'max';
  badgeTop: string;
  badgeAccent: string;
  brandTitle: string;
  handleText: string;
  handleOrSub: string;
  url: string;
  ctaLabel: string;
  stars?: boolean;
}

const QR_CARDS: QrCardItem[] = [
  {
    id: 'yandex',
    badgeTop: 'ОСТАВЬТЕ',
    badgeAccent: 'ОТЗЫВ',
    brandTitle: 'Яндекс Карты',
    handleText: 'CarHub54 • Игарская, 64 к3',
    handleOrSub: 'Оцените наш сервис и запчасти в Яндекс Картах',
    url: COMPANY_INFO.yandexMapsUrl,
    ctaLabel: 'Отзыв в Яндекс Картах',
    stars: true,
  },
  {
    id: 'dgis',
    badgeTop: 'ОСТАВЬТЕ',
    badgeAccent: 'ОТЗЫВ',
    brandTitle: '2ГИС',
    handleText: `Рейтинг ${COMPANY_INFO.dgisRating} ★ (${COMPANY_INFO.dgisVotes})`,
    handleOrSub: `Рейтинг ${COMPANY_INFO.dgisRating} ★ • Игарская улица, 64 к3`,
    url: COMPANY_INFO.dgisReviewUrl,
    ctaLabel: 'Отзыв в 2ГИС',
    stars: true,
  },
  {
    id: 'telegram',
    badgeTop: 'ВСТУПАЙ',
    badgeAccent: 'В ГРУППУ',
    brandTitle: 'Телеграм',
    handleText: '@CAR_HUB54',
    handleOrSub: '@CAR_HUB54 • Скидки и свежий разбор',
    url: COMPANY_INFO.telegramUrl,
    ctaLabel: 'Открыть @CAR_HUB54',
  },
  {
    id: 'max',
    badgeTop: 'ПОДПИШИСЬ',
    badgeAccent: 'НА КАНАЛ',
    brandTitle: 'макс',
    handleText: 'channel_carhub54',
    handleOrSub: 'channel_carhub54 • Лента разбора CarHub54',
    url: COMPANY_INFO.maxUrl,
    ctaLabel: 'Подписаться в MAX',
  },
];

interface QrSocialSectionProps {
  externalShareOpen?: boolean;
  onCloseExternalShare?: () => void;
}

export const QrSocialSection: React.FC<QrSocialSectionProps> = ({
  externalShareOpen = false,
  onCloseExternalShare,
}) => {
  const [zoomedCard, setZoomedCard] = useState<QrCardItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [siteShareOpen, setSiteShareOpen] = useState(false);
  const [currentSiteUrl, setCurrentSiteUrl] = useState(COMPANY_INFO.siteUrl);

  useEffect(() => {
    setCurrentSiteUrl(safeGetShareUrl(COMPANY_INFO.siteUrl));
  }, []);

  const isShareModalVisible = siteShareOpen || externalShareOpen;

  const closeShareModal = () => {
    setSiteShareOpen(false);
    onCloseExternalShare?.();
  };

  const handleCopyLink = (id: string, url: string) => {
    safeCopyText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="discounts" className="scroll-mt-28">
      <div className="rounded-2xl overflow-hidden bg-[#161616] border border-[#2c2c2c] shadow-[0_10px_50px_rgba(0,0,0,0.65)]">
        {/* Top VIP Poster Header matching Image 5 */}
        <div className="bg-[#0b0b0b] px-4 sm:px-8 pt-7 pb-5 text-center border-b-4 border-[#FF9000] relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9000]/15 border border-[#FF9000]/40 text-[#FF9000] text-xs font-extrabold uppercase tracking-wider mb-3">
            <Gift className="w-3.5 h-3.5" />
            Клуб привилегий CarHub 54
          </div>
          <h2
            className="text-2xl sm:text-4xl font-black italic tracking-wide text-white uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            УВАЖАЕМЫЕ ПОКУПАТЕЛИ!
          </h2>
        </div>

        {/* Bold Orange-Bordered Discount Callout */}
        <div className="bg-[#242424] px-4 sm:px-8 py-5 text-center border-b-4 border-[#FF9000]">
          <p
            className="text-lg sm:text-2xl md:text-[26px] font-black text-white uppercase leading-tight tracking-tight max-w-4xl mx-auto"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            ДЛЯ ПОДПИСЧИКОВ В НАШИХ КАНАЛАХ ДЕЙСТВУЮТ{' '}
            <span className="text-[#FF9000] underline decoration-2 underline-offset-4">
              ПЕРСОНАЛЬНЫЕ СКИДКИ!!!
            </span>
          </p>
        </div>

        {/* Subtext + Industrial Orange Crosshatch Mesh + Arrow */}
        <div className="px-4 sm:px-8 pt-5 pb-6 bg-[#181818]">
          <p className="text-center text-sm sm:text-lg text-[#FF9000] font-semibold max-w-2xl mx-auto mb-4">
            Подписаться на них, а также оставить отзыв можно по ссылкам и QR-кодам ниже
          </p>

          <div className="flex items-center gap-3 sm:gap-5 max-w-4xl mx-auto mb-7">
            <div className="flex-1 h-7 rounded carhub-mesh border border-[#FF9000]/40 opacity-90" />
            <div className="w-11 h-11 rounded-full bg-[#FF9000] text-black flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(255,144,0,0.5)]">
              <ArrowDown className="w-6 h-6 stroke-[3]" />
            </div>
            <div className="flex-1 h-7 rounded carhub-mesh border border-[#FF9000]/40 opacity-90" />
          </div>

          {/* 4 Signature NFC / QR Plaques Grid (Exact Brand Plaques from Poster) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {QR_CARDS.map((card) => {
              const isTelegram = card.id === 'telegram';
              const isMax = card.id === 'max';
              const isDgis = card.id === 'dgis';
              const isYandex = card.id === 'yandex';

              return (
                <div
                  key={card.id}
                  className={`relative rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 border-2 ${
                    isTelegram
                      ? 'bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] text-white border-[#38bdf8] shadow-[0_8px_30px_rgba(14,165,233,0.25)]'
                      : isMax
                        ? 'bg-gradient-to-br from-[#0099ff] via-[#1e3a8a] to-[#1e1b4b] text-white border-[#38bdf8]/70 shadow-[0_8px_30px_rgba(79,70,229,0.3)]'
                        : isDgis
                          ? 'bg-gradient-to-br from-[#f2fbe5] via-[#ffffff] to-[#e4f7ea] text-zinc-900 border-emerald-500/50'
                          : 'bg-gradient-to-br from-[#f3f4f6] via-[#ffffff] to-[#e5e7eb] text-zinc-900 border-zinc-300'
                  }`}
                >
                  {/* Top Title & Brand */}
                  <div>
                    {isMax ? (
                      <>
                        {/* MAX Plaque Layout matching Image 9 */}
                        <div className="flex items-center justify-center gap-2.5 pt-2 pb-3">
                          <span className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#38bdf8] via-[#6366f1] to-[#c026d3] flex items-center justify-center shadow-md shrink-0">
                            <span className="w-4 h-4 rounded-full bg-[#1e1b4b]" />
                          </span>
                          <span
                            className="text-3xl font-black tracking-tight text-white lowercase"
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                          >
                            макс
                          </span>
                        </div>
                        <div className="text-center text-sm sm:text-[15px] font-extrabold text-white pb-2.5 border-b-2 border-[#38bdf8]/60 mb-3">
                          подпишись на канал
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-center leading-none mb-2.5">
                          <div
                            className={`text-xl sm:text-2xl font-black tracking-tight uppercase ${
                              isTelegram ? 'text-white' : 'text-zinc-900'
                            }`}
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                          >
                            {card.badgeTop}
                          </div>
                          <div
                            className="text-xl sm:text-2xl font-black tracking-tight uppercase mt-0.5"
                            style={{
                              fontFamily: "'Montserrat', sans-serif",
                              color: isTelegram
                                ? '#7dd3fc'
                                : isDgis
                                  ? '#00923f'
                                  : '#ff3b30',
                            }}
                          >
                            {card.badgeAccent}
                          </div>
                        </div>

                        {/* Platform Logo Row */}
                        <div
                          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl mb-2 ${
                            isTelegram
                              ? 'border-b-2 border-sky-300/60 rounded-none pb-3 mb-3'
                              : 'bg-zinc-900/5'
                          }`}
                        >
                          {isTelegram && (
                            <span className="w-8 h-8 rounded-full bg-[#0284c7] border-2 border-white text-white flex items-center justify-center font-black text-sm shrink-0 shadow">
                              ✈
                            </span>
                          )}
                          {isDgis && (
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-b from-[#ffb800] via-[#19aa1e] to-[#7ed321] text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                              <span className="w-4 h-4 rounded-full bg-[#007aff] inline-block border border-white" />
                            </span>
                          )}
                          {isYandex && (
                            <span className="w-7 h-7 rounded-full bg-[#fc3f1d] text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block" />
                            </span>
                          )}
                          <span
                            className={`text-lg sm:text-xl font-black tracking-tight ${
                              isTelegram ? 'text-white' : 'text-zinc-900'
                            }`}
                          >
                            {card.brandTitle}
                          </span>
                        </div>
                      </>
                    )}

                    {/* 5 Stars for Map Reviews or Handle for Messengers */}
                    {card.stars ? (
                      <div className="flex items-center justify-center gap-1.5 mb-3">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-5 h-5 ${
                              isDgis
                                ? 'fill-[#00923f] text-[#facc15] stroke-[2]'
                                : 'fill-[#facc15] text-zinc-800 stroke-[1.6]'
                            }`}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center text-xs font-extrabold tracking-wide opacity-95 mb-2.5">
                        {card.handleText}
                      </div>
                    )}
                  </div>

                  {/* Authentic "Приложите телефон | ((())) NFC" + Scannable QR Row */}
                  <div className="flex items-center justify-between gap-2.5 pt-1">
                    <div className="flex flex-col justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <div
                          className={`text-[11px] font-extrabold leading-tight text-right pr-2 border-r ${
                            isTelegram || isMax
                              ? 'text-white border-white/50'
                              : 'text-zinc-800 border-zinc-400'
                          }`}
                        >
                          Приложите
                          <br />
                          телефон
                        </div>
                        <div
                          className={`w-10 h-10 rounded-full border-2 flex flex-col items-center justify-center shrink-0 ${
                            isTelegram || isMax ? 'border-white/80' : 'border-zinc-800'
                          }`}
                          title="Приложите телефон или наведите камеру"
                        >
                          <Wifi className="w-4 h-4 rotate-90" />
                          <span className="text-[7px] font-black leading-none mt-0.5">NFC</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setZoomedCard(card)}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-bold cursor-pointer transition ${
                            isTelegram || isMax
                              ? 'bg-black/25 hover:bg-black/45 text-white'
                              : 'bg-zinc-900/10 hover:bg-zinc-900/20 text-zinc-900'
                          }`}
                          title="Развернуть QR-код на весь экран"
                        >
                          <Maximize2 className="w-3 h-3" />
                          Увеличить
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyLink(card.id, card.url)}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-bold cursor-pointer transition ${
                            isTelegram || isMax
                              ? 'bg-black/25 hover:bg-black/45 text-white'
                              : 'bg-zinc-900/10 hover:bg-zinc-900/20 text-zinc-900'
                          }`}
                          title="Скопировать ссылку"
                        >
                          {copiedId === card.id ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Crisp Vector QR with Centered Logo Overlay (Level H) */}
                    <button
                      type="button"
                      onClick={() => setZoomedCard(card)}
                      className="relative p-2 bg-white rounded-xl shadow-md hover:scale-105 transition cursor-pointer shrink-0"
                      title="Нажмите, чтобы открыть большой QR-код"
                    >
                      <QRCodeSVG
                        value={card.url}
                        size={94}
                        bgColor="#FFFFFF"
                        fgColor="#000000"
                        level="H"
                      />
                      {isTelegram && (
                        <span className="absolute inset-0 m-auto w-5 h-5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center border border-white pointer-events-none">
                          ✈
                        </span>
                      )}
                      {isMax && (
                        <span className="absolute inset-0 m-auto w-5 h-5 rounded-full bg-black flex items-center justify-center border border-white pointer-events-none">
                          <span className="w-2 h-2 rounded-full bg-white" />
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Direct 1-Click CTA Button */}
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-extrabold text-xs sm:text-sm bg-black/90 hover:bg-black text-[#FF9000] transition shadow"
                  >
                    {card.ctaLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Share This GitHub Hub Page Bar */}
          <div className="mt-6 pt-5 border-t border-[#292929] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-[#FF9000]/15 border border-[#FF9000]/40 text-[#FF9000] items-center justify-center shrink-0">
                <MonitorSmartphone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white">
                  Хотите сохранить визитку CarHub54 или скинуть другу?
                </div>
                <div className="text-xs text-zinc-400">
                  Откройте единый QR-код этой страницы или скопируйте ссылку для отправки в мессенджер
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setSiteShareOpen(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-xs sm:text-sm transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                QR-визитка этого сайта
              </button>
              <button
                type="button"
                onClick={() => handleCopyLink('site-url', currentSiteUrl)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#242424] hover:bg-[#303030] border border-[#3a3a3a] text-zinc-200 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                {copiedId === 'site-url' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Скопировано
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#FF9000]" />
                    Ссылка
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen QR Zoom Modal (Matching Uploaded Images 1, 2, 4, 8) */}
      {zoomedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-md"
          onClick={() => setZoomedCard(null)}
        >
          <div
            className={`relative w-full max-w-sm rounded-3xl p-6 text-center shadow-[0_0_70px_rgba(255,144,0,0.28)] border ${
              zoomedCard.id === 'max'
                ? 'bg-[#0c0d14] border-indigo-500/40'
                : 'bg-[#141414] border-[#333]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedCard(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#242424] hover:bg-[#FF9000] text-zinc-300 hover:text-black transition cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Brand-accurate card header */}
            <div className="flex justify-center mb-3">
              <CarHubLogo size="sm" showSubtitle={false} />
            </div>

            <div className="text-xl font-black text-white">{zoomedCard.brandTitle}</div>
            <div className="text-xs text-zinc-400 mt-0.5 mb-5">{zoomedCard.handleOrSub}</div>

            {/* White Rounded QR Card matching Image 1 & Image 2 */}
            <div className="inline-flex flex-col items-center p-6 bg-white rounded-3xl shadow-2xl mb-5">
              <div className="relative">
                <QRCodeSVG
                  value={zoomedCard.url}
                  size={220}
                  bgColor="#FFFFFF"
                  fgColor={zoomedCard.id === 'max' ? '#3b28cc' : '#000000'}
                  level="H"
                />
                {zoomedCard.id === 'telegram' && (
                  <span className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-black text-white text-xl flex items-center justify-center border-4 border-white shadow">
                    ✈
                  </span>
                )}
                {zoomedCard.id === 'max' && (
                  <span className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-gradient-to-tr from-[#0099ff] to-[#9333ea] flex items-center justify-center border-4 border-white shadow">
                    <span className="w-4 h-4 rounded-full bg-white" />
                  </span>
                )}
              </div>
              <div className="mt-3 font-black text-lg tracking-tight text-black uppercase">
                {zoomedCard.handleText}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={zoomedCard.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm transition"
              >
                {zoomedCard.ctaLabel}
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-zinc-500">
                Наведите камеру телефона на QR-код для мгновенного перехода
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic GitHub Pages Website QR Business Card Modal */}
      {isShareModalVisible && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={closeShareModal}
        >
          <div
            className="relative w-full max-w-sm bg-[#121212] border border-[#FF9000]/50 rounded-3xl p-6 text-center shadow-[0_0_70px_rgba(255,144,0,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeShareModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#242424] hover:bg-[#FF9000] text-zinc-300 hover:text-black transition cursor-pointer"
              aria-label="Закрыть"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex justify-center mb-3">
              <CarHubLogo size="md" />
            </div>

            <div className="text-xs text-zinc-400 mb-4">
              Единая цифровая визитка авторазбора (Новосибирск, ул. Игарская, 64 к3)
            </div>

            <div className="inline-flex flex-col items-center p-5 bg-white rounded-3xl shadow-2xl mb-4">
              <QRCodeSVG
                value={currentSiteUrl}
                size={210}
                bgColor="#FFFFFF"
                fgColor="#000000"
                level="M"
              />
              <span className="mt-2.5 px-2.5 py-0.5 rounded bg-[#FF9000] text-black font-black text-xs">
                SCAN ME • 18+ GARAGE
              </span>
            </div>

            <div className="bg-[#1c1c1c] border border-[#2f2f2f] rounded-xl px-3 py-2 text-xs text-zinc-300 font-mono truncate mb-3">
              {currentSiteUrl}
            </div>

            <button
              type="button"
              onClick={() => handleCopyLink('modal-site-url', currentSiteUrl)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm transition cursor-pointer"
            >
              {copiedId === 'modal-site-url' ? (
                <>
                  <Check className="w-4 h-4" />
                  Ссылка скопирована!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Скопировать ссылку на сайт
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
