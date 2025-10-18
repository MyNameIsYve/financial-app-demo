import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="flex items-center justify-between px-4 pt-[56px] pb-0 w-full max-w-[390px] mx-auto">
        {/* Menu Icon */}
        <button className="w-8 h-8 flex items-center justify-center" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 6H21M3 12H21M3 18H21" stroke="#050807" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Right Icons */}
        <div className="flex gap-4 items-center">
          {/* Notification Icon with green highlight */}
          <button className="w-8 h-8 flex items-center justify-center bg-[#d4ff00] rounded-full" aria-label="Notifications">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 2C7.79086 2 6 3.79086 6 6V9.58579L4.29289 11.2929C4.10536 11.4804 4 11.7348 4 12V14C4 14.5523 4.44772 15 5 15H15C15.5523 15 16 14.5523 16 14V12C16 11.7348 15.8946 11.4804 15.7071 11.2929L14 9.58579V6C14 3.79086 12.2091 2 10 2Z" stroke="#050807" strokeWidth="1.5"/>
              <path d="M8 15C8 16.1046 8.89543 17 10 17C11.1046 17 12 16.1046 12 15" stroke="#050807" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Search Icon */}
          <button className="w-8 h-8 flex items-center justify-center" aria-label="Search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="6" stroke="#050807" strokeWidth="2"/>
              <path d="M20 20L17 17" stroke="#050807" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
