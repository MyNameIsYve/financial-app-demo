import React, { useState } from 'react';

type Tab = 'return' | 'allocation' | 'income' | 'accountValue';

const TabNavigation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('return');

  const tabs: { id: Tab; label: string; width: string }[] = [
    { id: 'return', label: 'Return', width: '46px' },
    { id: 'allocation', label: 'Allocation', width: '69px' },
    { id: 'income', label: 'Income', width: '50px' },
    { id: 'accountValue', label: 'Account value', width: '97px' },
  ];

  return (
    <div
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        padding: '0px 16px',
        gap: '16px',
        width: '390px',
        height: '33px',
        borderBottom: '0.5px solid #EBEBEB',
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '8px 0px',
            gap: '4px',
            width: tab.width,
            height: '33px',
            background: '#FFFFFF',
            borderBottom: activeTab === tab.id ? '2px solid #0038FF' : 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <span
            className="font-semibold text-[14px] leading-normal whitespace-nowrap"
            style={{
              color: activeTab === tab.id ? '#050807' : '#446480',
            }}
          >
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
