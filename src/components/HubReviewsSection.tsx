import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, CheckCircle2, Star, ExternalLink } from 'lucide-react';
import { COMPANY_INFO, PH_STYLE_REVIEWS } from '../data/catalogData';

export const HubReviewsSection: React.FC = () => {
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="reviews" className="scroll-mt-28 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#242424] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF9000] mb-1">
            <MessageSquare className="w-4 h-4" />
            Без накруток и симуляций • {COMPANY_INFO.dgisRating} ★ в 2ГИС
          </div>
          <h2
            className="text-2xl sm:text-3xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Все комментарии покупателей ({COMPANY_INFO.dgisVotes})
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={COMPANY_INFO.dgisReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#19aa1e] hover:bg-[#1ec024] text-white font-extrabold text-xs transition"
          >
            <Star className="w-3.5 h-3.5 fill-white" />
            Написать в 2ГИС
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={COMPANY_INFO.yandexMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#242424] hover:bg-[#303030] border border-[#3a3a3a] text-white font-bold text-xs transition"
          >
            Яндекс Карты
            <ExternalLink className="w-3 h-3 text-[#fc3f1d]" />
          </a>
        </div>
      </div>

      {/* PH Comment Threads */}
      <div className="space-y-3.5">
        {PH_STYLE_REVIEWS.map((rev) => {
          const isLiked = !!likedReviews[rev.id];
          return (
            <div
              key={rev.id}
              className="bg-[#151515] border border-[#262626] rounded-xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start gap-3.5">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-[#262626] border border-[#3a3a3a] text-[#FF9000] font-black text-sm flex items-center justify-center shrink-0">
                  {rev.author.slice(0, 2).toUpperCase()}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-extrabold text-[#FF9000]">{rev.author}</span>
                    <span className="px-2 py-0.5 rounded bg-[#222] text-zinc-300 border border-[#333] text-[10px] font-bold">
                      {rev.badge}
                    </span>
                    <span className="text-zinc-500">• {rev.source}</span>
                    <span className="text-zinc-500">• {rev.timeAgo}</span>
                  </div>

                  <p className="text-sm text-zinc-200 leading-relaxed">{rev.text}</p>

                  {/* Like Bar */}
                  <div className="flex items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleLike(rev.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold transition cursor-pointer ${
                        isLiked ? 'text-[#FF9000]' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{rev.likes + (isLiked ? 1 : 0)}</span>
                    </button>
                    <a
                      href={COMPANY_INFO.dgisReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-zinc-500 hover:text-[#FF9000] font-semibold transition"
                    >
                      Ответить
                    </a>
                  </div>

                  {/* Nested Official Author Reply (Classic Orange Author Badge) */}
                  {rev.reply && (
                    <div className="mt-3 pl-3.5 border-l-2 border-[#FF9000] bg-[#1b1b1b] rounded-r-lg p-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-white">
                        <span className="px-1.5 py-0.5 rounded bg-[#FF9000] text-black text-[10px] font-black">
                          АВТОР
                        </span>
                        <span>CarHub54 Official</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9000] fill-[#FF9000] stroke-black" />
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300">{rev.reply}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
