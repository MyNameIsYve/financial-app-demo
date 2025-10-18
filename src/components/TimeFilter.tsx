import React, { useState } from 'react';

type Period = '1D' | '1W' | '1M' | '3M' | '6M' | 'YTD' | '1Y' | 'All';

const TimeFilter: React.FC = () => {
  const [activePeriod, setActivePeriod] = useState<Period>('1D');

  const periods: Period[] = ['1D', '1W', '1M', '3M', '6M', 'YTD', '1Y', 'All'];

  return (
    <div className="flex items-center px-4 py-2 gap-0 w-full overflow-x-auto">
      {periods.map((period) => (
        <button
          key={period}
          onClick={() => setActivePeriod(period)}
          className={`px-1 py-[6px] rounded-sm min-w-[40px] font-semibold text-sm ${
            activePeriod === period
              ? 'bg-[rgba(255,0,103,0.1)] border border-[rgba(255,0,103,0.5)] text-status-negative'
              : 'text-text-tertiary hover:text-text-secondary'
          }`}
        >
          {period}
        </button>
      ))}

      {/* Settings Icon */}
      <button className="ml-auto flex items-center justify-center px-1 py-0" aria-label="Settings">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 5V2M10 18V15M15 10H18M2 10H5M14.5 14.5L16.5 16.5M3.5 3.5L5.5 5.5M14.5 5.5L16.5 3.5M3.5 16.5L5.5 14.5" stroke="#a5b1b8" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="10" cy="10" r="3" stroke="#a5b1b8" strokeWidth="1.5"/>
        </svg>
      </button>
    </div>
  );
};

export default TimeFilter;
