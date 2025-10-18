import React from 'react';

const Chart: React.FC = () => {
  return (
    <div className="w-full h-[234px] px-4 py-2">
      <svg width="100%" height="100%" viewBox="0 0 390 234" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Horizontal grid line */}
        <line x1="15" y1="63" x2="374" y2="63" stroke="#ebebeb" strokeWidth="1" strokeDasharray="4 4"/>

        {/* Chart line - downward trend */}
        <path
          d="M 15 45 L 35 60 L 45 50 L 55 75 L 70 85 L 85 95 L 95 110 L 105 125 L 115 105 L 125 140 L 135 130 L 145 155 L 155 170 L 165 160 L 175 185 L 185 200 L 195 190 L 205 195 L 215 175 L 225 165 L 235 155 L 245 145 L 255 135 L 265 130 L 275 125 L 285 120 L 295 115 L 305 110 L 315 105 L 325 100"
          stroke="#ff0067"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Small circle indicator at end */}
        <circle cx="120" cy="154" r="10" fill="#ff0067" opacity="0.2"/>
        <circle cx="120" cy="154" r="4" fill="#ff0067"/>
      </svg>
    </div>
  );
};

export default Chart;
