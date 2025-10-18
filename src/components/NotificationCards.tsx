import React from 'react';

const NotificationCards: React.FC = () => {
  return (
    <div className="px-4 py-4 w-full">
      {/* Stacked cards container using CSS Grid */}
      <div className="relative grid grid-cols-1 grid-rows-1 w-full">
        {/* Back card (bottom layer) */}
        <div className="col-start-1 row-start-1 ml-5 mt-0 w-[317px] h-[88px] bg-secondary-bg border border-border-dark rounded-lg" />

        {/* Middle card */}
        <div className="col-start-1 row-start-1 ml-[10px] mt-3 w-[336px] h-[94px] bg-secondary-bg border border-border-dark rounded-lg" />

        {/* Front card (top layer) with content */}
        <div className="col-start-1 row-start-1 ml-0 mt-6 w-[358px] bg-white border border-border-dark rounded-lg p-4">
          <div className="flex gap-2 items-center">
            {/* Content */}
            <div className="flex-1 flex flex-col gap-2">
              <span className="text-sm font-semibold text-text-secondary">
                Account setup
              </span>
              <p className="text-base font-semibold text-text-primary leading-[21px]">
                Get important notifications and updates about your account
              </p>
            </div>

            {/* Icon */}
            <div className="w-8 h-8 flex-shrink-0 bg-[rgba(0,56,255,0.1)] rounded-full flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 1L9 5L13 5.5L10 8.5L10.5 13L7 11L3.5 13L4 8.5L1 5.5L5 5L7 1Z" fill="#0038ff" stroke="#0038ff" strokeWidth="1" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Notification Badge */}
        <div className="col-start-1 row-start-1 ml-[333px] mt-[9px] w-8 h-8 z-10">
          <div className="w-full h-full bg-status-negative rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold text-white">7</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCards;
