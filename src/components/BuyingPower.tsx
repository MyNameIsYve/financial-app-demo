import React from 'react';

const BuyingPower: React.FC = () => {
  return (
    <div className="px-4 py-2 w-full">
      <div className="border border-border-medium rounded-md p-4 flex items-center justify-between">
        {/* Buying Power Info */}
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-text-secondary">
            Buying Power
          </span>
          <span className="text-base font-semibold text-text-primary">
            $44.94
          </span>
        </div>

        {/* Deposit Button */}
        <button className="px-3 py-2 bg-secondary-bg rounded-lg font-semibold text-sm text-text-primary hover:bg-gray-100 transition-colors">
          Deposit
        </button>
      </div>
    </div>
  );
};

export default BuyingPower;
