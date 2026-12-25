import React, { useState } from 'react';
import {
  Camera,
  Banknote,
  Truck,
  FileCheck2,
  Flame,
  Send,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalogData';
import { safeCopyText } from '../utils/safeBrowser';

const CONDITION_OPTIONS = [
  { id: 'dtp', label: '💥 После жесткого ДТП' },
  { id: 'engine', label: '⚙️ Стучит ДВС / легла КПП' },
  { id: 'tired', label: '😮‍💨 Устала, сосёт бюджет' },
  { id: 'total', label: '💀 Тотал / Целиком на донора' },
];

export const CastingBuyoutSection: React.FC = () => {
  const [carModel, setCarModel] = useState('');
  const [condition, setCondition] = useState(CONDITION_OPTIONS[0].label);
  const [expectedPrice, setExpectedPrice] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const buildMessage = () => {
    return [
      '🔞 ЗАЯВКА НА ВЫКУП АВТО (CarHub54 Casting):',
      `🚗 Автомобиль: ${carModel || 'Не указан'}`,
      `🔧 Состояние: ${condition}`,
      `💰 Желаемая сумма: ${expectedPrice ? `${expectedPrice} ₽` : 'Жду вашу оценку'}`,
      `📞 Телефон владельца: ${phone || 'Напишу в чате'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildMessage();
    safeCopyText(msg);
    setSubmitted(true);
    try {
      window.open(COMPANY_INFO.telegramUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // ignore popup block
    }
  };

  return (
    <section id="buyout" className="scroll-mt-28">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#161616] via-[#111111] to-[#1c1306] border border-[#303030] p-5 sm:p-8 lg:p-10 shadow-[0_10px_50px_rgba(0,0,0,0.65)]">
        {/* Top-right decorative glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF9000]/15 blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Pitch Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FF9000] text-black font-black text-xs uppercase tracking-wider">
              <Camera className="w-4 h-4" />
              CARHUB CASTING • ВЫКУП АВТО 54
            </div>

            <h2
              className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Твоя бывшая ломается и просит слишком много денег?{' '}
              <span className="text-[#FF9000]">Приводи её к нам на кожаный диван!</span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Срочно выкупаем легковые автомобили и внедорожники в{' '}
              <strong className="text-white">Новосибирске и НСО</strong> в любом состоянии: битые
              после ДТП, с неисправным двигателем или АКПП, не на ходу, проблемные и под разбор.
              Оценим по фото за 10 минут без лишних прелюдий!
            </p>

            {/* 4 Perks Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/50 border border-[#2a2a2a]">
                <Banknote className="w-6 h-6 text-[#FF9000] shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-white text-sm">Деньги сразу на месте</div>
                  <div className="text-xs text-zinc-400">
                    Наличными или переводом на карту в день обращения
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/50 border border-[#2a2a2a]">
                <Truck className="w-6 h-6 text-[#FF9000] shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-white text-sm">Эвакуатор бесплатно</div>
                  <div className="text-xs text-zinc-400">
                    Сами погрузим и увезём авто из любой точки НСК и области
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/50 border border-[#2a2a2a]">
                <Camera className="w-6 h-6 text-[#FF9000] shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-white text-sm">Оценка по 4 фото</div>
                  <div className="text-xs text-zinc-400">
                    Скиньте кадры в Telegram или MAX — назовём честную цену
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-black/50 border border-[#2a2a2a]">
                <FileCheck2 className="w-6 h-6 text-[#FF9000] shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-white text-sm">Официальный ДКП</div>
                  <div className="text-xs text-zinc-400">
                    Чистое юридическое оформление без головной боли
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card ("Casting Application") */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="bg-[#0b0b0b] border border-[#2e2e2e] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#242424] pb-3">
                <div>
                  <div className="text-base font-black text-white">Анкета на быстрый выкуп</div>
                  <div className="text-xs text-zinc-400">
                    Ответ оценщика за 5–15 минут
                  </div>
                </div>
                <span className="px-2 py-1 rounded bg-[#FF9000]/15 text-[#FF9000] text-[11px] font-extrabold border border-[#FF9000]/30">
                  ONLINE 18+
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                  Марка, модель и год выпуска *
                </label>
                <input
                  type="text"
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Например: Kia Rio 2017, 1.6 АКПП"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#1a1a1a] border border-[#333] focus:border-[#FF9000] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                  В какой позе сейчас автомобиль?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CONDITION_OPTIONS.map((opt) => {
                    const active = condition === opt.label;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCondition(opt.label)}
                        className={`text-left px-3 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          active
                            ? 'bg-[#FF9000] text-black border-[#FF9000]'
                            : 'bg-[#181818] text-zinc-300 border-[#2e2e2e] hover:border-zinc-500'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                    Желаемая сумма, ₽
                  </label>
                  <input
                    type="text"
                    value={expectedPrice}
                    onChange={(e) => setExpectedPrice(e.target.value)}
                    placeholder="Напр.: 350 000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#1a1a1a] border border-[#333] focus:border-[#FF9000] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                    Ваш телефон
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (999) 000-00-00"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#1a1a1a] border border-[#333] focus:border-[#FF9000] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                  />
                </div>
              </div>

              {submitted && (
                <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>
                    Текст анкеты скопирован в буфер обмена! Просто вставьте его и прикрепите фото
                    машины в открывшемся чате <strong>@CAR_HUB54</strong>.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-lg bg-[#FF9000] hover:bg-[#ffa329] text-black font-extrabold text-sm transition cursor-pointer shadow-[0_4px_20px_rgba(255,144,0,0.3)]"
              >
                <Send className="w-4 h-4" />
                Оценить авто в Telegram
              </button>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#1c1c1c] hover:bg-[#262626] border border-[#333] text-white text-xs font-bold transition"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FF9000]" />
                  Срочный звонок: {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={COMPANY_INFO.maxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#1c1c1c] hover:bg-[#262626] border border-[#333] text-purple-300 text-xs font-bold transition"
                >
                  <Flame className="w-3.5 h-3.5 text-purple-400" />
                  MAX
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
