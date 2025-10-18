import React from 'react';

const PortfolioValue: React.FC = () => {
  return (
    <div className="flex items-center gap-[10px] px-4 pt-6 pb-2 w-full">
      {/* Portfolio Value */}
      <div className="font-semibold text-[24px] text-[#050807] leading-normal">
        $46.00
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Rewards Button */}
      <button
        style={{
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '8px 12px',
          gap: '4px',
          width: '90.5px',
          height: '31px',
          background: '#FFFFFF',
          border: '1px solid #E7E6E9',
          borderRadius: '16px',
        }}
      >
        <span className="font-semibold text-[12px] text-[#050807] leading-normal whitespace-nowrap">
          Rewards
        </span>
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L6 6L11 1" stroke="#050807" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
};

export default PortfolioValue;
