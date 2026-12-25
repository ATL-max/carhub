import React, { useState } from 'react';
import { ShieldAlert, Flame } from 'lucide-react';
import { CarHubLogo } from './CarHubLogo';

interface AgeGateModalProps {
  isOpen: boolean;
  onConfirm: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ isOpen, onConfirm }) => {
  const [funnyNotice, setFunnyNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleUnderageClick = () => {
    if (!funnyNotice) {
      setFunnyNotice(
        '«Только спросить» можно в нашем Telegram @CAR_HUB54 (ещё и скидку дадим 😉). Ладно, жми ещё раз — пускаем!'
      );
    } else {
      onConfirm();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-[#2a2a2a] rounded-xl p-6 sm:p-9 text-center shadow-[0_0_60px_rgba(255,144,0,0.18)]">
        {/* Subtle orange top bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF9000] rounded-t-xl" />

        {/* Logo */}
        <div className="flex justify-center mb-5">
          <CarHubLogo size="lg" />
        </div>

        {/* 18+ Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1f1f1f] border border-[#333] text-xs font-bold text-[#FF9000] mb-4">
          <ShieldAlert className="w-3.5 h-3.5" />
          СТС-КОНТРОЛЬ • СТРОГО 18+ • РЕГИОН 54
        </div>

        <h2
          id="age-gate-title"
          className="text-2xl sm:text-3xl font-black text-white mb-3 tracking-tight"
        >
          Вам уже есть 18 лет?
        </h2>

        <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed mb-6">
          Внимание! Сайт <strong className="text-white">CarHub54</strong> содержит откровенные кадры{' '}
          <span className="text-[#FF9000] font-semibold">
            полного раздевания автомобилей до голого кузова
          </span>
          , жесткого авторазбора без цензуры, живые контрактные моторы и неприлично приятные скидки
          для подписчиков в Новосибирске.
        </p>

        {funnyNotice && (
          <div className="mb-5 p-3 rounded-lg bg-[#FF9000]/15 border border-[#FF9000]/40 text-xs sm:text-sm text-[#FF9000] font-medium">
            {funnyNotice}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#FF9000] hover:bg-[#ffa329] active:scale-[0.99] text-black font-extrabold text-sm sm:text-base transition cursor-pointer shadow-[0_4px_20px_rgba(255,144,0,0.35)]"
          >
            <Flame className="w-5 h-5 fill-black" />
            Мне есть 18 — Войти в гараж
          </button>

          <button
            type="button"
            onClick={handleUnderageClick}
            className="sm:w-auto px-5 py-3.5 rounded-md bg-[#1f1f1f] hover:bg-[#2a2a2a] border border-[#383838] text-zinc-300 hover:text-white font-semibold text-sm transition cursor-pointer"
          >
            Мне только спросить
          </button>
        </div>

        <p className="mt-5 text-[11px] text-zinc-500">
          г. Новосибирск, ул. Игарская, 64 к3 • ПН–ВС 10:00–19:00 (по предварительному звонку)
        </p>
      </div>
    </div>
  );
};
