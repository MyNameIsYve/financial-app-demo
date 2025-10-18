import React from 'react';

const PerformanceStats: React.FC = () => {
  return (
    <div className="flex items-center gap-1 px-4 py-2 w-full">
      {/* Down Arrow Icon */}
      <div className="w-4 h-4 flex items-center justify-center">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="8" cy="8" r="8" fill="#ff0067"/>
          <path d="M8 4V12M8 12L5 9M8 12L11 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Change Amount */}
      <span className="font-semibold text-base text-status-negative">
        -$0.05
      </span>

      {/* Percentage */}
      <span className="font-semibold text-base text-status-negative">
        (-0.11%)
      </span>

      {/* Today Label */}
      <span className="font-semibold text-base text-text-secondary">
        today
      </span>

      {/* Info Icon */}
      <button className="w-4 h-4 flex items-center justify-center border-[1.5px] border-text-secondary rounded-full" aria-label="More info">
        <span className="text-[10px] font-semibold text-text-secondary">i</span>
      </button>
    </div>
  );
};

export default PerformanceStats;
