import React, { useState } from 'react';

type NavItem = 'portfolio' | 'markets' | 'trade' | 'inbox' | 'feed';

const BottomNav: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>('portfolio');

  return (
    <nav
      className="fixed bottom-0 left-0 w-[390px] h-[79px] bg-[#fdfdfd] border-t border-[#edeeee] z-[8]"
      style={{
        boxSizing: 'border-box',
      }}
    >
      <div
        className="flex flex-row items-center gap-4 h-full"
        style={{
          padding: '7px 23px',
        }}
      >
        {/* Portfolio */}
        <button
          onClick={() => setActiveNav('portfolio')}
          className="flex flex-col items-center justify-end gap-[6px] p-1"
          style={{
            width: '56px',
            height: '56px',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="7"
              height="7"
              stroke={activeNav === 'portfolio' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              rx="1"
            />
            <rect
              x="14"
              y="3"
              width="7"
              height="7"
              stroke={activeNav === 'portfolio' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              rx="1"
            />
            <rect
              x="3"
              y="14"
              width="7"
              height="7"
              stroke={activeNav === 'portfolio' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              rx="1"
            />
            <rect
              x="14"
              y="14"
              width="7"
              height="7"
              stroke={activeNav === 'portfolio' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              rx="1"
            />
          </svg>
          <span
            className="font-semibold text-[12px] leading-normal"
            style={{
              color: activeNav === 'portfolio' ? '#0038ff' : '#a5b1b8',
            }}
          >
            Portfolio
          </span>
        </button>

        {/* Markets */}
        <button
          onClick={() => setActiveNav('markets')}
          className="flex flex-col items-center justify-end gap-[6px] p-1"
          style={{
            width: '56px',
            height: '56px',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 19L8 14L12 18L19 11M19 11V16M19 11H14"
              stroke={activeNav === 'markets' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="font-semibold text-[12px] leading-normal"
            style={{
              color: activeNav === 'markets' ? '#0038ff' : '#a5b1b8',
            }}
          >
            Markets
          </span>
        </button>

        {/* Trade */}
        <button
          onClick={() => setActiveNav('trade')}
          className="flex flex-col items-center justify-end gap-[6px] p-1"
          style={{
            width: '56px',
            height: '56px',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 17L17 7M17 7H11M17 7V13"
              stroke={activeNav === 'trade' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17 17L7 7M7 7H13M7 7V13"
              stroke={activeNav === 'trade' ? '#0038ff' : '#a5b1b8'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="font-semibold text-[12px] leading-normal"
            style={{
              color: activeNav === 'trade' ? '#0038ff' : '#a5b1b8',
            }}
          >
            Trade
          </span>
        </button>

        {/* Inbox with badge */}
        <button
          onClick={() => setActiveNav('inbox')}
          className="flex flex-col items-center justify-end gap-[6px] p-1 relative"
          style={{
            width: '56px',
            height: '56px',
          }}
        >
          <div className="relative">
            <svg
              width="31"
              height="25"
              viewBox="0 0 31 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 4L15.5 14L30 4"
                stroke={activeNav === 'inbox' ? '#0038ff' : '#a5b1b8'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="1"
                y="1"
                width="29"
                height="23"
                rx="2"
                stroke={activeNav === 'inbox' ? '#0038ff' : '#a5b1b8'}
                strokeWidth="2"
              />
            </svg>
            {/* Notification dot */}
            <div
              className="absolute rounded-full"
              style={{
                width: '8px',
                height: '8px',
                top: '-2px',
                right: '-2px',
                backgroundColor: '#ff0067',
              }}
            />
          </div>
          <span
            className="font-semibold text-[12px] leading-normal"
            style={{
              color: activeNav === 'inbox' ? '#0038ff' : '#a5b1b8',
            }}
          >
            Inbox
          </span>
        </button>

        {/* Feed */}
        <button
          onClick={() => setActiveNav('feed')}
          className="flex flex-col items-center justify-end gap-[6px] p-1"
          style={{
            width: '56px',
            height: '56px',
          }}
        >
          <svg
            width="32"
            height="24"
            viewBox="0 0 32 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="8"
              width="26"
              height="8"
              rx="2"
              fill={activeNav === 'feed' ? '#0038ff' : '#a5b1b8'}
              opacity="0.3"
            />
            <rect
              x="7"
              y="1"
              width="18"
              height="4"
              rx="1"
              fill={activeNav === 'feed' ? '#0038ff' : '#a5b1b8'}
              opacity="0.3"
            />
            <rect
              x="7"
              y="20"
              width="18"
              height="4"
              rx="1"
              fill={activeNav === 'feed' ? '#0038ff' : '#a5b1b8'}
              opacity="0.3"
            />
          </svg>
          <span
            className="font-semibold text-[12px] leading-normal"
            style={{
              color: activeNav === 'feed' ? '#0038ff' : '#a5b1b8',
            }}
          >
            Feed
          </span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
