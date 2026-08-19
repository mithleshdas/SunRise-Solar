import React from 'react';

const Logo = ({ className = "", showTagline = true }) => {
  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      <div className="relative w-9 h-9 sm:w-12 sm:h-12 flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Globe base */}
          <ellipse cx="50" cy="65" rx="35" ry="20" fill="#3B82F6" opacity="0.9" />
          <ellipse cx="50" cy="65" rx="35" ry="20" fill="none" stroke="#1E40AF" strokeWidth="2" />
          <path d="M15 65 Q50 50 85 65" fill="none" stroke="#1E40AF" strokeWidth="1.5" />
          <path d="M20 72 Q50 58 80 72" fill="none" stroke="#1E40AF" strokeWidth="1.5" />
          <line x1="50" y1="45" x2="50" y2="85" stroke="#1E40AF" strokeWidth="1.5" />
          <line x1="25" y1="60" x2="75" y2="60" stroke="#1E40AF" strokeWidth="1.5" />

          {/* Sun */}
          <circle cx="50" cy="38" r="22" fill="#F59E0B" />
          <circle cx="50" cy="38" r="22" fill="url(#sunGradient)" />

          {/* Sun rays */}
          <g stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
            <line x1="50" y1="8" x2="50" y2="14" />
            <line x1="50" y1="62" x2="50" y2="56" />
            <line x1="20" y1="38" x2="26" y2="38" />
            <line x1="80" y1="38" x2="74" y2="38" />
            <line x1="29" y1="17" x2="33" y2="21" />
            <line x1="71" y1="59" x2="67" y2="55" />
            <line x1="71" y1="17" x2="67" y2="21" />
            <line x1="29" y1="59" x2="33" y2="55" />
          </g>

          <defs>
            <radialGradient id="sunGradient" cx="40%" cy="30%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-base sm:text-xl font-bold text-white leading-tight">
          <span className="text-solar-orange">Sun</span>Rise <span className="text-white">Solar</span>
        </span>
        {showTagline && (
          <span className="hidden sm:block text-[10px] tracking-[0.2em] text-gray-400 uppercase font-medium truncate">
            Powering A Brighter Tomorrow
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
