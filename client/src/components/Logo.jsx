import React from 'react';

const Logo = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex items-center justify-center">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
        >
          <rect width="40" height="40" rx="12" fill="#615fff" />
          <path
            d="M12 14H28L26.5 24H13.5L12 14Z"
            stroke="white"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 14C16 11.7909 17.7909 10 20 10C22.2091 10 24 11.7909 24 14"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="28" r="2" fill="white" />
          <circle cx="24" cy="28" r="2" fill="white" />
        </svg>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
      </div>
      <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
        DHR<span className="text-gray-900 ml-1">SuperMart</span>
      </span>
    </div>
  );
};

export default Logo;
