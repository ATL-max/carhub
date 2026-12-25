import React from 'react';
import { COMPANY_INFO } from '../data/catalogData';
import { CarHubLogo } from './CarHubLogo';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#141414] border border-[#2c2c2c] rounded-2xl p-6 text-center space-y-4">
            <div className="flex justify-center">
              <CarHubLogo size="md" />
            </div>
            <h1 className="text-xl font-black text-white">
              Авторазбор CarHub54 • Новосибирск
            </h1>
            <p className="text-sm text-zinc-300">
              г. Новосибирск, {COMPANY_INFO.address} • {COMPANY_INFO.hours} (по предварительному звонку)
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="py-3 px-4 rounded-xl bg-[#FF9000] text-black font-extrabold text-sm"
              >
                Позвонить: {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={COMPANY_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#0284c7] text-white font-extrabold text-sm"
              >
                Telegram {COMPANY_INFO.telegramHandle}
              </a>
              <a
                href={COMPANY_INFO.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#222] text-white font-bold text-sm border border-[#383838]"
              >
                Каталог запчастей CarHub54.ru
              </a>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="py-2 text-xs text-zinc-400 hover:text-white underline cursor-pointer"
              >
                Обновить страницу
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
