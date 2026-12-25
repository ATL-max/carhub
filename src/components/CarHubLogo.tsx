import React from 'react';

interface CarHubLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
}

export const CarHubLogo: React.FC<CarHubLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const sizeStyles = {
    sm: {
      carText: 'text-2xl',
      hubText: 'text-2xl px-2 py-0.5 rounded-md',
      badge: 'w-5 h-5 text-[9px] -top-2 -right-2',
      subtitle: 'text-[9px] tracking-wide mt-0.5',
      swooshWidth: 'w-20 h-4 -mb-1.5',
    },
    md: {
      carText: 'text-3xl sm:text-[34px]',
      hubText: 'text-3xl sm:text-[34px] px-2.5 py-0.5 rounded-lg',
      badge: 'w-6 h-6 text-[10px] -top-2.5 -right-2.5',
      subtitle: 'text-[10.5px] tracking-wider mt-0.5',
      swooshWidth: 'w-24 sm:w-28 h-5 -mb-1.5',
    },
    lg: {
      carText: 'text-4xl sm:text-5xl',
      hubText: 'text-4xl sm:text-5xl px-3.5 py-1 rounded-xl',
      badge: 'w-7 h-7 sm:w-8 sm:h-8 text-xs -top-3 -right-3',
      subtitle: 'text-xs sm:text-sm tracking-wider mt-1',
      swooshWidth: 'w-32 sm:w-40 h-6 sm:h-7 -mb-2',
    },
    xl: {
      carText: 'text-5xl sm:text-6xl',
      hubText: 'text-5xl sm:text-6xl px-4 py-1.5 rounded-2xl',
      badge: 'w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm -top-3.5 -right-3.5',
      subtitle: 'text-sm sm:text-base tracking-wider mt-1.5',
      swooshWidth: 'w-40 sm:w-48 h-8 -mb-2',
    },
  }[size];

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      {/* Sleek Car Silhouette Swoosh over "Car" */}
      <svg
        viewBox="0 0 180 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeStyles.swooshWidth} ml-0.5 pointer-events-none`}
        aria-hidden="true"
      >
        {/* Orange fastback roofline */}
        <path
          d="M8 26C22 21 44 8 78 6C110 4 138 14 168 23C150 20 132 16 105 14C75 12 46 18 14 27L8 26Z"
          fill="#FF9000"
        />
        {/* Crisp upper highlight */}
        <path
          d="M44 15C65 9 92 8 118 13C96 11 70 12 48 17L44 15Z"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
        {/* White wheel arch accents */}
        <path
          d="M18 30C23 23 35 23 40 30H35C32 26.5 26 26.5 23 30H18Z"
          fill="#FFFFFF"
        />
        <path
          d="M126 30C131 23 143 23 148 30H143C140 26.5 134 26.5 131 30H126Z"
          fill="#FFFFFF"
        />
        <path
          d="M150 26L174 28L162 30L149 28Z"
          fill="#FF9000"
        />
      </svg>

      {/* Main Car + [hub] + (54) Row */}
      <div className="inline-flex items-center gap-1.5 leading-none">
        <div className="flex flex-col">
          <span
            className={`${sizeStyles.carText} font-black tracking-tight text-white leading-none`}
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Car
          </span>
        </div>

        <div className="relative inline-flex items-center">
          <span
            className={`${sizeStyles.hubText} bg-[#FF9000] text-black font-black tracking-tight leading-none shadow-[0_0_20px_rgba(255,144,0,0.3)]`}
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            hub
          </span>
          {/* Circle 54 region badge */}
          <span
            className={`absolute ${sizeStyles.badge} rounded-full bg-black border-[1.5px] border-white text-white font-extrabold flex items-center justify-center leading-none shadow-md`}
          >
            54
          </span>
        </div>
      </div>

      {/* Subtitle under Car */}
      {showSubtitle && (
        <span className={`${sizeStyles.subtitle} text-zinc-200 font-medium leading-tight pl-0.5`}>
          выкуп авто <span className="text-[#FF9000]">•</span> запчасти
        </span>
      )}
    </div>
  );
};
