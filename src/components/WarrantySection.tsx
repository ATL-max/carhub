import React, { useState } from 'react';
import {
  ShieldCheck,
  Truck,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  FileText,
  Clock,
  Ban,
  Printer,
} from 'lucide-react';
import { WARRANTY_RULES } from '../data/catalogData';

export const WarrantySection: React.FC = () => {
  const [showFullRules, setShowFullRules] = useState(true);

  return (
    <section id="warranty" className="scroll-mt-28 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#242424] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF9000] mb-1">
            <ShieldCheck className="w-4 h-4" />
            Безопасный разбор • Официальные правила CarHub54
          </div>
          <h2
            className="text-2xl sm:text-3xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Гарантия, доставка и возврат запчастей
          </h2>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1d1d1d] hover:bg-[#292929] border border-[#333] text-xs font-bold text-zinc-200 transition cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5 text-[#FF9000]" />
          Распечатать памятку
        </button>
      </div>

      {/* 4 Key Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-3xl font-black text-[#FF9000]">7 ДНЕЙ</span>
            <Clock className="w-6 h-6 text-[#FF9000]" />
          </div>
          <div className="font-extrabold text-white text-sm mb-1">На двигатели и КПП</div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Время на установку и проверку контрактных и б/у ДВС и коробок передач.
          </p>
        </div>

        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-3xl font-black text-white">3 ДНЯ</span>
            <ShieldCheck className="w-6 h-6 text-[#FF9000]" />
          </div>
          <div className="font-extrabold text-white text-sm mb-1">На остальные запчасти</div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            При отправке через ТК срок проверки отсчитывается со дня получения детали в ТК!
          </p>
        </div>

        <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-3xl font-black text-[#FF9000]">500 ₽</span>
            <Truck className="w-6 h-6 text-[#FF9000]" />
          </div>
          <div className="font-extrabold text-white text-sm mb-1">Доставка до ТК по НСК</div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Отправляем по РФ: <strong className="text-zinc-200">СДЭК, Энергия, Деловые Линии</strong>.
            По Новосибирску — Яндекс Доставка.
          </p>
        </div>

        <div className="bg-[#1a1308] border border-[#FF9000]/40 rounded-xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-1 rounded bg-[#FF9000] text-black text-xs font-black">
              ВАЖНО!
            </span>
            <AlertTriangle className="w-6 h-6 text-[#FF9000]" />
          </div>
          <div className="font-extrabold text-white text-sm mb-1">Пломбы и метки краской</div>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Категорически запрещается смывать, снимать или повреждать наши метки и стикеры!
          </p>
        </div>
      </div>

      {/* Full Official Document Card (Exact Text from Image 6) */}
      <div className="bg-[#151515] border border-[#2b2b2b] rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowFullRules(!showFullRules)}
          className="w-full flex items-center justify-between px-5 sm:px-7 py-4 bg-[#1c1c1c] hover:bg-[#222222] transition text-left cursor-pointer border-b border-[#2b2b2b]"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#FF9000] shrink-0" />
            <div>
              <div className="font-extrabold text-white text-sm sm:text-base uppercase tracking-wide">
                Памятка покупателя CarHub54 — Полные условия гарантии и возврата
              </div>
              <div className="text-xs text-zinc-400">
                Обязательно ознакомьтесь перед установкой б/у запчастей на автомобиль
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9000] shrink-0 ml-3">
            <span className="hidden sm:inline">{showFullRules ? 'Свернуть' : 'Развернуть'}</span>
            {showFullRules ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </div>
        </button>

        {showFullRules && (
          <div className="p-5 sm:p-8 space-y-6 text-sm text-zinc-300 leading-relaxed">
            {/* Block 1 */}
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#FF9000] text-black text-xs font-black">
                  1
                </span>
                Гарантия на б/у запчасти
              </h3>
              <p>
                При покупке на авторазборе <strong className="text-white">CarHub54</strong> время на
                установку и проверку —{' '}
                <strong className="text-[#FF9000]">7 дней для двигателей и КПП</strong>, для
                остальных запчастей — <strong className="text-[#FF9000]">3 дня</strong>.
              </p>
              <p>
                При условии доставки б/у запасных частей транспортной компанией, время на установку
                и проверку отсчитывается со дня получения запчасти в ТК.
              </p>
            </div>

            {/* Block 2.1 */}
            <div className="space-y-3 pt-4 border-t border-[#252525]">
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#FF9000] text-black text-xs font-black">
                  2.1
                </span>
                Возврат товара надлежащего качества
              </h3>
              <p>
                Возврат товара бывшего в употреблении возможен в течение установленных гарантией
                сроков. Осуществляется при выполнении следующих условий:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-1">
                {WARRANTY_RULES.returnConditionsGood.map((cond, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 bg-[#1c1c1c] px-3 py-2 rounded-lg border border-[#2a2a2a] text-xs sm:text-sm"
                  >
                    <span className="text-[#FF9000] font-black">•</span>
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>

              {/* Exceptions */}
              <div className="mt-4 bg-[#1c1414] border border-red-500/30 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center gap-2 font-extrabold text-red-400 text-sm uppercase">
                  <Ban className="w-4 h-4" />
                  Исключения (возврату и обмену не подлежат):
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-zinc-200">
                  {WARRANTY_RULES.exceptions.map((exc, idx) => (
                    <li key={idx}>{exc}</li>
                  ))}
                </ol>
              </div>

              {/* Paint Marks Warning */}
              <div className="bg-[#FF9000]/10 border border-[#FF9000]/40 rounded-xl p-4 text-xs sm:text-sm text-zinc-100">
                <strong className="text-[#FF9000] block mb-1 uppercase">
                  Внимание к защитным меткам CarHub54:
                </strong>
                {WARRANTY_RULES.paintMarkWarning}
              </div>
            </div>

            {/* Block 2.2 */}
            <div className="space-y-3 pt-4 border-t border-[#252525]">
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#FF9000] text-black text-xs font-black">
                  2.2
                </span>
                Возврат товара ненадлежащего качества
              </h3>
              <p>
                Возврат товаров ненадлежащего качества производится. Все операции по возврату
                осуществляются при наличии сопроводительных документов. Рассмотрение возврата
                деталей ненадлежащего качества (бракованной детали) возможно при предоставлении
                следующих документов:
              </p>
              <ul className="space-y-2">
                {WARRANTY_RULES.defectDocs.map((doc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-[#1b1b1b] p-3 rounded-lg border border-[#292929] text-xs sm:text-sm"
                  >
                    <span className="text-[#FF9000] font-black mt-0.5">▪</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Block 2.3 */}
            <div className="space-y-2.5 pt-4 border-t border-[#252525]">
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#FF9000] text-black text-xs font-black">
                  2.3
                </span>
                Сроки и условия возврата денежных средств
              </h3>
              <div className="space-y-2 text-xs sm:text-sm">
                {WARRANTY_RULES.refundTerms.map((term, idx) => (
                  <p key={idx} className="text-zinc-300">
                    {term}
                  </p>
                ))}
              </div>
            </div>

            {/* Footnotes */}
            <div className="pt-4 border-t border-[#2c2c2c] space-y-2">
              {WARRANTY_RULES.importantFootnotes.map((note, idx) => (
                <p key={idx} className="font-extrabold text-white text-xs sm:text-sm">
                  ⚠️ {note}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
